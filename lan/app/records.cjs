"use strict";
const PROGRESS_KEY = "learning-exam-progress-v2";
  const TRACKED_KEYS = new Set([
    "learning-exam-progress-v2",
    "comm-base-attempts-v1",
    "comm-question-familiar-v1",
    "signals-question-familiar-v1",
    "signals-study-attempts-v1",
  ]);
  const LEGACY_KEY = /^(fourcourses-2026-(five|answer)-|learning-exam-known-)/;

function isTracked(key) { return TRACKED_KEYS.has(key) || LEGACY_KEY.test(key); }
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
      const leftSet = new Set(left.attempts || []);
      const latest = new Map();
      for (const item of attempts) latest.set(String(item.qid), item);
      for (const [qid, item] of latest) {
        const owner = leftSet.has(item) ? left : right;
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
    for (const [id, exam] of Object.entries(parse(records[PROGRESS_KEY], {}))) {
      if (!/^[a-zA-Z0-9_-]{1,90}$/.test(id) || ["__proto__","prototype","constructor"].includes(id)) throw new Error("题库标识无效");
      for (const a of exam.attempts || []) {
        if (!a || typeof a.qid !== "string" || !Number.isSafeInteger(a.at) || typeof a.correct !== "boolean") throw new Error("作答记录无效");
      }
    }
    return records;
  }

if(typeof module !== 'undefined') module.exports = { checkedRecords, mergeAll, canonical, PROGRESS_KEY };
