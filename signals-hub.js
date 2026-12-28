/* 信号与系统双栏改版：只保留“考点 / 知识点”和“刷题”，并生成学情曲线。 */
(function () {
  "use strict";

  const QUESTION_FOCUS = {
    "6-1": "s-39–40", "6-2": "s-39–40", "6-3": "s-39–40", "6-4": "s-39–40", "6-5": "s-39–40",
    "6-6": "s-39–40", "6-7": "s-40", "6-8": "s-40", "6-9": "s-39–40", "6-10": "s-39–40",
    "6-11": "s-39–40", "6-12": "s-40", "6-13": "s-39–40", "6-14": "s-40", "6-15": "s-39–40",
    "7-1": "s-41–42", "7-2": "s-41–42", "7-3": "s-41–42", "7-4": "s-41–42", "7-5": "s-41–42",
    "7-6": "s-41–42", "7-7": "s-42", "7-8": "s-42", "7-9": "s-41–42", "7-10": "s-41–42",
    "7-11": "s-41–42", "7-12": "s-42", "7-13": "s-41–42", "7-14": "s-41–42", "7-15": "s-42",
  };
  const STARS = {
    "s-22–23": 5, "s-24–27": 5, "s-28": 5, "s-31": 5,
    "s-39–40": 5, "s-40": 5, "s-41–42": 5, "s-42": 5,
    "s-14–15": 4, "s-15–16": 4, "s-17–19": 4, "s-29–30": 4,
    "s-33": 4, "s-34": 4, "s-35": 4, "s-36": 4, "s-37–38": 4,
  };
  const CHAPTER_SHORT_NAMES = new Map([
    [1, "信号导论"], [2, "信号时域"], [3, "系统时域"], [4, "信号频域"],
    [5, "系统频域"], [6, "拉普拉斯"], [7, "Z变换"],
  ]);
  const FAMILIAR_KEY = "signals-question-familiar-v1";
  const ATTEMPT_KEY = "signals-study-attempts-v1";

  function loadJson(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "null");
      return value && typeof value === "object" ? value : fallback;
    } catch (_) {
      return fallback;
    }
  }
  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function init() {
    const root = document.querySelector("#course1");
    if (!root || !root.querySelector("#reading")) return;
    const modes = root.querySelector("#modes");
    const reading = root.querySelector("#reading");
    const practice = root.querySelector("#practice");
    const inlineHost = document.createElement("div");
    inlineHost.id = "sig-learning-inline";
    inlineHost.className = "inline-learning-host";
    practice.append(inlineHost);
    const search = document.querySelector("#search");
    const familiar = loadJson(FAMILIAR_KEY, {});
    const legacyAttempts = Array.isArray(loadJson(ATTEMPT_KEY, [])) ? loadJson(ATTEMPT_KEY, []) : [];

    const signalExams = window.LEARNING_EXAM_BANK?.exams || [];
    const signalQuestionOwners = new Map();
    const isChoiceQuestion = (question) => ["single", "multiple", "judge"].includes(question.type);
    const signalQuestions = signalExams.flatMap((exam) => exam.questions.filter(isChoiceQuestion).map((question) => {
      signalQuestionOwners.set(String(question.id), exam.id);
      return question;
    }));
    const signalExamIds = new Set(signalExams.map((exam) => exam.id));
    const allQuestionFiles = [
      ...Object.keys(QUESTION_FOCUS).map((id) => ({ id, focusId: QUESTION_FOCUS[id] })),
      ...signalQuestions.map((question) => ({ id: String(question.id), focusId: question.signalFocusId })),
    ];
    const questionCount = new Map();
    for (const question of allQuestionFiles) {
      questionCount.set(question.focusId, (questionCount.get(question.focusId) || 0) + 1);
    }

    const focusMap = new Map();
    const chapterNames = new Map();
    for (const chapter of root.querySelectorAll("#reading .chap")) {
      chapterNames.set(Number(chapter.dataset.unit), chapter.querySelector(".unithead h3")?.textContent.trim() || `第 ${chapter.dataset.unit} 章`);
    }
    for (const lesson of root.querySelectorAll("#reading .lesson")) {
      const id = lesson.id;
      if (!id) continue;
      const chapter = Number(lesson.dataset.ch);
      const stars = STARS[id] || 3;
      const title = lesson.querySelector("h4")?.textContent.trim() || id;
      const page = lesson.dataset.page || "";
      const count = questionCount.get(id) || 0;
      focusMap.set(id, {
        id,
        chapter,
        chapterName: chapterNames.get(chapter) || "",
        title,
        page,
        stars,
        questionCount: count,
        score: stars * 100 + Math.min(count, 20),
      });
    }
    window.SIGNAL_FOCUS_MAP = focusMap;
    window.SIGNAL_QUESTION_FOCUS = QUESTION_FOCUS;

    root.classList.add("sig-hub-ready");

    const heroCounts = root.querySelector(".hero .counts");
    if (heroCounts) {
      heroCounts.innerHTML = `26 个考点 <i></i> ${signalQuestions.length} 道学习通选择题 <i></i> ${window.signalLessons.length} 组专项练习`;
    }

    const hero = root.querySelector(".hero");
    const nav = document.createElement("div");
    nav.className = "sig-hub-nav";
    nav.innerHTML = `
      <button type="button" data-sig-tab="knowledge" aria-pressed="true">考点<span> / 知识点</span></button>
      <button type="button" data-sig-tab="practice" aria-pressed="false">刷题</button>
      <button type="button" data-sig-tab="calc" aria-pressed="false">抽卡与公式</button>
      <button type="button" data-sig-tab="analytics" aria-pressed="false"><span>题目</span>曲线分析</button>
      <a class="term-entry" href="signal-term.html" title="45 个考点与 13 道专项练习">期末专题${window.studyIcons?.["arrow-up-right"]||""}</a>`;
    hero.insertAdjacentElement("afterend", nav);
    const calc = window.createSignalCalc(nav);

    function setTab(tab) {
      if (search && search.value) search.value = "";
      root.dataset.sigTab = tab;
      calc.section.hidden = tab !== "calc";
      if (tab !== "calc") calc.pause();
      if (tab === "calc") {
        reading.hidden = practice.hidden = true;
        history.replaceState(history.state, "", "#signal-calc");
      } else if (location.hash === "#signal-calc") {
        history.replaceState(history.state, "", location.pathname + location.search);
      }
      for (const button of nav.querySelectorAll("[data-sig-tab]")) {
        button.setAttribute("aria-pressed", String(button.dataset.sigTab === tab));
      }
      insights.hidden = tab !== "analytics";
      if (tab !== "practice") window.LearningExamDrawer?.leaveInline?.();
      if (tab === "analytics") {
        reading.hidden = true;
        practice.hidden = true;
        renderInsights();
      }
      if (tab === "knowledge") {
        modes.querySelector('[data-mode="learn"]')?.click();
        setTimeout(() => reading.querySelector('[data-chapter="all"]')?.click(), 0);
      } else if (tab === "practice") {
        modes.querySelector('[data-mode="quiz"]')?.click();
        inlineHost.hidden = false;
        inlineHost.removeAttribute("hidden");
        setTimeout(() => window.LearningExamDrawer?.mountInline?.(inlineHost, "signals-all"), 0);
      }
      nav.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    }
    window.setSignalTab = setTab;
    nav.addEventListener("click", (event) => {
      const button = event.target.closest("[data-sig-tab]");
      if (button) setTab(button.dataset.sigTab);
    });

    // Replace the old labels with the familiar-study vocabulary used by the brush mode.
    for (const label of root.querySelectorAll("#reading .lesson label")) {
      for (const node of label.childNodes) {
        if (node.nodeType === Node.TEXT_NODE && node.textContent.includes("已掌握")) node.textContent = node.textContent.replace("已掌握", "已熟悉");
      }
    }

    for (const lesson of reading.querySelectorAll(".lesson")) {
      const focus = focusMap.get(lesson.id);
      if (!focus) continue;
      focus.element = lesson;
      const badge = document.createElement("div");
      badge.className = "sig-focus-badge";
      badge.dataset.stars = String(focus.stars);
      badge.innerHTML = `<span class="sig-focus-stars">${"★".repeat(focus.stars)}</span><b>${focus.stars >= 5 ? "核心考点" : focus.stars === 4 ? "重点考点" : "基础考点"}</b><i>${focus.questionCount ? `${focus.questionCount} 道相关题` : "暂无配套题"}</i>`;
      lesson.insertBefore(badge, lesson.querySelector("h4"));
      lesson.dataset.focusScore = String(focus.score);
    }

    const tests = [...practice.querySelectorAll(".question")];
    const questionById = new Map(tests.map((card) => [card.dataset.id, card]));

    function updateFamiliarSummary() {
      const legacyKnown = tests.filter((card) => !!familiar[card.dataset.id]).length;
      let learningKnown = 0;
      const progress = window.LearningExamDrawer?.getProgress?.() || {};
      for (const question of signalQuestions) {
        const record = progress[signalQuestionOwners.get(String(question.id))] || {};
        if (record.familiar && record.familiar[String(question.id)]) learningKnown++;
      }
      const note = practice.querySelector("#sig-practice-note");
      if (note) note.textContent = `${tests.length} 道信号作业题 + ${signalQuestions.length} 道学习通题，已按考点重要性排序 · 已熟悉 ${legacyKnown + learningKnown} / ${tests.length + signalQuestions.length}`;
    }

    function toggleQuestionFamiliar(questionId, value) {
      if (value) familiar[questionId] = true;
      else delete familiar[questionId];
      saveJson(FAMILIAR_KEY, familiar);
      for (const button of practice.querySelectorAll(`.q-familiar[data-sig-familiar-key="${questionId}"]`)) {
        button.setAttribute("aria-pressed", String(value));
        button.textContent = value ? "★ 已熟悉" : "☆ 标记熟悉";
      }
      updateFamiliarSummary();
      renderInsights();
    }

    // Sort the 30 practice questions by the importance of their associated topic.
    tests.sort((a, b) => {
      const fa = focusMap.get(QUESTION_FOCUS[a.dataset.id]);
      const fb = focusMap.get(QUESTION_FOCUS[b.dataset.id]);
      return (fb?.score || 0) - (fa?.score || 0);
    });
    for (const card of tests) practice.append(card);

    for (const card of tests) {
      const focusId = QUESTION_FOCUS[card.dataset.id];
      const focus = focusMap.get(focusId);
      if (!focus) continue;
      card.dataset.focusId = focusId;
      if (card.querySelector(':scope > .q-focus-row')) continue;
      const row = document.createElement("div");
      row.className = "q-focus-row";
      row.innerHTML = `
        <button class="q-focus-link" type="button" data-signal-jump="${focus.id}" title="第 ${focus.chapter} 章 · ${focus.page}">
          <span>${"★".repeat(focus.stars)} ${focus.title}</span><b>看考点 →</b>
        </button>
        <button class="q-familiar" type="button" data-sig-familiar-key="${card.dataset.id}" aria-pressed="${!!familiar[card.dataset.id]}">${familiar[card.dataset.id] ? "★ 已熟悉" : "☆ 标记熟悉"}</button>`;
      const head = card.querySelector(".lessonhead");
      head.insertAdjacentElement("afterend", row);
      row.querySelector(".q-familiar").onclick = (event) => {
        event.stopPropagation();
        toggleQuestionFamiliar(card.dataset.id, !familiar[card.dataset.id]);
      };
    }

    const practiceHead = document.createElement("div");
    practiceHead.className = "hub-practice-head sig-practice-head";
    practiceHead.innerHTML = `
      <div><h3>刷题</h3><p id="sig-practice-note"></p></div>
      <div class="hub-practice-actions">
        <button class="hub-exam-open" id="sig-exam-open" type="button"><span>学习通题库</span><b>${signalQuestions.length} 题</b></button>
      </div>`;
    practice.insertBefore(practiceHead, practice.firstChild);
    practiceHead.querySelector("#sig-exam-open").onclick = () => {
      if (window.LearningExamDrawer?.open) window.LearningExamDrawer.open("signals-all");
      else document.querySelector("#le-launch")?.click();
    };

    const insights = document.createElement("section");
    insights.className = "sig-insights";
    insights.id = "sig-insights";
    insights.innerHTML = `
      <div class="sig-insights-head">
        <div><h3>题目曲线分析</h3><p>按章掌握度 · 仅统计已练题</p></div>
        <div class="sig-kpis" id="sig-kpis"></div>
      </div>
      <div class="sig-chart" id="sig-chart"><svg></svg></div>
      <div class="sig-weak" id="sig-weak"></div>`;
    insights.hidden = true;
    root.append(insights);

    function latestLearningStatus() {
      const progress = window.LearningExamDrawer?.getProgress?.() || {};
      const attempts = new Map();
      const record = { wrong: {}, familiar: {} };
      for (const exam of signalExams) {
        const current = progress[exam.id] || {};
        Object.assign(record.wrong, current.wrong || {});
        Object.assign(record.familiar, current.familiar || {});
        for (const attempt of current.attempts || []) attempts.set(String(attempt.qid), !!attempt.correct);
      }
      return { record, attempts };
    }

    function analyze() {
      const { record, attempts } = latestLearningStatus();
      const states = [];
      for (const card of tests) {
        const id = card.dataset.id;
        let value = null;
        if (card.dataset.done === "yes") value = true;
        else if (card.dataset.done === "no") value = false;
        else if (familiar[id]) value = true;
        states.push({ id, focusId: QUESTION_FOCUS[id], value, familiar: !!familiar[id] });
      }
      for (const question of signalQuestions) {
        const id = String(question.id);
        let value = null;
        if (attempts.has(id)) value = attempts.get(id);
        else if (record.wrong?.[id]) value = false;
        else if (record.familiar?.[id]) value = true;
        states.push({ id, focusId: question.signalFocusId, value, familiar: !!record.familiar?.[id] });
      }
      return states;
    }

    let lastWidth = 0;
    function renderInsights() {
      if (!practice || !insights) return;
      const states = analyze();
      const tested = states.filter((state) => state.value !== null);
      const correct = tested.filter((state) => state.value).length;
      const wrong = tested.filter((state) => !state.value).length;
      const familiarCount = states.filter((state) => state.familiar).length;
      const kpis = insights.querySelector("#sig-kpis");
      kpis.innerHTML = `
        <span><b>${tested.length}</b><small>已练题</small></span>
        <span><b>${tested.length ? Math.round(correct / tested.length * 100) + "%" : "—"}</b><small>正确率</small></span>
        <span><b>${wrong}</b><small>当前错题</small></span>
        <span><b>${familiarCount}</b><small>已熟悉题</small></span>`;

      const chapterStats = new Map();
      const focusStats = new Map();
      for (const state of states) {
        const focus = focusMap.get(state.focusId);
        if (!focus || state.value === null) continue;
        for (const map of [chapterStats, focusStats]) {
          const key = map === chapterStats ? focus.chapter : focus.id;
          if (!map.has(key)) map.set(key, { correct: 0, total: 0 });
          const item = map.get(key);
          item.total++;
          if (state.value) item.correct++;
        }
      }

      const host = insights.querySelector("#sig-chart");
      const width = Math.max(320, Math.round(host.clientWidth || 720));
      const compact = width < 560;
      const height = compact ? 242 : 254;
      const margin = { top: 19, right: 18, bottom: compact ? 56 : 42, left: 42 };
      const plotW = width - margin.left - margin.right;
      const plotH = height - margin.top - margin.bottom;
      const chapters = [...chapterNames.entries()].sort((a, b) => a[0] - b[0]);
      const points = chapters.map(([chapter, name], index) => {
        const stat = chapterStats.get(chapter);
        const mastery = stat && stat.total ? stat.correct / stat.total : null;
        return {
          chapter,
          name,
          mastery,
          x: margin.left + (chapters.length === 1 ? 0 : index * plotW / (chapters.length - 1)),
          y: mastery === null ? null : margin.top + (1 - mastery) * plotH,
        };
      });

      let svg = `<defs><linearGradient id="sigCurveFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0a7b66" stop-opacity=".26"/><stop offset="1" stop-color="#0a7b66" stop-opacity=".02"/></linearGradient></defs>`;
      for (const tick of [0, 0.5, 1]) {
        const y = margin.top + (1 - tick) * plotH;
        svg += `<line x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}" stroke="#d8e5e1" stroke-dasharray="${tick === 0 ? "0" : "4 5"}"/><text x="${margin.left - 8}" y="${y + 4}" text-anchor="end" class="sig-axis-label">${Math.round(tick * 100)}%</text>`;
      }
      for (let i = 0; i < points.length; i++) {
        const point = points[i];
        const shortName = CHAPTER_SHORT_NAMES.get(point.chapter) || point.name.slice(0, 4);
        if (compact) {
          svg += `<text x="${point.x}" y="${height - 36}" text-anchor="middle" class="sig-axis-label sig-axis-x">${point.chapter}</text><text x="${point.x}" y="${height - 18}" text-anchor="middle" class="sig-axis-label sig-axis-name">${shortName}</text>`;
        } else {
          svg += `<text x="${point.x}" y="${height - 15}" text-anchor="middle" class="sig-axis-label sig-axis-x">${point.chapter} ${shortName}</text>`;
        }
      }
      const plotted = points.filter((point) => point.mastery !== null);
      const smoothPath = (list) => {
        if (!list.length) return "";
        let path = `M${list[0].x.toFixed(1)} ${list[0].y.toFixed(1)}`;
        for (let i = 0; i < list.length - 1; i++) {
          const from = list[i];
          const to = list[i + 1];
          const dx = (to.x - from.x) * 0.42;
          path += ` C${(from.x + dx).toFixed(1)} ${from.y.toFixed(1)}, ${(to.x - dx).toFixed(1)} ${to.y.toFixed(1)}, ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
        }
        return path;
      };
      if (plotted.length) {
        const d = smoothPath(plotted);
        if (plotted.length > 1) {
          const first = plotted[0];
          const last = plotted[plotted.length - 1];
          svg += `<path d="${d} L${last.x.toFixed(1)} ${margin.top + plotH} L${first.x.toFixed(1)} ${margin.top + plotH} Z" fill="url(#sigCurveFill)"/>`;
        }
        svg += `<path d="${d}" fill="none" stroke="#0a7b66" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
      }
      for (const point of points) {
        const firstFocus = [...focusMap.values()]
          .filter((focus) => focus.chapter === point.chapter)
          .sort((a, b) => b.score - a.score)[0];
        const label = point.mastery === null ? "未练" : `${Math.round(point.mastery * 100)}%`;
        const color = point.mastery === null ? "#fff" : point.mastery >= 0.8 ? "#0a7b66" : point.mastery >= 0.5 ? "#d58a20" : "#b94e38";
        const stroke = point.mastery === null ? "#aabdc0" : "#fff";
        svg += `<g class="sig-chart-point" data-topic-jump="${firstFocus?.id || ""}" tabindex="0" role="button" aria-label="第 ${point.chapter} 章 ${point.name}，掌握度 ${label}">`;
        svg += `<circle cx="${point.x}" cy="${point.y ?? margin.top + plotH}" r="13" fill="transparent"/>`;
        svg += `<circle cx="${point.x}" cy="${point.y ?? margin.top + plotH}" r="${point.mastery === null ? 4 : 5.5}" fill="${color}" stroke="${stroke}" stroke-width="2"/>`;
        if (width >= 560) svg += `<text x="${point.x}" y="${(point.y ?? margin.top + plotH) - 11}" text-anchor="middle" class="sig-point-label">${label}</text>`;
        svg += `<title>第 ${point.chapter} 章 ${point.name}：${label}</title></g>`;
      }
      if (!tested.length) svg += `<text x="${width / 2}" y="${margin.top + plotH / 2 - 4}" text-anchor="middle" class="sig-empty-label">完成任意一题后生成掌握曲线</text>`;
      host.innerHTML = `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="信号与系统各章掌握度曲线">${svg}</svg>`;

      const weak = insights.querySelector("#sig-weak");
      const ranked = [...focusMap.values()].map((focus) => {
        const stat = focusStats.get(focus.id);
        return { ...focus, mastery: stat && stat.total ? stat.correct / stat.total : null };
      }).sort((a, b) => {
        const aKnown = a.mastery === null ? 2 : a.mastery < 1 ? 0 : 1;
        const bKnown = b.mastery === null ? 2 : b.mastery < 1 ? 0 : 1;
        if (aKnown !== bKnown) return aKnown - bKnown;
        if (aKnown === 0 && a.mastery !== b.mastery) return a.mastery - b.mastery;
        return b.score - a.score;
      }).slice(0, 5);
      weak.innerHTML = `<h4>优先复习</h4><div class="sig-weak-list">${ranked.map((focus) => {
        const tag = focus.mastery === null ? "未练" : `${Math.round(focus.mastery * 100)}%`;
        const tone = focus.mastery === null ? "new" : focus.mastery < 0.5 ? "low" : focus.mastery < 1 ? "mid" : "done";
        return `<button type="button" class="sig-weak-item" data-topic-jump="${focus.id}"><span class="sig-weak-title"><b>${"★".repeat(focus.stars)}</b> ${focus.title}</span><small>第 ${focus.chapter} 章 · <em class="${tone}">${tag}</em></small></button>`;
      }).join("")}</div>`;
      lastWidth = width;
    }

    insights.addEventListener("click", (event) => {
      const target = event.target.closest("[data-topic-jump]");
      if (target && target.dataset.topicJump && typeof window.openSignalsKnowledge === "function") {
        window.openSignalsKnowledge(target.dataset.topicJump);
      }
    });
    insights.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const target = event.target.closest("[data-topic-jump]");
      if (target && target.dataset.topicJump && typeof window.openSignalsKnowledge === "function") {
        event.preventDefault();
        window.openSignalsKnowledge(target.dataset.topicJump);
      }
    });

    practice.addEventListener("click", (event) => {
      const option = event.target.closest("button.option[data-opt]");
      if (!option) return;
      const card = option.closest(".question");
      if (!card) return;
      const ok = card.dataset.done === "yes";
      legacyAttempts.push({ qid: card.dataset.id, correct: ok, at: Date.now() });
      if (legacyAttempts.length > 400) legacyAttempts.splice(0, legacyAttempts.length - 400);
      saveJson(ATTEMPT_KEY, legacyAttempts);
      updateFamiliarSummary();
      renderInsights();
    });

    practice.addEventListener("click", (event) => {
      const jump = event.target.closest("[data-signal-jump]");
      if (!jump) return;
      event.preventDefault();
      event.stopPropagation();
      if (typeof window.openSignalsKnowledge === "function") window.openSignalsKnowledge(jump.dataset.signalJump);
    });

    window.addEventListener("study-progress-change", (event) => {
      if (!signalExamIds.has(event.detail?.examId)) return;
      updateFamiliarSummary();
      renderInsights();
    });

    const observer = new ResizeObserver(() => {
      if (Math.abs((insights.querySelector("#sig-chart").clientWidth || 0) - lastWidth) > 8) renderInsights();
    });
    observer.observe(insights.querySelector("#sig-chart"));

    const navSignal = document.querySelector('nav [data-n="1"]');
    for (const opener of document.querySelectorAll('nav [data-n="1"], [data-open="1"]')) {
      opener.addEventListener("click", () => setTimeout(() => {
        if (navSignal?.getAttribute("aria-pressed") === "true") setTab("knowledge");
      }, 0));
    }
    if (navSignal?.getAttribute("aria-pressed") === "true") setTimeout(() => {
      if (navSignal.getAttribute("aria-pressed") === "true") setTab(location.hash === "#signal-calc" ? "calc" : "knowledge");
    }, 30);

    updateFamiliarSummary();
    renderInsights();
  }

  if (window.ReviewCloudSync?.ready) window.ReviewCloudSync.ready.then(init);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
