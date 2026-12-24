/* Cross-IP study record sync: local-first storage with compressed, sharded cloud backup. */
(function () {
  "use strict";

  const ENDPOINT = "https://api.restful-api.dev/objects/";
  const SHARD_IDS = [
    "ff808181a2289a8e01a2a2c41ddc6dea",
    "ff808181a2289a8e01a2a2c421046deb",
    "ff808181a2289a8e01a2a2c426bf6dec",
    "ff808181a2289a8e01a2a2c42f0c6dee",
  ];
  // Alternate between two indexes. The four legacy objects are read-only.
  const HEADS = ["ff808181a2289a8e01a2a82f6ff630cb","ff808181a2289a8e01a2a82f75c730cc"];
  const CHUNK_SIZE = 640;
  const MAX_PARTS = 18;
  const PROGRESS_KEY = "learning-exam-progress-v2";
  const SNAPSHOT_KEY = "fcr-local-restore-v2";
  const META_KEY = "fcr-cloud-sync-meta-v1";
  const TRACKED_KEYS = new Set([
    "learning-exam-progress-v2",
    "comm-base-attempts-v1",
    "comm-question-familiar-v1",
    "signals-question-familiar-v1",
    "signals-study-attempts-v1",
  ]);
  const LEGACY_KEY = /^(fourcourses-2026-(five|answer)-|learning-exam-known-)/;
  const nativeSetItem = Storage.prototype.setItem;
  const nativeGetItem = Storage.prototype.getItem;
  const compressed = typeof CompressionStream === "function" && typeof DecompressionStream === "function";
  const hasPako = !!(window.pako && typeof window.pako.gzip === "function" && typeof window.pako.ungzip === "function");
  const canCompress = compressed || hasPako;
  let disabled = false;
  let readyDone = false;
  let dirty = false;
  let lastError = "";
  let lastSynced = 0;
  let pausedUntil = 0;
  let pushTimer = 0;
  let running = null;
  let resolveReady;
  const ready = new Promise((resolve) => { resolveReady = resolve; });

  function isTracked(key) {
    return TRACKED_KEYS.has(key) || LEGACY_KEY.test(key);
  }
  function localGet(key) {
    try { return nativeGetItem.call(localStorage, key); } catch (_) { return null; }
  }
  function localSet(key, value) {
    try { nativeSetItem.call(localStorage, key, value); } catch (_) {}
  }
  function collectRecords() {
    const records = {};
    try {
      for (let index = 0; index < localStorage.length; index++) {
        const key = localStorage.key(index);
        if (!key || !isTracked(key)) continue;
        const value = nativeGetItem.call(localStorage, key);
        if (value !== null) records[key] = value;
      }
    } catch (_) {}
    return records;
  }
  function bytesToBase64(bytes) {
    let binary = "";
    for (let index = 0; index < bytes.length; index += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000));
    }
    return btoa(binary);
  }
  function base64ToBytes(text) {
    const binary = atob(text);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
    return bytes;
  }
  // Compact only the wire copy. Preserve unknown attempt fields in their original form.
  function encodeSnapshot(snapshot) {
    const exams = parse(snapshot.records[PROGRESS_KEY], null);
    if (!exams) return snapshot;
    for (const [id, record] of Object.entries(exams)) {
      if (!Array.isArray(record.attempts)) continue;
      let previous = 0;
      record.attempts = record.attempts.map((a) => {
        if (!a || typeof a.qid !== "string" || !Number.isSafeInteger(a.at) ||
            typeof a.correct !== "boolean" || !["qid,correct,at", "qid,correct,at,examId"].includes(Object.keys(a).join()) ||
            ("examId" in a && a.examId !== id)) return a;
        const delta = a.at - previous;
        previous = a.at;
        return [a.qid, delta, Number(a.correct) + ("examId" in a ? 2 : 0)];
      });
    }
    const rest = { ...snapshot.records };
    delete rest[PROGRESS_KEY];
    return { format: 3, updatedAt: snapshot.updatedAt, rest, exams };
  }
  function decodeSnapshot(snapshot) {
    if (snapshot?.format !== 3) return snapshot;
    for (const [id, record] of Object.entries(snapshot.exams)) {
      if (!Array.isArray(record.attempts)) continue;
      let at = 0;
      record.attempts = record.attempts.map((a) => {
        if (!Array.isArray(a)) return a;
        const [qid, delta, flags] = a;
        at += delta;
        return { qid, correct: !!(flags & 1), at, ...(flags & 2 ? { examId: id } : {}) };
      });
    }
    return { updatedAt: snapshot.updatedAt, records: { ...snapshot.rest, [PROGRESS_KEY]: JSON.stringify(snapshot.exams) } };
  }
  async function pack(records) {
    const text = JSON.stringify(records);
    if (compressed) {
      const source = new TextEncoder().encode(text);
      const stream = new Blob([source]).stream().pipeThrough(new CompressionStream("gzip"));
      return bytesToBase64(new Uint8Array(await new Response(stream).arrayBuffer()));
    }
    if (hasPako) return bytesToBase64(window.pako.gzip(text, { level: 9 }));
    return "";
  }
  async function unpack(packed) {
    if (compressed) {
      const stream = new Blob([base64ToBytes(packed)]).stream().pipeThrough(new DecompressionStream("gzip"));
      return JSON.parse(await new Response(stream).text());
    }
    if (hasPako) {
      const inflated = window.pako.ungzip(base64ToBytes(packed));
      const text = typeof inflated === "string" ? inflated : new TextDecoder("utf-8").decode(inflated);
      return JSON.parse(text);
    }
    throw new Error("compression unavailable");
  }
  function parse(text, fallback) {
    try {
      const value = JSON.parse(text);
      return value && typeof value === "object" ? value : fallback;
    } catch (_) {
      return fallback;
    }
  }
  function latestAttempt(record) {
    return (Array.isArray(record && record.attempts) ? record.attempts : []).reduce((latest, attempt) => Math.max(latest, Number(attempt && attempt.at) || 0), 0);
  }
  function mergeAttempts(left, right) {
    const map = new Map();
    for (const attempt of [...(Array.isArray(left) ? left : []), ...(Array.isArray(right) ? right : [])]) {
      if (!attempt || attempt.qid === undefined) continue;
      map.set(`${attempt.qid}|${Number(attempt.at) || 0}|${attempt.correct ? 1 : 0}`, attempt);
    }
    return [...map.values()].sort((a, b) => (Number(a.at) || 0) - (Number(b.at) || 0));
  }
  function mergeProgress(localText, remoteText, localNewer) {
    const local = parse(localText, {});
    const remote = parse(remoteText, {});
    const merged = { ...remote };
    for (const id of new Set([...Object.keys(local), ...Object.keys(remote)])) {
      const left = local[id];
      const right = remote[id];
      if (!left) { merged[id] = right; continue; }
      if (!right) { merged[id] = left; continue; }
      const leftLatest = latestAttempt(left);
      const rightLatest = latestAttempt(right);
      const primary = leftLatest > rightLatest || (leftLatest === rightLatest && localNewer) ? left : right;
      const familiar = {};
      for (const source of [left.familiar || {}, right.familiar || {}]) {
        for (const [key, value] of Object.entries(source)) if (value) familiar[key] = true;
      }
      // A newer answer to one question must not replace the whole exam's wrong list.
      const wrong = { ...(left.wrong || {}), ...(right.wrong || {}) };
      const attempts = mergeAttempts(left.attempts, right.attempts);
      const latest = new Map();
      for (const item of attempts) latest.set(String(item.qid), item);
      for (const [qid, item] of latest) {
        const owner = (left.attempts || []).includes(item) ? left : right;
        if (owner.wrong?.[qid]) wrong[qid] = true;
        else delete wrong[qid];
      }
      merged[id] = {
        ...primary, wrong, familiar, attempts,
      };
    }
    return JSON.stringify(merged);
  }
  function mergeBaseAttempts(localText, remoteText) {
    const local = parse(localText, {});
    const remote = parse(remoteText, {});
    const merged = { ...remote };
    for (const key of Object.keys(local)) {
      const left = local[key] || {};
      const right = remote[key] || {};
      const leftTotal = Number(left.total) || 0;
      const rightTotal = Number(right.total) || 0;
      const leftCorrect = Number(left.correct) || 0;
      const rightCorrect = Number(right.correct) || 0;
      merged[key] = leftTotal > rightTotal || (leftTotal === rightTotal && leftCorrect > rightCorrect) ? left : right;
    }
    return JSON.stringify(merged);
  }
  function mergeBooleanMap(localText, remoteText) {
    const local = parse(localText, {});
    const remote = parse(remoteText, {});
    const merged = { ...remote };
    for (const [key, value] of Object.entries(local)) if (value) merged[key] = true;
    return JSON.stringify(merged);
  }
  function mergeAll(localRecords, remoteRecords, localNewer) {
    const merged = {};
    for (const key of new Set([...Object.keys(localRecords), ...Object.keys(remoteRecords)])) {
      const localValue = localRecords[key];
      const remoteValue = remoteRecords[key];
      if (localValue === undefined) { merged[key] = remoteValue; continue; }
      if (remoteValue === undefined) { merged[key] = localValue; continue; }
      if (localValue === remoteValue) { merged[key] = localValue; continue; }
      if (key === "learning-exam-progress-v2") merged[key] = mergeProgress(localValue, remoteValue, localNewer);
      else if (key === "comm-base-attempts-v1") merged[key] = mergeBaseAttempts(localValue, remoteValue);
      else if (key === "signals-study-attempts-v1") {
        merged[key] = JSON.stringify(mergeAttempts(parse(localValue, []), parse(remoteValue, [])));
      } else if (key.endsWith("-familiar-v1")) merged[key] = mergeBooleanMap(localValue, remoteValue);
      else merged[key] = localNewer ? localValue : remoteValue;
    }
    return merged;
  }
  function canonical(records) {
    return JSON.stringify(Object.keys(records).sort().map((key) => [key, records[key]]));
  }
  function readMeta() {
    return parse(localGet(META_KEY) || "{}", {});
  }
  function checkedRecords(snapshot) {
    const records = snapshot?.records;
    if (!records || typeof records !== "object" || !Object.keys(records).length ||
        !Object.entries(records).every(([k, v]) => isTracked(k) && typeof v === "string")) {
      throw new Error("记录格式不正确，请检查备份文件");
    }
    if (records[PROGRESS_KEY]) {
      const exams = parse(records[PROGRESS_KEY], null);
      if (!exams || Array.isArray(exams) || Object.values(exams).some((r) =>
        !r || typeof r !== "object" || (r.attempts && !Array.isArray(r.attempts)))) {
        throw new Error("答题记录格式不正确");
      }
    }
    return records;
  }
  async function request(path, method = "GET", body) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(ENDPOINT.slice(0, -1) + path, {
        method, cache: "no-store", signal: controller.signal,
        ...(body ? { headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : {}),
      });
      const dailyLimit = response.status === 405 &&
        /daily request limit/i.test(await response.text());
      if (response.status === 429 || dailyLimit) {
        pausedUntil = Date.now() + 15 * 60 * 1000;
        throw new Error(dailyLimit ? "云端已达每 24 小时 50 次请求上限，进度保留在本机" :
          "云端请求次数已达上限，请稍后再试");
      }
      if (!response.ok) throw new Error("云端" + (method === "GET" ? "读取" : "写入") + "失败（" + response.status + "）");
      return await response.json();
    } catch (error) {
      if (controller.signal.aborted) throw new Error("云端连接超时，请检查网络");
      if (error instanceof TypeError) throw new Error("无法连接云端，请检查网络");
      throw error;
    } finally {
      clearTimeout(timer);
    }
  }
  const isId = (id) => typeof id === "string" && /^[a-f0-9]{32}$/i.test(id);
  async function batch(ids) {
    if (!ids.length) return new Map();
    const rows = await request("?id=" + ids.join("&id="));
    if (!Array.isArray(rows)) throw new Error("云端响应异常");
    return new Map(rows.map((row) => [row.id, row]));
  }
  function indexOfRow(rows, id) {
    const row = rows.get(id);
    const data = row?.data;
    if (row?.name !== "fcr-index-v2" || data?.v !== 2 || !Number.isSafeInteger(data.t) ||
        !Array.isArray(data.ids) || data.ids.length > MAX_PARTS || !data.ids.every(isId) ||
        !!data.t !== !!data.ids.length) throw new Error("云端目录读取不完整，已暂停上传");
    return { id, t: data.t, ids: data.ids };
  }
  const partName = (id, i) => "fcr-" + id + "-" + i;
  function joinParts(head, rows) {
    return head.ids.map((id, i) => {
      const part = rows.get(id);
      if (part?.name !== partName(head.id, i) || part?.data?.t !== head.t ||
          typeof part.data.c !== "string") throw new Error("云端记录不完整");
      return part.data.c;
    }).join("");
  }
  async function fetchRemote() {
    const rows = await batch([...HEADS, ...SHARD_IDS]);
    const heads = HEADS.map((id) => indexOfRow(rows, id)).sort((a, b) => b.t - a.t);
    if (!heads[0].t) {
      for (const offset of [0, 2]) {
        const chunks = SHARD_IDS.slice(offset, offset + 2).map((id) => rows.get(id)?.data?.c);
        if (!chunks.every((s) => typeof s === "string")) continue;
        try {
          const snapshot = await unpack(chunks.map((s) => s === "~" ? "" : s).join(""));
          checkedRecords(snapshot);
          return { snapshot, target: heads[1] };
        } catch (_) { /* Try the original backup without changing either legacy copy. */ }
      }
    }
    for (const head of heads) {
      if (!head.t) continue;
      const parts = await batch(head.ids);
      try {
        const snapshot = decodeSnapshot(await unpack(joinParts(head, parts)));
        if (snapshot.updatedAt !== head.t) continue;
        checkedRecords(snapshot);
        return { snapshot, target: heads.find((h) => h !== head) };
      } catch (_) { /* Keep the last verified generation readable after an interrupted upload. */ }
    }
    throw new Error("云端记录校验失败，已暂停上传");
  }
  async function upload(records, target, previous) {
    const t = Math.max(Date.now(), previous + 1, target.t + 1);
    const snapshot = { updatedAt: t, records };
    const compact = encodeSnapshot(snapshot);
    const packed = await pack(compact);
    const chunks = [];
    for (let i = 0; i < packed.length; i += CHUNK_SIZE) chunks.push(packed.slice(i, i + CHUNK_SIZE));
    if (!chunks.length || chunks.length > MAX_PARTS) throw new Error("记录超出云端容量，请导出备份");
    const old = await batch(target.ids);
    const ids = [];
    // Only reuse pages owned by this inactive slot. Publish its index last.
    for (let i = 0; i < chunks.length; i += 3) {
      const group = await Promise.all(chunks.slice(i, i + 3).map(async (c, j) => {
        const name = partName(target.id, i + j);
        const id = target.ids[i + j];
        const reuse = old.get(id)?.name === name;
        const row = await request(reuse ? "/" + id : "", reuse ? "PUT" : "POST", { name, data: { t, c } });
        if (!isId(row.id) || row.data?.c !== c || (reuse && row.id !== id)) throw new Error("上传未通过校验");
        return row.id;
      }));
      ids.push(...group);
    }
    const verify = await batch([...ids, ...HEADS]);
    const live = HEADS.map((id) => indexOfRow(verify, id));
    if (live.find((h) => h.id === target.id).t !== target.t ||
        live.some((h) => h.id !== target.id && h.t > previous) ||
        joinParts({ id: target.id, t, ids }, verify) !== packed) {
      throw new Error("其他设备正在同步，请稍后重试");
    }
    await request("/" + target.id, "PUT", { name: "fcr-index-v2", data: { v: 2, t, ids } });
    const check = await batch([target.id, ...ids]);
    const index = indexOfRow(check, target.id);
    if (index.t !== t || joinParts(index, check) !== packed) throw new Error("云端写入未通过校验，请重试");
    return t;
  }
  function applyRecords(records) {
    const before = collectRecords();
    if (canonical(before) === canonical(records)) return;
    if (Object.keys(before).length && !localGet(SNAPSHOT_KEY)) {
      localSet(SNAPSHOT_KEY, JSON.stringify({ updatedAt: Date.now(), records: before }));
    }
    try {
      for (const [key, value] of Object.entries(records)) {
        if (before[key] !== value) nativeSetItem.call(localStorage, key, value);
      }
    } catch (_) {
      throw new Error("本机存储空间不足，请导出备份");
    }
    window.dispatchEvent(new CustomEvent("review-records-merged"));
  }
  function status() {
    return { ready: readyDone, dirty, shared: !disabled, busy: !!running, lastError, lastSynced };
  }
  function notify() {
    window.dispatchEvent(new CustomEvent("review-sync-status", { detail: status() }));
  }
  async function synchronize(pullOnly) {
    if (!canCompress) throw new Error("浏览器无法压缩记录，请导出备份");
    const { snapshot, target } = await fetchRemote();
    pausedUntil = 0;
    const local = collectRecords();
    const merged = mergeAll(local, snapshot.records, Number(readMeta().updatedAt) > snapshot.updatedAt);
    applyRecords(merged);
    dirty = canonical(merged) !== canonical(snapshot.records);
    if (dirty && pullOnly) return;
    const updatedAt = dirty ? await upload(merged, target, snapshot.updatedAt) : snapshot.updatedAt;
    localSet(META_KEY, JSON.stringify({ updatedAt }));
    lastSynced = Date.now();
    dirty = canonical(collectRecords()) !== canonical(merged);
  }
  function run(pullOnly = false) {
    if (running) return running;
    clearTimeout(pushTimer);
    lastError = "";
    running = synchronize(pullOnly).catch((e) => {
      dirty = !!Object.keys(collectRecords()).length;
      lastError = e.message || "云端暂不可用";
    }).finally(() => {
      running = null;
      if (dirty && (!lastError || pausedUntil > Date.now())) schedulePush();
      notify();
    });
    notify();
    return running;
  }
  function schedulePush() {
    dirty = true;
    notify();
    if (disabled || !readyDone) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(flush, Math.max(30000, pausedUntil - Date.now()));
  }
  async function flush() {
    if (disabled || !readyDone || !dirty || pausedUntil > Date.now()) return false;
    await run();
    return !dirty && !lastError;
  }
  try {
    Storage.prototype.setItem = function (key, value) {
      const name = String(key);
      const previous = nativeGetItem.call(this, name);
      const result = nativeSetItem.call(this, name, value);
      if (this === window.localStorage && previous !== String(value) && isTracked(name)) schedulePush();
      return result;
    };
  } catch (_) {}

  window.addEventListener("online", () => { if (!disabled && readyDone && Date.now() >= pausedUntil && (dirty || lastError)) run(); });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flush(); });
  window.ReviewCloudSync = {
    ready, flush, getStatus: status,
    async syncNow() {
      if (disabled) throw new Error("此页面已关闭云端同步");
      await ready;
      if (running) await running;
      else await run();
      if (lastError) throw new Error(lastError);
      if (dirty) throw new Error("同步期间有新作答，请再同步一次");
      return status();
    },
    exportBackup() {
      const snapshot = { updatedAt: Date.now(), records: collectRecords() };
      checkedRecords(snapshot);
      return JSON.stringify(snapshot, null, 2);
    },
    importBackup(text) {
      if (running) throw new Error("同步进行中，请稍后导入");
      const records = checkedRecords(parse(text, null));
      applyRecords(mergeAll(collectRecords(), records, true));
      schedulePush();
    },
  };
  disabled = new URLSearchParams(location.search).get("sync") === "off";
  function finish() {
    readyDone = true;
    resolveReady();
    if (dirty && (!lastError || pausedUntil > Date.now())) schedulePush();
    notify();
  }
  if (disabled) finish();
  else run(true).finally(finish);
})();
