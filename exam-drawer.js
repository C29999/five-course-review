/* 学习通原题刷题：先选答案再交卷，提交前不写入答案与解析。 */
(function () {
  "use strict";
  function boot() {
  const isChoiceQuestion = (question) => ["single", "multiple", "judge"].includes(question.type);
  const homework = window.LEARNING_COMM_HOMEWORK_BANK?.exams || [];
  const rawSignalExams = window.LEARNING_EXAM_BANK?.exams || [];
  const sourceExams = [window.LEARNING_COMM_QUIZ_1, ...homework, ...rawSignalExams]
    .filter(Boolean)
    .filter((exam) => exam.questions.some(isChoiceQuestion))
    .map((exam) => ({ ...exam, questions: exam.questions.filter(isChoiceQuestion) }));
  if (!sourceExams.length) return;
  const commExams = sourceExams.filter((exam) => exam.course === "comm");
  const commTotal = commExams.reduce((sum, exam) => sum + exam.questions.length, 0);
  const commBank = commExams.length > 1 ? {
    id: "comm-all",
    course: "comm",
    courseName: "通信原理",
    title: `全部选择题题库（${commTotal} 题）`,
    source: "学习通 · 通信原理（高阶）· 聚合题库",
    meta: `${commTotal} 题 · ${commExams.length} 套（单选 / 多选 / 判断）`,
    note: "当前只刷选择题：计算、填空、简答暂时隐藏。抽题按考点重要性从高到低，错题与熟悉标记保留。",
    aggregate: true,
    questions: commExams.flatMap((exam) => exam.questions.map((question) => ({ ...question, ownerId: exam.id }))),
  } : null;
  const signalExams = sourceExams.filter((exam) => exam.course === "signals");
  const signalTotal = signalExams.reduce((sum, exam) => sum + exam.questions.length, 0);
  const signalBank = signalExams.length > 1 ? {
    id: "signals-all",
    course: "signals",
    courseName: "信号与系统",
    title: `全部选择题题库（${signalTotal} 题）`,
    source: "学习通 · 信号与系统（本科）· 聚合题库",
    meta: `${signalTotal} 题 · ${signalExams.length} 套（单选 / 多选 / 判断）`,
    note: "当前只刷选择题：填空、简答、计算与待批阅任务暂时隐藏。抽题按考点重要性从高到低，错题与熟悉标记保留。",
    aggregate: true,
    questions: signalExams.flatMap((exam) => exam.questions.map((question) => ({ ...question, ownerId: exam.id }))),
  } : null;
  const exams = [commBank, signalBank, ...sourceExams].filter(Boolean);
  let activeExams = exams;
  const embedded = () => state.exam.course === "embedded";

  const typeNames = { single: "单选", multiple: "多选", judge: "判断", fill: "填空", short: "简答", calc: "计算", design: "分析设计" };
  const STORE_KEY = "learning-exam-progress-v2";
  const state = {
    exam: exams[0],
    type: "all",
    count: 20,
    order: "importance",
    queue: [],
    pos: 0,
    selected: new Set(),
    submitted: false,
    outcome: "",
    wasWrong: false,
    selfFinished: false,
    correct: 0,
    wrong: 0,
    retry: [],
    round: 1,
    sortMode: "importance",
  };

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return saved && typeof saved === "object" ? saved : {};
    } catch (_) {
      return {};
    }
  }
  let savedProgress = loadProgress();
  window.addEventListener("review-records-merged", () => {
    savedProgress = loadProgress();
    const setup = document.getElementById("le-setup");
    if (setup && !setup.hidden && setup.querySelector("#le-sync-now")) showSetup();
  });
  function syncStatus() {
    const line = document.getElementById("le-sync-status");
    if (!line) return;
    const status = window.ReviewCloudSync?.getStatus();
    const button = document.getElementById("le-sync-now");
    const offline = status?.ready && !status.paired && !window.fcrLanMode &&
      status.lastError === "本机尚未配对，请打开专用链接";
    button.hidden = !!offline;
    if (offline) {
      line.classList.remove("le-sync-error");
      line.textContent = "进度保存在本机 · 云端未配对";
      return;
    }
    button.disabled = !!status?.busy;
    button.textContent = status?.busy ? "同步中…" : "同步云端记录";
    line.classList.toggle("le-sync-error", !!status?.lastError);
    line.textContent = !status ? "同步组件未加载，请刷新页面" :
      status.busy ? "正在核对云端记录…" :
      status.lastError ? status.lastError + "。可先导出本机备份。" :
      status.dirty ? "本机有待同步的记录" :
      status.lastSynced ? "已同步 · " + Object.values(savedProgress).reduce((n,r) => n + (r.attempts?.length || 0), 0) +
        " 次作答 · " + new Date(status.lastSynced).toLocaleTimeString() : "本机记录";
  }
  window.addEventListener("review-sync-status", syncStatus);
  function questionOwner(question, fallback = state.exam.id) {
    return question.ownerId || fallback;
  }

  function persist() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(savedProgress));
    } catch (_) {}
  }
  function recordAttempt(question, correct) {
    const owner = questionOwner(question);
    const record = examRecord(owner);
    if (!Array.isArray(record.attempts)) record.attempts = [];
    record.attempts.push({ qid: String(question.id), correct: !!correct, at: Date.now(), examId: owner, ...(question.self ? {self:true} : {}) });
    persist();
    window.dispatchEvent(new CustomEvent("study-progress-change", {
      detail: { examId: owner, qid: String(question.id), correct: !!correct },
    }));
  }
  function examRecord(examId = state.exam.id) {
    const key = String(examId);
    const record = savedProgress[key] && typeof savedProgress[key] === "object" ? savedProgress[key] : {};
    record.wrong = record.wrong && typeof record.wrong === "object" ? record.wrong : {};
    record.familiar = record.familiar && typeof record.familiar === "object" ? record.familiar : {};
    savedProgress[key] = record;
    return record;
  }
  function isWrong(question, examId) {
    return !!examRecord(questionOwner(question, examId)).wrong[String(question.id)];
  }
  function setWrong(question, value) {
    const wrong = examRecord(questionOwner(question)).wrong;
    if (value) wrong[String(question.id)] = true;
    else delete wrong[String(question.id)];
    persist();
  }
  function isFamiliar(question, examId) {
    return !!examRecord(questionOwner(question, examId)).familiar[String(question.id)];
  }
  function setFamiliar(question, value) {
    const record = examRecord(questionOwner(question));
    const familiar = record.familiar;
    if (!record.marks) record.marks = {};
    record.marks[String(question.id)] = value ? Date.now() : -Date.now();
    if (value) familiar[String(question.id)] = true;
    else delete familiar[String(question.id)];
    persist();
  }
  function questionHistory(question) {
    const record = examRecord(questionOwner(question));
    const attempts = Array.isArray(record.attempts) ? record.attempts : [];
    let total = 0;
    let correct = 0;
    for (const attempt of attempts) {
      if (String(attempt.qid) !== String(question.id)) continue;
      total++;
      if (attempt.correct) correct++;
    }
    return { total, correct, accuracy: total ? Math.round(correct / total * 100) : null };
  }
  function historyLabel(question) {
    const stats = questionHistory(question);
    if (question.self) return `自评 ${stats.total} 次 · 不计分`;
    return `刷过 ${stats.total} 次 · 正确率 ${stats.accuracy === null ? "—" : `${stats.accuracy}%`}`;
  }
  function examAttemptSummary() {
    let questions = 0;
    let attempts = 0;
    let correct = 0;
    for (const question of state.exam.questions) {
      const stats = questionHistory(question);
      if (!stats.total) continue;
      questions++;
      if (question.self) continue;
      attempts += stats.total;
      correct += stats.correct;
    }
    return { questions, attempts, correct, accuracy: attempts ? Math.round(correct / attempts * 100) : null };
  }
  function refreshHistoryBadge(question) {
    const badge = $("#le-history");
    if (badge) badge.textContent = historyLabel(question);
  }

  // Migrate the earlier "这题会了" flags into the new familiar list.
  for (const exam of exams) {
    for (const question of exam.questions) {
      try {
        const owner = questionOwner(question, exam.id);
        if (localStorage.getItem(`learning-exam-known-${owner}-${question.id}`) === "1" &&
            !examRecord(owner).marks?.[question.id] && !isFamiliar(question, exam.id)) {
          examRecord(owner).familiar[String(question.id)] = true;
        }
      } catch (_) {}
    }
  }
  persist();

  const launcher = document.createElement("button");
  launcher.type = "button";
  launcher.className = "le-launch";
  launcher.id = "le-launch";
  launcher.setAttribute("aria-label", "打开学习通原题刷题");
  launcher.innerHTML = "<b>学习通</b>原题刷题";
  document.body.append(launcher);

  const overlay = document.createElement("div");
  overlay.className = "le-overlay";
  overlay.id = "le-overlay";
  overlay.hidden = true;
  overlay.innerHTML = `
    <section class="le-dialog" role="dialog" aria-modal="true" aria-labelledby="le-title" tabindex="-1">
      <header class="le-head">
        <div><small>LEARNING · ORIGINAL QUIZ</small><h2 id="le-title">学习通原题刷题</h2><p id="le-subtitle">选答案、判对错、收错题</p></div>
        <button class="le-close" id="le-close" type="button">关闭</button>
      </header>
      <div class="le-body">
        <div class="le-setup" id="le-setup"></div>
        <div class="le-card" id="le-card" hidden></div>
        <div class="le-done" id="le-done" hidden></div>
      </div>
    </section>`;
  document.body.append(overlay);
  let inlineMode = false;
  let inlineHost = null;
  const inlineTitle = overlay.querySelector(".le-head h2");
  const inlineSubtitle = overlay.querySelector(".le-head p");
  const inlineSmall = overlay.querySelector(".le-head small");

  const $ = (selector, root = overlay) => root.querySelector(selector);
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const rich = (value) => esc(value).replace(/&lt;br\s*\/?&gt;/gi, "<br>");
  const current = () => state.queue[state.pos];
  const wrongQuestions = () => state.exam.questions.filter((question) => isWrong(question) && !isFamiliar(question));
  const familiarCount = () => state.exam.questions.filter((question) => isFamiliar(question)).length;

  function fallbackFocus(focusId) {
    const item = document.querySelector(`#course2 .focus-item[data-focus="${Number(focusId)}"]`);
    if (!item) return null;
    const stars = (item.querySelector(".stars")?.textContent.match(/★/g) || []).length || 3;
    const title = item.querySelector(".focus-name strong")?.textContent.trim() || "对应考点";
    const meta = item.querySelector(".focus-name small")?.textContent.trim() || "";
    const level = item.querySelector(".focus-level b")?.textContent.trim() || "";
    const red = (item.dataset.tags || "").split(/\s+/).includes("red");
    return { stars, title, meta, score: stars * 100 + (level === "重点" ? 20 : level === "难点" ? 15 : 0) + (red ? 2 : 0) };
  }

  function knowledgeOf(question) {
    if (question.focusId !== undefined && question.focusId !== null) {
      const fromHub = window.COMM_FOCUS_MAP?.get?.(Number(question.focusId));
      const focus = fromHub || fallbackFocus(question.focusId);
      if (focus) {
        return {
          kind: "comm",
          id: Number(question.focusId),
          stars: focus.stars,
          title: focus.title,
          meta: focus.meta,
          score: focus.score,
          label: `${"★".repeat(focus.stars)} ${focus.title}`,
        };
      }
    }
    if (question.signalFocusId) {
      const focus = window.SIGNAL_FOCUS_MAP?.get?.(question.signalFocusId);
      const stars = focus?.stars || 3;
      return {
        kind: "signal",
        id: question.signalFocusId,
        chapter: question.signalChapter,
        stars,
        score: focus?.score || stars * 100,
        title: focus?.title || question.focusLabel || "信号的频域分析",
        meta: focus ? `信号与系统 · 第 ${focus.chapter} 章` : "信号与系统 · 第四章",
        label: `信号与系统 · ${focus?.title || question.focusLabel || "信号的频域分析"}`,
      };
    }
    if (question.signalChapter) {
      return {
        kind: "signal",
        chapter: question.signalChapter,
        stars: 3,
        score: 300,
        title: question.focusLabel || "信号的频域分析",
        meta: "信号与系统 · 第四章",
        label: question.focusLabel || "信号与系统 · 信号的频域分析",
      };
    }
    return null;
  }
  function importanceOf(question) {
    return knowledgeOf(question)?.score || 0;
  }
  function sortByImportance(list) {
    return list.slice().sort((a, b) => importanceOf(b) - importanceOf(a));
  }

  function optionParts(raw, index) {
    const match = String(raw).match(/^\s*([A-F])[.、．]\s*(.*)$/);
    return match ? { letter: match[1], body: match[2] } : { letter: "ABCDEF"[index], body: String(raw) };
  }
  function correctLetters(question) {
    const raw = String(Array.isArray(question.answer) ? question.answer.join("") : question.answer).trim();
    if (question.type === "judge") {
      if (/^(对|正确|A)$/.test(raw)) return "A";
      if (/^(错|错误|B)$/.test(raw)) return "B";
    }
    if (question.type === "multiple") return raw.replace(/[^A-F]/g, "").split("").sort().join("");
    return raw.replace(/[^A-F]/g, "").slice(0, 1);
  }
  function answerDisplay(question) {
    if (question.type === "calc") return "参考解答见下方";
    if (question.type === "short") return "参考解答见解析";
    if (question.type === "judge") {
      const raw = String(question.answer);
      return raw === "对" ? "A · 对" : raw === "错" ? "B · 错" : raw;
    }
    return Array.isArray(question.answer) ? question.answer.join("、") : String(question.answer);
  }
  function guideText(node) {
    return node ? node.textContent.replace(/\s+/g, " ").trim() : "";
  }
  function analysisSteps(text) {
    const value = String(text || "").trim();
    if (!value) return [];
    const pieces = value.split(/[；;。]/).map((item) => item.trim()).filter(Boolean);
    return pieces.length > 1 ? pieces.map((item) => `${item}。`) : [value];
  }
  function correctOptionDetail(question) {
    const letters = correctLetters(question);
    if (!question.options?.length || !letters) return "";
    const matched = question.options
      .map((raw, index) => optionParts(raw, index))
      .filter((part) => letters.includes(part.letter));
    if (!matched.length) return "";
    return `<div class="le-key-detail">${matched.map((part) => `<span><b>${esc(part.letter)}</b>${esc(part.body)}</span>`).join("")}</div>`;
  }
  function beginnerGuide(question) {
    const knowledge = knowledgeOf(question);
    if (!knowledge) return null;
    if (knowledge.kind === "comm") {
      const item = document.querySelector(`#course2 .focus-item[data-focus="${Number(knowledge.id)}"]`);
      const detail = item?.querySelector(".focus-detail");
      if (!detail) return null;
      const walk = [...detail.querySelectorAll(".walk > div")].map((node) => {
        const label = guideText(node.querySelector("b"));
        const body = guideText(node.querySelector("p"));
        return label && body ? `${label}：${body}` : guideText(node);
      }).filter(Boolean);
      return {
        title: knowledge.title,
        meta: knowledge.meta,
        concept: guideText(detail.querySelector(".plain")),
        cue: guideText(detail.querySelector(".cue")),
        ask: guideText(detail.querySelector(".exam-prompt")),
        walk,
      };
    }
    if (knowledge.kind === "signal") {
      const lesson = document.getElementById(knowledge.id);
      if (!lesson) return null;
      const problem = lesson.querySelector(".problem");
      return {
        title: knowledge.title,
        meta: knowledge.meta,
        concept: guideText(lesson.querySelector(".concept")),
        cue: [...lesson.querySelectorAll(".equations > div")].map(guideText).filter(Boolean).slice(0, 3).join("；"),
        ask: guideText(problem?.querySelector(".ask")),
        walk: [...(problem?.querySelectorAll(".answer ol > li") || [])].map(guideText).filter(Boolean),
        tip: guideText(problem?.querySelector(".answer .tip")),
      };
    }
    return null;
  }
  function beginnerGuideHtml(question) {
    const guide = beginnerGuide(question);
    const knowledge = knowledgeOf(question);
    const typeLabel = typeNames[question.type] || "题目";
    const stem = String(question.stem || "").replace(/\s+/g, " ").trim();
    let ask;
    if (question.type === "judge") ask = `判断这句话是否正确：“${stem}”`;
    else if (question.type === "multiple") ask = `从选项中选出所有符合题意的答案。题目问的是：${stem}`;
    else if (question.type === "single") ask = `从选项中选出最符合题意的一项。题目问的是：${stem}`;
    else if (question.type === "fill") ask = `根据题意把空缺补充完整：${stem}`;
    else if (question.type === "short") ask = `按题目要求写出解答：${stem}`;
    else ask = `按步骤完成计算：${stem}`;
    const reasoning = analysisSteps(question.analysis);
    const steps = [];
    if (knowledge?.title) steps.push(`先锁定考点：${knowledge.title}。`);
    steps.push(...reasoning);
    const objective = question.options?.length && question.type !== "calc" && question.type !== "short";
    const correct = correctLetters(question);
    const correctParts = objective
      ? question.options.map((raw, index) => optionParts(raw, index)).filter((part) => correct.includes(part.letter))
      : [];
    if (question.type === "judge") {
      steps.push(`所以本题判断为：${String(question.answer)}。`);
    } else if (objective && correctParts.length) {
      steps.push(`所以本题选 ${answerDisplay(question)}：${correctParts.map((part) => `${part.letter}. ${part.body}`).join("；")}。`);
    } else if (question.type === "fill" || question.type === "short" || question.type === "calc") {
      steps.push("最后把所得结果与题干条件逐项核对，尤其检查公式、符号、单位和取值范围。");
    }
    let review = "";
    if (objective) {
      review = `<div class="le-option-review">${question.options.map((raw, index) => {
        const part = optionParts(raw, index);
        const ok = correct.includes(part.letter);
        return `<div class="${ok ? "is-ok" : "is-no"}"><b>${ok ? "✓" : "×"} ${esc(part.letter)}</b><span>${esc(part.body)}</span><em>${ok ? (question.type === "multiple" ? "本题正确项" : "本题应选") : "排除"}</em></div>`;
      }).join("")}</div>`;
    } else {
      review = `<p class="le-guide-note">本题没有可排除的选项，属于${esc(typeLabel)}。先自己写出答案，再对照上面的参考答案和下面的分步解析补足遗漏。</p>`;
    }
    let tip;
    if (question.type === "judge") tip = "判断题看到“只能、一定、全部、无关”等绝对化说法要格外小心；只要能找到一个反例，这句话就应判错。";
    else if (question.type === "multiple") tip = "多选题必须逐项判断，少选、错选都不能拿满分；不要因为某个选项看起来顺眼就直接全选。";
    else if (question.type === "fill") tip = "填空题除了数值正确，还要检查正负号、上下标、单位和文字表述是否与题干完全一致。";
    else if (question.type === "short") tip = "简答题先写结论，再按“条件→公式→代入→结果”展开，避免只写最后一句。";
    else if (question.type === "calc") tip = "计算题不要跳步，先写公式再代入数值，最后用量纲或数量级检查结果是否合理。";
    else tip = "单选题先排除明显错误或说法绝对的选项，再把选中的答案代回题干检查是否完整回答问题。";
    const supplement = [];
    if (guide?.concept) supplement.push(`<p>${rich(guide.concept)}</p>`);
    if (guide?.cue) supplement.push(`<p><b>做题抓手：</b>${rich(guide.cue)}</p>`);
    if (guide?.ask) supplement.push(`<p class="le-guide-ask"><b>同考点例题：</b>${rich(guide.ask)}</p>`);
    if (guide?.walk?.length) supplement.push(`<ol class="le-guide-walk">${guide.walk.map((step) => `<li>${rich(step)}</li>`).join("")}</ol>`);
    if (guide?.tip) supplement.push(`<p class="le-guide-tip">${rich(guide.tip)}</p>`);
    const supplementHtml = supplement.length
      ? `<details class="le-guide-more"><summary>还不熟？展开同考点的大白话${guide?.ask || guide?.walk?.length ? "和例题" : ""}</summary><div>${supplement.join("")}</div></details>`
      : "";
    return `
      <section class="le-beginner">
        <div class="le-beginner-head"><small>QUESTION-BY-QUESTION WALKTHROUGH</small><h3>本题小白精讲</h3><span>${esc(typeLabel)}${knowledge?.title ? ` · ${esc(knowledge.title)}` : ""}</span></div>
        <div class="le-guide-block"><h4><span>1</span>这题在问什么</h4><p>${rich(ask)}</p></div>
        <div class="le-guide-block"><h4><span>2</span>一步一步怎么想</h4><ol class="le-question-steps">${steps.map((step) => `<li>${rich(step)}</li>`).join("")}</ol></div>
        <div class="le-guide-block"><h4><span>3</span>把选项逐个对上</h4>${review}</div>
        <p class="le-guide-tip"><b>易错提醒　</b>${rich(tip)}</p>
        ${supplementHtml}
      </section>`;
  }

  function selectExam(examId) {
    if (typeof examId === "string") {
      const selected = activeExams.find((exam) => exam.id === examId);
      if (selected) {
        if (selected.past || selected.mixed) {
          if (!state.exam.past && !state.exam.mixed) state.beforePast = {count:state.count, deckOrder:state.deckOrder};
          state.count = selected.mixed ? 20 : "all";
          state.deckOrder = selected.mixed ? "mixed" : "source";
        } else if ((state.exam.past || state.exam.mixed) && state.beforePast) {
          Object.assign(state,state.beforePast);
        }
        state.exam = selected;
        state.type = "all";
        state.retry = [];
      }
    }
  }
  function detachInline() {
    if (!inlineMode) return;
    activeExams = exams;
    if (embedded()) selectExam(exams[0].id);
    inlineMode = false;
    inlineHost = null;
    overlay.classList.remove("le-inline");
    overlay.hidden = true;
    overlay.removeAttribute("style");
    document.body.classList.remove("le-inline-mode");
    overlay.setAttribute("hidden", "");
    $(".le-dialog").setAttribute("role", "dialog");
    $(".le-dialog").setAttribute("aria-modal", "true");
    $("#le-close", overlay).hidden = false;
    inlineSmall.textContent = "LEARNING · ORIGINAL QUIZ";
    inlineTitle.textContent = "学习通原题刷题";
    inlineSubtitle.textContent = "选答案、判对错、收错题";
    if (overlay.parentElement !== document.body) document.body.append(overlay);
    document.body.style.overflow = "";
  }
  function leaveInline() {
    detachInline();
  }
  function mountInline(host, examId, options = {}) {
    if (!host) return;
    activeExams = options.exams || exams;
    selectExam(examId);
    if (embedded()) importEmbeddedAnswers();
    if (overlay.parentElement !== host) host.append(overlay);
    inlineMode = true;
    inlineHost = host;
    overlay.hidden = false;
    overlay.classList.add("le-inline");
    overlay.removeAttribute("hidden");
    overlay.style.setProperty("display", "block", "important");
    document.body.classList.add("le-inline-mode");
    $(".le-dialog").setAttribute("role", "region");
    $(".le-dialog").removeAttribute("aria-modal");
    $("#le-close", overlay).hidden = true;
    inlineSmall.textContent = embedded() ? "嵌入式系统 · 抽卡练习" : "LEARNING · 学习通题库";
    inlineTitle.textContent = state.exam.title;
    inlineSubtitle.textContent = state.exam.course === "comm" ? "选答案、判对错、收错题 · 每题可回看考点" : "选答案、判对错、收错题";
    document.body.style.overflow = "";
    const target = options.questionId && state.exam.questions.find(q => q.id === String(Number(options.questionId)));
    if (target) startRound([target], { direct: true });
    else if (options.wrong) startRound(wrongQuestions(), { all: true });
    else showSetup();
  }
  function openDrawer(examId) {
    detachInline();
    selectExam(examId);
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    showSetup();
    $(".le-dialog").focus({ preventScroll: true });
  }
  function closeDrawer() {
    if (inlineMode) {
      showSetup();
      $(".le-dialog").focus({ preventScroll: true });
      if (embedded()) inlineHost.scrollIntoView({block:"start"});
      return;
    }
    overlay.hidden = true;
    document.body.style.overflow = "";
    launcher.focus({ preventScroll: true });
  }

  function availableTypes() {
    return [...new Set(state.exam.questions.map((question) => question.type))];
  }
  function canDraw(question) {
    return (embedded() && state.includeFamiliar) || !isFamiliar(question);
  }
  function importEmbeddedAnswers(){
    let changed = false;
    for (const q of window.EmbeddedPractice.byRecord.values()) {
      if (!q.saved) continue;
      const record = examRecord(q.ownerId);
      if (record.attempts?.some(a => a.qid === q.id)) continue;
      // Legacy answers have no timestamp. Use a stable baseline across devices.
      const correct = q.saved === q.answer;
      (record.attempts ||= []).push({qid:q.id, correct, at:0, examId:q.ownerId});
      if (!correct) record.wrong[q.id] = true;
      changed = true;
    }
    if (changed) persist();
  }
  function filteredQuestions() {
    return state.exam.questions.filter((question) => state.type === "all" || question.type === state.type);
  }

  function showSetup() {
    if (embedded()) window.EmbeddedPractice.selectDeck(state.exam.id);
    $("#le-card").hidden = true;
    $("#le-done").hidden = true;
    const setup = $("#le-setup");
    setup.hidden = false;
    const examOptions = activeExams.map((exam) => {
      if (embedded()) return `<option value="${esc(exam.id)}"${exam === state.exam ? " selected" : ""}>${esc(exam.title)}（${exam.questions.length} 题）</option>`;
      const label = exam.aggregate
        ? `${exam.courseName} · ${exam.title}`
        : `${exam.courseName} · ${exam.title}（${exam.questions.length} 题）`;
      return `<option value="${esc(exam.id)}"${exam.id === state.exam.id ? " selected" : ""}>${esc(label)}</option>`;
    }).join("");
    const drawable = state.exam.questions.filter(canDraw);
    if (!drawable.some(q => q.type === state.type)) state.type = "all";
    const counts = {};
    for (const question of drawable) counts[question.type] = (counts[question.type] || 0) + 1;
    const chips = [`<button class="le-chip" type="button" data-le-type="all" aria-pressed="${state.type === "all"}">全部 ${drawable.length}</button>`]
      .concat(availableTypes().filter((type) => counts[type]).map((type) =>
        `<button class="le-chip" type="button" data-le-type="${type}" aria-pressed="${state.type === type}">${typeNames[type]} ${counts[type]}</button>`));
    const wrongCount = wrongQuestions().length;
    const familiar = familiarCount();
    const attemptSummary = examAttemptSummary();
    const poolCount = filteredQuestions().filter(canDraw).length;
    const countAll = state.count === "all";
    const countValue = poolCount ? Math.min(poolCount, Math.max(1, countAll ? poolCount : Number(state.count) || 1)) : 1;
    setup.innerHTML = `
      <div class="le-field"><label for="le-exam">题库</label><select class="le-select" id="le-exam">${examOptions}</select></div>
      ${state.exam.mixed ? `<div class="emb-lab-link">
        <a href="ARM-lab.html" target="_blank" rel="noopener">${window.studyIcons.play}ARM 指令实验室 ${window.studyIcons["arrow-up-right"]}</a>
        <a href="embedded-review-a4.pdf" target="_blank" rel="noopener">${window.studyIcons["file-text"]}全课 A4 速查</a>
        <div class="emb-concepts">${[['mvn','MOV 与 MVN'],['address','四种寻址'],['nzcv','NZCV 标志位'],['perms','Linux 权限'],['boot','S5PV210 启动']].map(([key,label])=>
          `<a href="embedded-lessons.html#${key}" target="_blank" rel="noopener">${window.studyIcons.play}${label}</a>`).join('')}</div>
      </div>` : ""}
      ${embedded() && state.exam.past ? '<div class="past-actions"><a href="#embedded-priority">测验与上年期末混刷 →</a></div>' : ""}
      <div class="le-stats" role="status">
        <span title="累计作答 ${attemptSummary.attempts} 次"><b>${attemptSummary.questions}</b><small>已练题</small></span>
        <span title="按累计作答次数计算"><b>${attemptSummary.accuracy === null ? "—" : `${attemptSummary.accuracy}%`}</b><small>正确率</small></span>
        <span><b>${familiar}</b><small>已熟悉</small></span>
        <span><b>${wrongCount}</b><small>错题</small></span>
        <span><b>${state.exam.questions.length}</b><small>${embedded() ? "题目总数" : "选择题总数"}</small></span>
      </div>
      <div class="le-field"><span class="le-label">题型</span><div class="le-chips">${chips.join("")}</div></div>
      <div class="le-setup-grid">
        <div class="le-field"><label for="le-count">本轮题量（当前最多 ${poolCount} 题）</label>
          <input class="le-select le-count-input" id="le-count" type="number" min="1" max="${Math.max(1, poolCount)}" step="1" inputmode="numeric" value="${countValue}"${poolCount ? "" : " disabled"}>
          <div class="le-count-presets" role="group" aria-label="快捷题量">
            ${[10, 20, 30, 50].map((value) => `<button type="button" data-le-count="${value}" aria-pressed="${!countAll && Number(state.count) === value}"${poolCount < value ? " disabled" : ""}>${value} 题</button>`).join("")}
            <button type="button" data-le-count="all" aria-pressed="${countAll}"${poolCount ? "" : " disabled"}>全部 ${poolCount}</button>
          </div>
        </div>
        ${embedded() ? `<div class="le-field">
          <label for="le-order">抽卡顺序</label>
          <select id="le-order" class="le-select">${state.exam.mixed ? '<option value="mixed">交错混刷 · 未练优先</option>' : ''}<option value="random">随机抽卡</option><option value="source">按原题顺序</option></select>
          <label class="le-include"><input id="le-include" type="checkbox"${state.includeFamiliar ? " checked" : ""}> 包含已熟悉的题</label>
        </div>` : '<div class="le-field"><span class="le-label">刷题模式</span><div class="le-fixed-order">只刷选择题 · 按考点重要性从高到低</div></div>'}
      </div>
      <p class="le-source-note"><b>${esc(state.exam.source)}</b><br>${esc(state.exam.meta)}。${esc(state.exam.note)}</p>
      <div class="le-setup-actions">
        <button class="le-start" id="le-start" type="button"${poolCount ? "" : " disabled"}>${poolCount ? embedded() ? "开始抽卡" : "开始刷题" : "全部题目已熟悉"}</button>
        <button class="le-wrong-start" id="le-wrong-start" type="button"${wrongCount ? "" : " disabled"}>错题二次训练 ${wrongCount}</button>
        <button class="le-sync-now" id="le-sync-now" type="button">同步云端记录</button>
      </div>
      <div class="qr-tools">
        <button type="button" id="qr-show">${window.reviewIcons?.["qr-code"] || ""}出示进度码</button>
        <button type="button" id="qr-scan">${window.reviewIcons?.["scan-line"] || ""}扫码合并</button>
      </div>
      <div class="le-backup">
        <span id="le-sync-status" role="status" aria-live="polite"></span>
        <button type="button" id="le-backup-save">导出备份</button>
        <button type="button" id="le-backup-load">导入备份</button>
        ${window.fcrLanMode
          ? (window.lanLocal ? '<a id="lan-pair" target="_blank" href="/pair.png" rel="noopener">设备配对码</a>' : '')
          : `<details class="le-lan-links">
              <summary>局域网同步</summary>
              <a href="http://127.0.0.1:18736/" target="_blank" rel="noreferrer">在电脑上打开</a>
              <a href="http://127.0.0.1:18736/pair.png" target="_blank" rel="noreferrer">电脑端配对码</a>
              <a href="https://github.com/C29999/five-course-review/tree/main/lan" target="_blank" rel="noreferrer">安装与使用说明</a>
            </details>`}
        <input type="file" id="le-backup-file" accept=".json,application/json" hidden>
      </div>`;
    $("#le-title").textContent = embedded() ? state.exam.title+" · "+state.exam.meta : state.exam.title;
    if (embedded()) {
      $("#le-order").value = state.deckOrder || "random";
      $("#le-order").onchange = e => { state.deckOrder = e.target.value; };
      $("#le-include").onchange = e => { state.includeFamiliar = e.target.checked; showSetup(); };
    }
    $("#le-subtitle").textContent = state.exam.mixed ? state.exam.source : state.exam.past ? state.exam.note : state.exam.course === "comm" ? "选答案、判对错、收错题 · 每题可回看考点" : "选答案、判对错、收错题";
    $("#le-exam").onchange = (event) => {
      selectExam(event.target.value);
      if (!embedded() && state.count !== "all") state.count = Math.min(Math.max(1, Number(state.count) || 20), filteredQuestions().filter(canDraw).length || 1);
      showSetup();
    };
    for (const chip of setup.querySelectorAll("[data-le-type]")) {
      chip.onclick = () => {
        state.type = chip.dataset.leType;
        if (!embedded() && state.count !== "all") state.count = Math.min(Math.max(1, Number(state.count) || 20), filteredQuestions().filter(canDraw).length || 1);
        showSetup();
      };
    }
    const countInput = $("#le-count");
    const syncCountPresets = () => {
      for (const button of setup.querySelectorAll("[data-le-count]")) {
        const value = button.dataset.leCount;
        button.setAttribute("aria-pressed", String(value === "all" ? state.count === "all" : state.count !== "all" && Number(state.count) === Number(value)));
      }
    };
    countInput.oninput = (event) => {
      const value = Number(event.target.value);
      if (!Number.isFinite(value) || value < 1) return;
      state.count = Math.min(poolCount || 1, Math.round(value));
      syncCountPresets();
    };
    countInput.onchange = (event) => {
      const value = Math.min(poolCount || 1, Math.max(1, Math.round(Number(event.target.value) || 1)));
      state.count = value;
      event.target.value = String(value);
      syncCountPresets();
    };
    for (const button of setup.querySelectorAll("[data-le-count]")) {
      button.onclick = () => {
        state.count = button.dataset.leCount === "all" ? "all" : Number(button.dataset.leCount);
        countInput.value = String(state.count === "all" ? poolCount || 1 : state.count);
        syncCountPresets();
      };
    }
    $("#le-start").onclick = () => startRound(filteredQuestions(), { round: 1 });
    $("#le-wrong-start").onclick = () => startRound(wrongQuestions(), { all: true, forceImportance: true, round: 1 });
    syncStatus();
    const report = (message) => { $("#le-sync-status").textContent = message; };
    const openQR = mode => {
      if (!window.ReviewQR || !window.jsQR || !window.qrcode || !window.pako || !window.ReviewCloudSync?.previewMerge) {
        report("扫码组件未加载，请刷新页面后重试");
        return;
      }
      window.ReviewQR.open(mode);
    };
    $("#qr-show").onclick = () => openQR("show");
    $("#qr-scan").onclick = () => openQR("scan");
    $("#le-sync-now").onclick = async () => {
      try {
        if (!window.ReviewCloudSync) throw new Error("同步组件未加载，请刷新页面");
        await window.ReviewCloudSync.syncNow();
      } catch (error) {
        report(error.message + "。可先导出本机备份。");
      }
    };
    $("#le-backup-save").onclick = () => {
      try {
        const file = new Blob([window.ReviewCloudSync.exportBackup()], { type: "application/json" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(file);
        link.download = "five-course-" + Date.now() + ".json";
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(link.href), 60000);
      } catch (error) { report(error.message); }
    };
    $("#le-backup-load").onclick = () => $("#le-backup-file").click();
    $("#le-backup-file").onchange = async (event) => {
      const file = event.target.files[0];
      if (!file) return;
      event.target.value = "";
      try {
        if (file.size > 5000000) throw new Error("备份文件过大");
        const text = await file.text();
        if (!confirm("将备份中的答题记录与本机记录合并，并参与云端同步？")) return;
        window.ReviewCloudSync.importBackup(text);
        report("已合并备份，等待同步");
      } catch (error) { report(error.message); }
    };
  }

  // Interleave shuffled sources within each practice tier without changing question identity.
  function mixPractice(questions) {
    const tiers = [{quiz:[], paper:[]}, {quiz:[], paper:[]}];
    for (const q of questions) {
      const tier = tiers[questionHistory(q).total ? 1 : 0];
      (q.group.startsWith("quiz") ? tier.quiz : tier.paper).push(q);
    }
    const result = [];
    for (const {quiz, paper} of tiers) {
      while (quiz.length || paper.length) {
        if (quiz.length) result.push(quiz.pop());
        if (paper.length) result.push(paper.pop());
      }
    }
    return result;
  }

  function startRound(pool, options = {}) {
    let drawable = (pool || []).filter(q => options.direct || canDraw(q));
    if (!drawable.length) {
      showSetup();
      return;
    }
    const amount = options.all || state.count === "all" ? drawable.length : Math.min(Math.max(1, Number(state.count) || 1), drawable.length);
    state.sortMode = embedded() ? state.deckOrder || "random" : "importance";
    if (state.sortMode === "random" || state.sortMode === "mixed") {
      for (let i = drawable.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [drawable[i], drawable[j]] = [drawable[j], drawable[i]];
      }
      if (state.sortMode === "mixed") drawable = mixPractice(drawable);
    }
    state.queue = (embedded() ? drawable : sortByImportance(drawable)).slice(0, amount);
    state.pos = 0;
    state.retry = [];
    state.correct = 0;
    state.wrong = 0;
    state.round = options.round || 1;
    state.submitted = false;
    state.outcome = "";
    state.selected = new Set();
    state.selfCount = 0;
    state.reviewCount = 0;
    $("#le-setup").hidden = true;
    $("#le-done").hidden = true;
    renderQuestion();
  }

  function progress(done, total) {
    return `<div class="le-progress"><span>第 ${Math.min(done + 1, total)} / ${total} 题</span><progress max="${total}" value="${done}"></progress></div>`;
  }

  function renderQuestion() {
    const question = current();
    if (!question) return;
    state.submitted = false;
    state.outcome = "";
    state.wasWrong = false;
    state.selfFinished = false;
    state.selected = new Set();
    const card = $("#le-card");
    card.hidden = false;
    const knowledge = knowledgeOf(question);
    const familiar = isFamiliar(question);
    const history = historyLabel(question);
    const objective = question.type !== "calc" && question.options.length > 0;
    const isMultiple = question.type === "multiple";
    const knowledgeHtml = knowledge
      ? `<button class="le-knowledge" id="le-knowledge" type="button" title="${esc(knowledge.meta || "")}"><span>${esc(knowledge.label)}</span><b>回看考点 →</b></button>`
      : "";
    const options = objective
      ? `<div class="le-options" role="group" aria-label="${isMultiple ? "多选答案" : "选择答案"}">${question.options.map((option, index) => {
        const part = optionParts(option, index);
        return `<button class="le-option" type="button" data-le-option="${part.letter}" aria-pressed="false"><b>${part.letter}</b><span>${esc(part.body)}</span></button>`;
      }).join("")}</div>`
      : "";
    const submitLabel = question.self ? "查看参考解析" : objective ? (isMultiple ? "提交多选答案" : "提交答案") : "显示答案与解析";
    const hint = objective ? (isMultiple ? "可多选，选好后提交" : "请选择一个选项") : question.type === "fill" ? "先写出你的答案" : question.type === "short" ? "先自己组织答案" : "先自己写出完整过程";
    card.innerHTML = `
      ${progress(state.pos, state.queue.length)}
      <div class="le-meta">
        <span class="le-tag">${typeNames[question.type] || "题目"}</span>
        ${embedded() ? `<span>${esc(question.caption)}</span>` : `<span>${question.points} 分</span><span>· 学习通原题</span>`}
        <span class="le-history" id="le-history">${history}</span>
        <button class="le-familiar" id="le-familiar" type="button" aria-pressed="${familiar}">${familiar ? "★ 已熟悉" : "☆ 标记熟悉"}</button>
      </div>
      ${knowledgeHtml}
      ${embedded() && question.unit ? `<button type="button" class="le-knowledge" data-visit="${question.unit}"><span>${esc(question.lesson)}</span><b>回看考点 →</b></button>` : ""}
      <p class="le-prompt">${rich(question.stem)}</p>
      ${question.attachment ? `<small>${esc(question.attachment)}</small>` : ""}
      ${question.draft ? `<textarea class="le-draft" rows="${question.draft.rows}" aria-label="我的答案" placeholder="写下你的答案"></textarea>` : ""}
      ${options}
      <div class="le-actions" id="le-before-submit">
        <button class="le-submit" id="le-submit" type="button"${objective ? " disabled" : ""}>${submitLabel}</button>
        <span class="le-hint" id="le-hint">${hint}</span>
      </div>
      <div id="le-reveal-slot"></div>
      <div id="le-next-slot"></div>`;
    if (embedded()) {
      $("#le-title").textContent = state.exam.title;
      window.EmbeddedPractice.attachLab(card,question);
      $("#le-subtitle").textContent = state.sortMode === "mixed" ? "交错混刷 · 未练优先" : state.sortMode === "source" ? "按原题顺序" : "随机抽卡";
      if (question.figures) {
        for (const [title, steps] of question.figures) {
          const figure = document.createElement("figure");
          figure.className = "past-figure";
          figure.innerHTML = `<figcaption>${esc(title)}</figcaption><div class="past-flow">${steps.map(s=>`<span>${esc(s)}</span>`).join("<strong>→</strong>")}</div>`;
          $(".le-draft").before(figure);
        }
      }
      if (question.image) {
        const link = document.createElement("a");
        link.href = question.image.src;
        link.target = "_blank";
        link.rel = "noopener";
        link.className = "emb-figure";
        const img = question.image.cloneNode(true);
        img.loading = "eager";
        link.append(img);
        $(".le-prompt").after(link);
      }
      if (question.draft) {
        const input = $(".le-draft");
        input.value = question.draft.value;
        input.oninput = () => {
          question.draft.value = input.value;
          question.draft.dispatchEvent(new Event("input"));
        };
      }
      const back = document.createElement("button");
      back.className = "le-finish";
      back.type = "button";
      back.textContent = "重新选题";
      back.onclick = closeDrawer;
      $(".le-progress").append(back);
      card.scrollIntoView({block:"start"});
    } else $("#le-subtitle").textContent = `${state.exam.meta} · 本组按考点重要性排序`;
    $("#le-familiar").onclick = () => toggleFamiliar(question);
    $("#le-submit").onclick = submitAnswer;
    if (knowledge) $("#le-knowledge").onclick = () => openKnowledge(question);
    for (const button of card.querySelectorAll(".le-option")) {
      button.onclick = () => toggleOption(button);
    }
    const firstOption = card.querySelector(".le-option");
    (firstOption || $(".le-draft") || $("#le-submit")).focus({ preventScroll: true });
  }

  function toggleFamiliar(question) {
    const next = !isFamiliar(question);
    setFamiliar(question, next);
    if (next) state.retry = state.retry.filter(item => item !== question);
    else if (state.submitted && state.outcome === "wrong" && !state.retry.includes(question)) state.retry.push(question);
    const button = $("#le-familiar");
    button.setAttribute("aria-pressed", String(next));
    button.textContent = next ? "★ 已熟悉" : "☆ 标记熟悉";
  }

  function toggleOption(button) {
    if (state.submitted) return;
    const question = current();
    const letter = button.dataset.leOption;
    if (question.type === "multiple") {
      if (state.selected.has(letter)) state.selected.delete(letter);
      else state.selected.add(letter);
    } else {
      state.selected = new Set([letter]);
    }
    for (const option of overlay.querySelectorAll(".le-option")) {
      option.setAttribute("aria-pressed", String(state.selected.has(option.dataset.leOption)));
    }
    $("#le-submit").disabled = state.selected.size === 0;
    $("#le-hint").textContent = state.selected.size === 0
      ? (question.type === "multiple" ? "可多选，选好后提交" : "请选择一个选项")
      : question.type === "multiple" ? `已选 ${[...state.selected].sort().join("、")}` : `已选 ${letter}`;
  }

  function openKnowledge(question) {
    closeDrawer();
    const knowledge = knowledgeOf(question);
    if (!knowledge) return;
    setTimeout(() => {
      if (knowledge.kind === "comm" && typeof window.openCommFocus === "function") window.openCommFocus(knowledge.id);
      else if (knowledge.kind === "signal" && typeof window.openSignalsKnowledge === "function") window.openSignalsKnowledge(knowledge.id || knowledge.chapter);
    }, 0);
  }

  function markOptions(question) {
    const correct = correctLetters(question);
    for (const option of overlay.querySelectorAll(".le-option")) {
      const letter = option.dataset.leOption;
      const chosen = state.selected.has(letter);
      option.classList.toggle("is-correct", correct.includes(letter));
      option.classList.toggle("is-wrong", chosen && !correct.includes(letter));
      option.classList.toggle("is-chosen", chosen);
      option.disabled = true;
    }
  }

  function renderReveal(question, outcome) {
    const source = question.analysisSource === "learning" ? "学习通解析" : "自编解析";
    let title;
    let detail;
    let tone;
    if (outcome === "correct") {
      title = "回答正确";
      detail = state.wasWrong ? "已从错题本移出。" : "判断正确，可继续下一题。";
      tone = "good";
    } else if (outcome === "wrong") {
      title = "回答错误";
      detail = "已自动记入错题本，可稍后进行二次训练。";
      tone = "bad";
    } else {
      title = "参考答案";
      detail = "对照过程后，选择“这题会了”或“还需巩固”。";
      tone = "neutral";
    }
    const steps = analysisSteps(question.analysis);
    const stepsHtml = steps.length
      ? `<ol class="le-steps">${steps.map((step) => `<li>${rich(step)}</li>`).join("")}</ol>`
      : `<p>${rich(question.analysis)}</p>`;
    if (embedded()) {
      $("#le-reveal-slot").innerHTML = `
        <div class="le-feedback ${tone}" role="status"><b>${title}</b><span>${detail}</span></div>
        <div class="le-answer" tabindex="-1"><h3>${question.self ? "参考解析 · 自评" : "参考答案"}</h3>
        ${question.self ? "" : `<span class="le-key">${esc(answerDisplay(question))}</span>${correctOptionDetail(question)}`}
        <p>${rich(question.analysis)}</p></div>`;
    } else $("#le-reveal-slot").innerHTML = `
      <div class="le-feedback ${tone}" role="status"><b>${title}</b><span>${detail}</span></div>
      <div class="le-answer" tabindex="-1"><h3>正确答案</h3><span class="le-key">${esc(answerDisplay(question))}</span>${correctOptionDetail(question)}</div>
      ${beginnerGuideHtml(question)}
      <div class="le-analysis"><h3>题目解析 <small>${source}</small></h3>${stepsHtml}</div>`;
    if (state.exam.course === "comm") window.CommFigures?.mount($("#le-reveal-slot"), question.id);
    if (outcome === "self") {
      $("#le-next-slot").innerHTML = `
        <div class="le-actions le-after">
          <button class="le-again" type="button" data-le-self="again">还需巩固，加入错题</button>
          <button class="le-known" type="button" data-le-self="known">这题会了</button>
        </div>`;
      for (const button of overlay.querySelectorAll("[data-le-self]")) {
        button.onclick = () => selfRate(button.dataset.leSelf);
      }
    } else {
      const last = state.pos + 1 >= state.queue.length;
      $("#le-next-slot").innerHTML = `<div class="le-actions le-after"><button class="le-next" id="le-next" type="button">${last ? "查看本轮结果" : "下一题 →"}</button><span class="le-hint">可先点上方“标记熟悉”再继续</span></div>`;
      $("#le-next").onclick = finishQuestion;
    }
    $(".le-answer").focus({ preventScroll: true });
    if (embedded()) $("#le-reveal-slot").scrollIntoView({block:"nearest"});
  }

  function submitAnswer() {
    if (state.submitted) return;
    const question = current();
    if (!question) return;
    if (question.self || question.type === "calc" || !question.options.length) {
      state.submitted = true;
      state.outcome = "self";
      for (const option of overlay.querySelectorAll(".le-option")) option.disabled = true;
      $("#le-before-submit").remove();
      renderReveal(question, "self");
      return;
    }
    if (!state.selected.size) return;
    state.submitted = true;
    state.wasWrong = isWrong(question);
    const chosen = [...state.selected].sort().join("");
    const good = chosen === correctLetters(question);
    state.outcome = good ? "correct" : "wrong";
    if (good) {
      state.correct++;
      setWrong(question, false);
    } else {
      state.wrong++;
      state.retry.push(question);
      setWrong(question, true);
    }
    recordAttempt(question, good);
    question.saveAnswer?.(chosen);
    refreshHistoryBadge(question);
    markOptions(question);
    $("#le-before-submit").remove();
    renderReveal(question, state.outcome);
  }

  function selfRate(kind) {
    if (state.selfFinished) return;
    state.selfFinished = true;
    const question = current();
    state.wasWrong = isWrong(question);
    if (kind === "known") {
      if (!question.self) state.correct++;
      setWrong(question, false);
    } else {
      if (question.self) state.reviewCount++;
      else state.wrong++;
      state.retry.push(question);
      setWrong(question, true);
    }
    if (question.self) state.selfCount++;
    recordAttempt(question, kind === "known");
    finishQuestion();
  }

  function finishQuestion() {
    state.pos++;
    if (state.pos < state.queue.length) renderQuestion();
    else showRoundDone();
  }

  function showRoundDone() {
    $("#le-card").hidden = true;
    $("#le-setup").hidden = true;
    const done = $("#le-done");
    done.hidden = false;
    const retryPool = state.retry.filter((question) => !isFamiliar(question));
    const weak = retryPool.length;
    const overallWrong = wrongQuestions().length;
    const familiar = familiarCount();
    $("#le-subtitle").textContent = `${state.exam.courseName} · 本轮完成`;
    done.innerHTML = `
      ${embedded() ? `<h3>本轮完成 ${state.queue.length} 题</h3>
      <p>${state.correct + state.wrong ? `答对 ${state.correct} 题，答错 ${state.wrong} 题。` : ""}${state.selfCount ? `自评 ${state.selfCount} 题，其中 ${state.reviewCount} 题待巩固。` : ""}</p>` :
      `<div class="le-done-badge">${state.wrong ? "再练一次就会更稳" : "这一轮全部答对"}</div>
      <h3>${state.wrong ? "本轮刷题完成" : "这一轮全部拿下"}</h3>
      <p>本轮作答 ${state.queue.length} 题，答对 ${state.correct} 题${state.wrong ? `，答错或待巩固 ${state.wrong} 题。` : "，没有新增错题。"}</p>`}
      <div class="le-stats">
        <span><b>${overallWrong}</b><small>当前错题</small></span>
        <span><b>${familiar}</b><small>已熟悉</small></span>
        <span><b>${Math.max(0, state.exam.questions.length - familiar)}</b><small>待熟悉</small></span>
      </div>
      <div class="le-actions le-done-actions">
        ${weak ? `<button class="le-retry" id="le-retry" type="button">回炉再练本轮 ${weak} 题</button>` : ""}
        ${overallWrong && (!weak || overallWrong > weak) ? `<button class="le-retry" id="le-wrongbook" type="button">只练错题 ${overallWrong} 题</button>` : ""}
        <button class="le-new" id="le-new" type="button">再抽一组</button>
        <button class="le-finish" id="le-finish" type="button">结束刷题</button>
      </div>`;
    if (weak) $("#le-retry").onclick = () => {
      const retry = state.retry.filter((question) => !isFamiliar(question));
      state.retry = [];
      startRound(retry, { all: true, forceImportance: true, round: state.round + 1 });
    };
    if ($("#le-wrongbook")) $("#le-wrongbook").onclick = () => startRound(wrongQuestions(), { all: true, forceImportance: true, round: 1 });
    $("#le-new").onclick = () => startRound(filteredQuestions(), { round: 1 });
    $("#le-finish").onclick = closeDrawer;
    ($("#le-retry") || $("#le-wrongbook") || $("#le-new")).focus({ preventScroll: true });
    if (embedded()) done.scrollIntoView({block:"nearest"});
  }

  launcher.onclick = openDrawer;
  window.LearningExamDrawer = {
    open: openDrawer,
    mountInline,
    leaveInline,
    recordEmbedded(id, correct) {
      const q = window.EmbeddedPractice.byRecord.get(id);
      if (!q) return;
      setWrong(q,!correct);
      recordAttempt(q,correct);
    },
    close: closeDrawer,
    getProgress: () => JSON.parse(JSON.stringify(savedProgress)),
  };
  window.dispatchEvent(new Event("exam-drawer-ready"));
  $("#le-close", overlay).onclick = closeDrawer;
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeDrawer();
  });
  document.addEventListener("keydown", (event) => {
    if (overlay.hidden || document.querySelector("#qr-dialog[open], .emb-lab-dialog[open]")) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeDrawer();
    }
    if (event.key === "Enter" && !state.submitted && !$("#le-card").hidden && !event.target.closest("textarea,input,button,select,a")) {
      const submit = $("#le-submit");
      if (submit && !submit.disabled) {
        event.preventDefault();
        submitAnswer();
      }
    }
  });
  }
  if (window.ReviewCloudSync?.ready) window.ReviewCloudSync.ready.then(boot);
  else boot();
})();
