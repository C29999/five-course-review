/* Cross-IP study record sync: local-first storage with compressed, sharded cloud backup. */
(function () {
  "use strict";

  const ENDPOINT = "https://api.restful-api.dev/objects/";
  // Read the previous deployment during migration, but never overwrite its snapshots.
  const HEADS = ["ff808181a2289a8e01a2a82f6ff630cb","ff808181a2289a8e01a2a82f75c730cc"];
  const BASE_TIME = 1798157575447;
  const CHUNK_SIZE = 595;
  const lane = Math.min(screen.width, screen.height) < 600 ? 1 :
    (navigator.maxTouchPoints > 0 && Math.min(screen.width, screen.height) < 1100 ? 2 : 0);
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

  const PAIR_KEY = "fcr-device-pair-v4";
  const pairToken = new URLSearchParams(location.hash.slice(1)).get("pair") || window.fcrLocalPair || localGet(PAIR_KEY);
  let seed = null;
  let pairKey = null;
  let JOURNALS = [];
  let pairIssue = "";
  async function openSealed(text, context) {
    const bytes = base64ToBytes(text);
    const params = {name:"AES-GCM", iv:bytes.slice(0,12), additionalData:new TextEncoder().encode(context)};
    const clear = await crypto.subtle.decrypt(params, pairKey, bytes.slice(12));
    return unpack(bytesToBase64(new Uint8Array(clear)));
  }
  async function sealChange(change) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const params = {name:"AES-GCM", iv, additionalData:new TextEncoder().encode("fcr-changes-v4")};
    const sealed = await crypto.subtle.encrypt(params, pairKey, base64ToBytes(await pack(change)));
    const result = new Uint8Array(12 + sealed.byteLength);
    result.set(iv); result.set(new Uint8Array(sealed), 12);
    return bytesToBase64(result);
  }
  async function pairDevice() {
    if (!pairToken) return;
    if (!/^[A-Za-z0-9_-]{43}$/.test(pairToken)) throw new Error("配对链接无效");
    const raw = base64ToBytes(pairToken.replace(/-/g, "+").replace(/_/g, "/")+"=");
    pairKey = await crypto.subtle.importKey("raw",raw,"AES-GCM",false,["encrypt","decrypt"]);
    const data = await openSealed(window.fcrSealedSeed, "fcr-pair-v4");
    checkedRecords(data.snapshot);
    if (data.lanes.length !== 3 || !data.lanes.every(isId)) throw new Error("配对信息不完整");
    applyRecords(mergeAll(collectRecords(), data.snapshot.records, true));
    JOURNALS = data.lanes;
    seed = data.snapshot;
    localSet(PAIR_KEY, pairToken);
    if (location.hash.startsWith("#pair=")) history.replaceState(null,"",location.pathname+location.search);
  }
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
      const marks = {};
      for (const source of [right.marks || {}, left.marks || {}]) {
        for (const [qid, stamp] of Object.entries(source)) {
          if (Math.abs(stamp) > Math.abs(marks[qid] || 0)) marks[qid] = stamp;
        }
      }
      for (const [qid, stamp] of Object.entries(marks)) {
        if (stamp > 0) familiar[qid] = true;
        else delete familiar[qid];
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
        ...primary, wrong, familiar, attempts, ...(Object.keys(marks).length ? { marks } : {}),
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
        pausedUntil = Date.now() + 60 * 60 * 1000;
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
  const identity = a => JSON.stringify([a.qid, a.at, !!a.correct]);
  function changes(records, remote) {
    const result = {};
    for (const [key, value] of Object.entries(records)) {
      if (value === remote[key]) continue;
      if (key !== PROGRESS_KEY) { result[key] = value; continue; }
      const previous = parse(remote[key], {});
      const exams = {};
      for (const [id, exam] of Object.entries(parse(value, {}))) {
        const prev = previous[id] || {};
        const seen = new Set((prev.attempts || []).map(identity));
        const attempts = (exam.attempts || []).filter(a => !seen.has(identity(a)));
        const marks = Object.fromEntries(Object.entries(exam.marks || {}).filter(([k,t]) =>
          Math.abs(t) > Math.abs(prev.marks?.[k] || 0)));
        const familiar = Object.fromEntries(Object.entries(exam.familiar || {}).filter(([k,v]) => v && !prev.familiar?.[k]));
        if (!attempts.length && !Object.keys(marks).length && !Object.keys(familiar).length) continue;
        const wrong = {};
        for (const a of attempts) if (exam.wrong?.[a.qid]) wrong[a.qid] = true;
        exams[id] = { wrong, familiar, attempts, marks };
      }
      if (Object.keys(exams).length) result[key] = JSON.stringify(exams);
    }
    return result;
  }

  const cacheKey = id => "fcr-archive-" + id;
  function validate(row, name) {
    const d = row?.data;
    if (row?.name !== name || d?.v !== 4 || typeof d.c !== "string" || (d.p !== "" && !isId(d.p))) {
      throw new Error("云端进度不完整，请稍后重试");
    }
    return d;
  }
  async function oldPage(id) {
    const cached = parse(localGet(cacheKey(id)), null);
    if (cached) return cached;
    const data = validate((await batch([id])).get(id), "fcr-history");
    localSet(cacheKey(id), JSON.stringify(data));
    return data;
  }
  async function readLog(head) {
    const blocks = [];
    const visited = new Set();
    let cursor = head, text = "";
    while (cursor) {
      text += cursor.c;
      if (!cursor.more && text) {
        const change = decodeSnapshot(await openSealed(text, "fcr-changes-v4"));
        checkedRecords(change);
        blocks.push(change);
        text = "";
      }
      if (!cursor.p) break;
      if (!isId(cursor.p) || visited.has(cursor.p) || visited.size >= 512) throw new Error("云端历史记录异常");
      visited.add(cursor.p);
      cursor = await oldPage(cursor.p);
    }
    if (text) throw new Error("云端记录未写完");
    return blocks;
  }
  async function fetchRemote() {
    const rows = await batch([...JOURNALS, ...HEADS]);
    const snapshot = {updatedAt:seed.updatedAt, records:seed.records};
    const heads = JOURNALS.map((id, i) => validate(rows.get(id), "fcr-device-" + i));
    const logs = await Promise.all(heads.map(readLog));
    for (const change of logs.flat().sort((a,b) => a.updatedAt - b.updatedAt)) {
      snapshot.records = mergeAll(change.records, snapshot.records, true);
      snapshot.updatedAt = Math.max(change.updatedAt, snapshot.updatedAt);
    }
    // Migrate late writes from devices that had the old page open.
    const legacyHead = HEADS.filter(id => rows.has(id)).map(id => indexOfRow(rows,id)).sort((a,b)=>b.t-a.t)[0];
    let legacy = {};
    if (legacyHead && legacyHead.t > BASE_TIME) {
      const key = "fcr-imported-" + legacyHead.id;
      let old = parse(localGet(key), null);
      if (old?.updatedAt !== legacyHead.t) {
        old = decodeSnapshot(await unpack(joinParts(legacyHead, await batch(legacyHead.ids))));
        if (old.updatedAt !== legacyHead.t) throw new Error("其他设备正在更新进度");
        checkedRecords(old);
        localSet(key, JSON.stringify(old));
      }
      legacy = old.records;
    }
    return { snapshot, legacy, head: heads[lane], tail: logs[lane][0] };
  }
  async function freeze(data) {
    const row = await request("", "POST", { name: "fcr-history", data });
    if (!isId(row.id) || validate(row, "fcr-history").c !== data.c || row.data.p !== data.p) {
      throw new Error("历史记录写入失败");
    }
    localSet(cacheKey(row.id), JSON.stringify(data));
    return row.id;
  }
  async function upload(delta, head, tail) {
    const t = Date.now();
    const encode = records => sealChange(encodeSnapshot({updatedAt: t, records}));
    let c = await encode(delta);
    let p = head.p;
    if (tail) {
      const expanded = head.more ? "" : await encode(mergeAll(delta, tail.records, true));
      if (expanded && expanded.length <= CHUNK_SIZE) c = expanded;
      else p = await freeze(head);
    }
    // Only the final pointer is mutable. An interrupted upload leaves the old log intact.
    let more = false;
    while (c.length > CHUNK_SIZE) {
      p = await freeze({ v:4, c:c.slice(-CHUNK_SIZE), p, more });
      more = true;
      c = c.slice(0,-CHUNK_SIZE);
    }
    const id = JOURNALS[lane], name = "fcr-device-" + lane;
    if (p !== head.p) {
      const live = validate((await batch([id])).get(id), name);
      if (live.c !== head.c || live.p !== head.p) throw new Error("其他设备刚更新了记录，稍后重试");
    }
    const data = { v:4, c, p, more };
    await request("/" + id, "PUT", {name, data});
    const check = validate((await batch([id])).get(id), name);
    if (check.c !== c || check.p !== p || !!check.more !== more) throw new Error("云端写入未通过校验");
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
    return { ready: readyDone, dirty, shared: !disabled, paired: !!seed, busy: !!running, lastError, lastSynced };
  }
  function notify() {
    window.dispatchEvent(new CustomEvent("review-sync-status", { detail: status() }));
  }
  async function synchronize(pullOnly) {
    if (!canCompress) throw new Error("浏览器无法压缩记录，请导出备份");
    const { snapshot, legacy, head, tail } = await fetchRemote();
    pausedUntil = 0;
    const local = collectRecords();
    const remote = mergeAll(legacy, snapshot.records, false);
    const merged = mergeAll(local, remote, Number(readMeta().updatedAt) > snapshot.updatedAt);
    applyRecords(merged);
    const delta = changes(merged, snapshot.records);
    dirty = !!Object.keys(delta).length;
    if (dirty && pullOnly) return;
    const updatedAt = dirty ? await upload(delta, head, tail) : snapshot.updatedAt;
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
      if (dirty) schedulePush();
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
    pushTimer = setTimeout(flush, Math.max(lastError ? 120000 : 25000, pausedUntil - Date.now()));
  }
  async function flush() {
    if (disabled || !navigator.onLine || !readyDone || !dirty || pausedUntil > Date.now()) return false;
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

  window.addEventListener("online", () => { if (!disabled && readyDone && Date.now() >= pausedUntil) run(); });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flush();
    else if (!disabled && readyDone && Date.now() >= pausedUntil && (dirty || Date.now() - lastSynced >= 30000)) run();
  });
  window.ReviewCloudSync = {
    ready, flush, getStatus: status,
    previewMerge(records) {
      return mergeAll(collectRecords(), checkedRecords({ records }), true);
    },
    async syncNow() {
      if (disabled) throw new Error(pairIssue || "请用专用二维码配对本机");
      await ready;
      if (running) {
        await running;
        if (!lastError && dirty) await run();
      } else await run();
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
    if (dirty) schedulePush();
    notify();
  }
  pairDevice().catch(() => {
    pairIssue = "配对失败，请用系统浏览器打开专用链接";
  }).finally(() => {
    if (!seed) {
      disabled = true;
      lastError = pairIssue || "本机尚未配对，请打开专用链接";
    }
    finish();
    if (!disabled && navigator.onLine) run(true);
  });
})();
