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
  const CHUNK_SIZE = 650;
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
  let applying = false;
  let disabled = false;
  let readyDone = false;
  let dirty = false;
  let pushTimer = 0;
  let flushPromise = null;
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
  async function pack(records) {
    if (!compressed) return "";
    const source = new TextEncoder().encode(JSON.stringify(records));
    const stream = new Blob([source]).stream().pipeThrough(new CompressionStream("gzip"));
    return bytesToBase64(new Uint8Array(await new Response(stream).arrayBuffer()));
  }
  async function unpack(packed) {
    const stream = new Blob([base64ToBytes(packed)]).stream().pipeThrough(new DecompressionStream("gzip"));
    return JSON.parse(await new Response(stream).text());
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
    return (Array.isArray(record?.attempts) ? record.attempts : []).reduce((latest, attempt) => Math.max(latest, Number(attempt?.at) || 0), 0);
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
      merged[id] = {
        ...primary,
        wrong: { ...(primary.wrong || {}) },
        familiar,
        attempts: mergeAttempts(left.attempts, right.attempts),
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
  async function fetchShard(id) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    try {
      const response = await fetch(ENDPOINT + id, { cache: "no-store", signal: controller.signal });
      if (!response.ok) throw new Error(`cloud read ${response.status}`);
      const body = await response.json();
      const chunk = body?.data?.c;
      return typeof chunk === "string" && chunk !== "~" ? chunk : "";
    } finally {
      clearTimeout(timer);
    }
  }
  async function fetchRemote() {
    const chunks = await Promise.all(SHARD_IDS.map(fetchShard));
    const copies = [];
    for (const offset of [0, 2]) {
      const packed = `${chunks[offset]}${chunks[offset + 1]}`;
      if (!packed) continue;
      try {
        const value = await unpack(packed);
        if (value && typeof value === "object" && value.records && typeof value.records === "object") copies.push(value);
      } catch (_) {}
    }
    if (!copies.length) throw new Error("cloud copy unavailable");
    return copies.sort((a, b) => (Number(b.updatedAt) || 0) - (Number(a.updatedAt) || 0))[0];
  }
  async function pushShards(records) {
    if (!compressed) return false;
    const packed = await pack({ updatedAt: Date.now(), records });
    if (!packed || packed.length > CHUNK_SIZE * 2) return false;
    const chunks = [packed.slice(0, CHUNK_SIZE) || "~", packed.slice(CHUNK_SIZE, CHUNK_SIZE * 2) || "~"];
    for (const offset of [0, 2]) {
      for (let part = 0; part < 2; part++) {
        const index = offset + part;
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 6000);
        try {
          const response = await fetch(ENDPOINT + SHARD_IDS[index], {
            method: "PUT",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ name: "fcr-sync", data: { i: index, c: chunks[part] } }),
            signal: controller.signal,
          });
          if (!response.ok) throw new Error(`cloud write ${response.status}`);
        } finally {
          clearTimeout(timer);
        }
      }
    }
    localSet(META_KEY, JSON.stringify({ updatedAt: Date.now() }));
    return true;
  }
  function schedulePush(delay = 900) {
    if (disabled || !readyDone || applying) return;
    dirty = true;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => { flush(); }, delay);
  }
  function flush(force = false) {
    if (disabled) return Promise.resolve(false);
    if (flushPromise) {
      if (force) dirty = true;
      return flushPromise;
    }
    if (!dirty && !force) return Promise.resolve(true);
    dirty = false;
    flushPromise = (async () => {
      const records = collectRecords();
      if (!Object.keys(records).length) return false;
      const ok = await pushShards(records);
      if (!ok) dirty = true;
      return ok;
    })().catch(() => {
      dirty = true;
      return false;
    }).finally(() => {
      flushPromise = null;
      if (dirty) {
        clearTimeout(pushTimer);
        pushTimer = setTimeout(() => { flush(); }, 5000);
      }
    });
    return flushPromise;
  }
  async function initialSync() {
    if (!compressed) return;
    const localRecords = collectRecords();
    const localMeta = readMeta();
    const localUpdatedAt = Number(localMeta.updatedAt) || 0;
    let remote;
    try {
      remote = await fetchRemote();
    } catch (_) {
      if (Object.keys(localRecords).length) dirty = true;
      return;
    }
    if (!remote) {
      if (Object.keys(localRecords).length) dirty = true;
      return;
    }
    const localNewer = localUpdatedAt > (Number(remote.updatedAt) || 0);
    const merged = mergeAll(localRecords, remote.records, localNewer);
    applying = true;
    try {
      for (const [key, value] of Object.entries(merged)) {
        if (localGet(key) !== value) nativeSetItem.call(localStorage, key, value);
      }
    } catch (_) {
    } finally {
      applying = false;
    }
    const stamp = Math.max(localUpdatedAt, Number(remote.updatedAt) || 0);
    localSet(META_KEY, JSON.stringify({ updatedAt: stamp }));
    if (canonical(merged) !== canonical(remote.records)) dirty = true;
  }

  try {
    Storage.prototype.setItem = function (key, value) {
      const name = String(key);
      const previous = nativeGetItem.call(this, name);
      const result = nativeSetItem.call(this, name, value);
      if (this === window.localStorage && previous !== String(value) && isTracked(name) && !applying) schedulePush();
      return result;
    };
  } catch (_) {}

  window.addEventListener("online", () => { if (dirty) schedulePush(100); });
  window.addEventListener("pagehide", () => { if (dirty) flush(); });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && dirty) flush(); });

  window.ReviewCloudSync = {
    ready,
    flush,
    getStatus: () => ({ ready: readyDone, dirty, shared: true }),
  };

  if (new URLSearchParams(location.search).get("sync") === "off") {
    disabled = true;
    readyDone = true;
    resolveReady();
    return;
  }

  initialSync().finally(() => {
    readyDone = true;
    resolveReady();
    if (dirty) schedulePush(250);
  });
})();
