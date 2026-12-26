/* 通信原理三栏改版：考点 / 知识点、刷题、题目曲线分析。 */
(function () {
  "use strict";

  const FOCUS_BY_RECORD = {
    "orig2-1": 37, "orig2-2": 37, "orig2-3": 34, "orig2-4": 35, "orig2-5": 33,
    "orig2-6": 35, "orig2-7": 35, "orig2-8": 10, "orig2-9": 34, "orig2-10": 36,
    "orig2-11": 37, "orig2-12": 37, "orig2-13": 38, "orig2-14": 38, "orig2-15": 39,
    "orig2-16": 39, "orig2-17": 33, "orig2-18": 39, "orig2-19": 39, "orig2-20": 39,
    "orig2-21": 41, "orig2-22": 35, "orig2-23": 34, "orig2-24": 36, "orig2-25": 37,
    "orig2-26": 39, "orig2-27": 34, "orig2-28": 36, "orig2-29": 38, "orig2-30": 33,
    "comm2-1": 13, "comm2-2": 13, "comm2-3": 13,
    "comm3-1": 16, "comm3-2": 18, "comm3-3": 18,
    "comm4-1": 21, "comm4-2": 22, "comm4-3": 24,
    "comm5-1": 27, "comm5-2": 29, "comm5-3": 31,
    "comm6-1": 37, "comm6-2": 38, "comm6-3": 39,
    "comm7-1": 42, "comm7-2": 42, "comm7-3": 42,
    "comm8-1": 45, "comm8-2": 46, "comm8-3": 46,
    "comm9-1": 48, "comm9-2": 49, "comm9-3": 49,
    "s2-1": 26, "s2-2": 27, "s2-3": 10, "s2-4": 33, "s2-5": 20,
    "s2-6": 34, "s2-7": 34, "s2-8": 35, "s2-9": 37, "s2-10": 37,
    "s2-11": 38, "s2-12": 38, "s2-13": 39, "s2-14": 39, "s2-15": 39,
    "s2-16": 11, "s2-17": 6, "s2-18": 8, "s2-19": 10, "s2-20": 13,
    "s2-21": 18, "s2-22": 7, "s2-23": 16, "s2-24": 21, "s2-25": 24,
    "s2-26": 27, "s2-27": 29, "s2-28": 42, "s2-29": 46, "s2-30": 48,
  };
  const FAMILIAR_KEY = "comm-question-familiar-v1";
  const BASE_ATTEMPTS_KEY = "comm-base-attempts-v1";

  function loadFamiliar() {
    try {
      const value = JSON.parse(localStorage.getItem(FAMILIAR_KEY) || "{}");
      return value && typeof value === "object" ? value : {};
    } catch (_) {
      return {};
    }
  }
  function saveFamiliar(value) {
    try {
      localStorage.setItem(FAMILIAR_KEY, JSON.stringify(value));
    } catch (_) {}
  }
  function loadBaseAttempts() {
    try {
      const value = JSON.parse(localStorage.getItem(BASE_ATTEMPTS_KEY) || "{}");
      return value && typeof value === "object" ? value : {};
    } catch (_) {
      return {};
    }
  }
  function saveBaseAttempts(value) {
    try {
      localStorage.setItem(BASE_ATTEMPTS_KEY, JSON.stringify(value));
    } catch (_) {}
  }
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

  function init() {
    const root = document.querySelector("#course2");
    if (!root || !root.querySelector(".comm-focus")) return;
    let familiar = loadFamiliar();
    let baseAttempts = loadBaseAttempts();
    const focusMap = new Map();
    const isChoiceQuestion = (question) => ["single", "multiple", "judge"].includes(question.type);
    const testCount = (window.LEARNING_COMM_QUIZ_1?.questions || []).filter(isChoiceQuestion).length;
    const homeworkCount = (window.LEARNING_COMM_HOMEWORK_BANK?.exams || [])
      .reduce((sum, exam) => sum + exam.questions.filter(isChoiceQuestion).length, 0);
    const learningCount = testCount + homeworkCount;

    for (const item of root.querySelectorAll(".focus-item")) {
      const id = Number(item.dataset.focus);
      const stars = (item.querySelector(".stars")?.textContent.match(/★/g) || []).length || 0;
      const title = item.querySelector(".focus-name strong")?.textContent.trim() || "对应考点";
      const meta = item.querySelector(".focus-name small")?.textContent.trim() || "";
      const level = item.querySelector(".focus-level b")?.textContent.trim() || "";
      const tags = (item.dataset.tags || "").split(/\s+/);
      const red = tags.includes("red");
      const score = stars * 100 + (level === "重点" ? 20 : level === "难点" ? 15 : 0) + (red ? 2 : 0);
      focusMap.set(id, { id, stars, title, meta, level, red, hard: tags.includes("hard"), score });
    }
    window.COMM_FOCUS_MAP = focusMap;

    const subnav = root.querySelector(".subnav");
    if (subnav) {
      subnav.innerHTML = '<button class="part" data-part="focus" aria-pressed="true" type="button">考点<span> / 知识点</span></button><button class="part" data-part="bank" aria-pressed="false" type="button">刷题</button><button class="part" data-part="calc" aria-pressed="false" type="button">计算与画图</button><button class="part" data-part="analytics" aria-pressed="false" type="button"><span>题目</span>曲线分析</button>';
    }
    const counts = root.querySelector(".hero .counts");
    if (counts) counts.innerHTML = `39 个考点 <i></i> ${learningCount} 道选择题 <i></i> ${window.CommPractice?.items.length || 48} 道专项练习`;

    const heading = root.querySelector(".focus-heading h3");
    if (heading) heading.textContent = "考点 / 知识点";
    const intro = root.querySelector(".focus-tools > p");
    if (intro) intro.textContent = "按《通信原理-课程重难点》的重要性排列，星越多越要先掌握。点开即可看大白话、例题和闭卷练习；题目里的考点标签都能跳回这里。";
    for (const label of root.querySelectorAll(".focus-item label")) {
      for (const node of label.childNodes) {
        if (node.nodeType === Node.TEXT_NODE && node.textContent.includes("已掌握")) node.textContent = node.textContent.replace("已掌握", "已熟悉");
      }
    }
    const masterCount = root.querySelector("#mastered-count");
    if (masterCount) masterCount.textContent = masterCount.textContent.replace("已掌握", "已熟悉");

    root.classList.add("comm-hub-ready");
    for (const pane of root.querySelectorAll('[data-pane="chapters"],[data-pane="study"],[data-pane="speed"],[data-pane="map"],[data-pane="deep"],[data-pane="ref"]')) {
      pane.hidden = true;
      pane.setAttribute("aria-hidden", "true");
    }

    const practice = root.querySelector('[data-pane="practice"]');
    const examlist = practice?.querySelector(".examlist");
    const mini = practice?.querySelector(".mini-list");
    if (practice && examlist) {
      if (mini) {
        for (const card of [...mini.querySelectorAll(".examcard[data-record]")]) examlist.append(card);
      }
      for (const card of examlist.querySelectorAll(".book-retry[data-record]")) {
        card.classList.remove("book-retry", "chapter-check");
      }
      for (const dead of practice.querySelectorAll("[data-visit]")) dead.remove();

      const calcCard = [...examlist.children].find((card) => card.classList.contains("examcard") && !card.dataset.record);
      if (calcCard) {
        calcCard.dataset.focusId = "38";
        calcCard.dataset.questionKey = "calc2-31";
      }
      const cards = [...examlist.querySelectorAll(":scope > .examcard")];
      const cardKey = (card) => card.dataset.record || card.dataset.questionKey || "";
      for (const card of cards) {
        const focusId = FOCUS_BY_RECORD[cardKey(card)] || Number(card.dataset.focusId);
        if (focusId) card.dataset.focusId = String(focusId);
      }
      const scored = (card) => focusMap.get(Number(card.dataset.focusId))?.score || 0;
      const ordered = cards.slice().sort((a, b) => scored(b) - scored(a));
      for (const card of ordered) examlist.append(card);
      for (const card of cards) {
        const key = cardKey(card);
        if (!key || baseAttempts[key] || !card.dataset.correct) continue;
        let saved = card.dataset.saved || "";
        if (!saved && card.dataset.record) {
          try {
            saved = localStorage.getItem(`fourcourses-2026-five-${card.dataset.record}`) || "";
          } catch (_) {}
        }
        if (!/^[A-E]{1,5}$/.test(saved)) continue;
        baseAttempts[key] = { total: 1, correct: saved === card.dataset.correct ? 1 : 0 };
      }
      saveBaseAttempts(baseAttempts);
      const historyText = (key) => {
        const stats = baseAttempts[key];
        if (!stats || !stats.total) return "刷过 0 次 · 正确率 —";
        return `刷过 ${stats.total} 次 · 正确率 ${Math.round(stats.correct / stats.total * 100)}%`;
      };
      const updateHistory = (key) => {
        for (const badge of examlist.querySelectorAll(`.q-history[data-history-key="${key}"]`)) badge.textContent = historyText(key);
      };

      const head = document.createElement("div");
      head.className = "hub-practice-head";
      head.innerHTML = `
        <div><h3>刷题</h3><p id="hub-practice-note"></p></div>
        <div class="hub-practice-actions">
          <button class="hub-exam-open" id="hub-exam-open" type="button"><span>学习通题库</span><b>${learningCount} 题</b></button>
        </div>`;
      practice.insertBefore(head, practice.firstChild);
      const note = head.querySelector("#hub-practice-note");
      const updateSummary = () => {
        const knownKeys = new Set(cards.map(cardKey));
        const done = Object.keys(familiar).filter((key) => familiar[key] && knownKeys.has(key)).length;
        const autoCount = cards.filter((card) => card.dataset.record).length;
        note.textContent = `共 ${cards.length} 道题（${autoCount} 道可自动判题 + ${cards.length - autoCount} 道计算题），已按考点重要性从高到低排序 · 已熟悉 ${done} / ${cards.length}`;
      };
      updateSummary();

      head.querySelector("#hub-exam-open").onclick = () => {
        if (window.LearningExamDrawer?.open) window.LearningExamDrawer.open("comm-all");
        else document.querySelector("#le-launch")?.click();
      };

      const tools = practice.querySelector(".examtools");
      if (tools) {
        tools.querySelector('[data-part="test"]')?.remove();
        const all = tools.querySelector('[data-part="bank"]');
        if (all) all.textContent = "全部 " + cards.filter((card) => card.dataset.record).length;
      }
      const banktext = practice.querySelector(".banktext");
      if (banktext) banktext.textContent = "每题都已绑定到对应考点，可点击题目前方的考点标签回看详解；答错自动进入错题本，可随时重新作答。";

      const toggleFamiliar = (record, value) => {
        if (value) familiar[record] = true;
        else delete familiar[record];
        saveFamiliar(familiar);
        for (const button of examlist.querySelectorAll(`.q-familiar[data-familiar-key="${record}"]`)) {
          button.setAttribute("aria-pressed", String(value));
          button.textContent = value ? "★ 已熟悉" : "☆ 标记熟悉";
        }
        updateSummary();
        renderCommInsights();
      };

      for (const card of cards) {
        if (card.querySelector(":scope > .q-focus-row")) continue;
        const focusId = Number(card.dataset.focusId);
        const focus = focusMap.get(focusId);
        if (!focus) continue;
        const key = cardKey(card);
        const row = document.createElement("div");
        row.className = "q-focus-row";
        row.innerHTML = `
          <button class="q-focus-link" type="button" data-focus-jump="${focusId}" title="${focus.meta}">
            <span>${"★".repeat(focus.stars)} ${focus.title}</span><b>看考点 →</b>
          </button>
          <button class="q-familiar" type="button" data-familiar-key="${key}" aria-pressed="${!!familiar[key]}">${familiar[key] ? "★ 已熟悉" : "☆ 标记熟悉"}</button>
          <span class="q-history" data-history-key="${key}">${historyText(key)}</span>`;
        const anchor = card.querySelector(":scope > h4, :scope > .onecheck");
        if (anchor) card.insertBefore(row, anchor);
        else card.prepend(row);
        row.querySelector(".q-familiar").onclick = (event) => {
          event.stopPropagation();
          toggleFamiliar(key, !familiar[key]);
        };
      }

      const commChapterNames = new Map([
        [1, "通信基础知识"], [2, "随机过程与噪声"], [3, "信道与信道容量"],
        [4, "模拟信号的调制与解调"], [5, "模拟信号的数字化"], [6, "数字信号的基带传输"],
        [7, "数字信号的频带传输"], [8, "现代数字调制与解调"], [9, "差错控制编码"],
      ]);
      const commChapterShortNames = new Map([
        [1, "通信基础"], [2, "随机噪声"], [3, "信道容量"], [4, "模拟调制"], [5, "信号数字化"],
        [6, "基带传输"], [7, "频带传输"], [8, "现代调制"], [9, "差错编码"],
      ]);
      const analysisPane = document.createElement("div");
      analysisPane.dataset.pane = "analytics";
      analysisPane.id = "comm-analysis-pane";
      analysisPane.hidden = true;
      const sourceLabel = window.fcrLanMode ? "局域网" : location.protocol === "file:" ? "本地文件" :
        window.ReviewCloudSync?.getStatus().paired ? "已配对网页" : "未配对网页";
      analysisPane.innerHTML = `
        <section class="sig-insights comm-insights" id="comm-insights">
          <div class="sig-insights-head">
            <div><h3>题目曲线分析</h3><p>${sourceLabel} · 已练基础题与学习通题合并统计</p></div>
            <div class="sig-kpis" id="comm-kpis"></div>
          </div>
          <div class="sig-chart" id="comm-chart"><svg></svg></div>
          <div class="sig-weak" id="comm-weak"></div>
        </section>`;
      practice.insertAdjacentElement("afterend", analysisPane);

      const focusChapter = (focus) => {
        const match = String(focus?.meta || "").trim().match(/^(\d+)/);
        return match ? Number(match[1]) : 0;
      };

      function renderCommInsights() {
        const progress = window.LearningExamDrawer?.getProgress?.() || {};
        const learningSources = [
          window.LEARNING_COMM_QUIZ_1,
          ...(window.LEARNING_COMM_HOMEWORK_BANK?.exams || []),
        ].filter(Boolean);
        const attemptCache = new Map();
        function latestAttempt(examId, questionId) {
          if (!attemptCache.has(examId)) {
            const map = new Map();
            const record = progress[examId] || {};
            for (const attempt of record.attempts || []) map.set(String(attempt.qid), !!attempt.correct);
            attemptCache.set(examId, map);
          }
          return attemptCache.get(examId).get(String(questionId));
        }

        const states = [];
        for (const card of cards) {
          const key = cardKey(card);
          const focusId = Number(card.dataset.focusId);
          let value = null;
          if (card.dataset.record) {
            const saved = card.dataset.saved || "";
            if (saved && card.dataset.correct) value = saved === card.dataset.correct;
            else if (familiar[key]) value = true;
          } else if (familiar[key]) {
            value = true;
          }
          states.push({ focusId, value, familiar: !!familiar[key] });
        }
        for (const exam of learningSources) {
          const record = progress[exam.id] || {};
          for (const question of exam.questions) {
            const id = String(question.id);
            let value = null;
            const latest = latestAttempt(exam.id, id);
            if (latest !== undefined) value = latest;
            else if (record.wrong?.[id]) value = false;
            else if (record.familiar?.[id]) value = true;
            states.push({ focusId: Number(question.focusId), value, familiar: !!record.familiar?.[id] });
          }
        }

        const tested = states.filter((state) => state.value !== null);
        const correct = tested.filter((state) => state.value).length;
        const wrong = tested.filter((state) => !state.value).length;
        const familiarCount = states.filter((state) => state.familiar).length;
        analysisPane.querySelector("#comm-kpis").innerHTML = `
          <span><b>${tested.length}</b><small>已练题</small></span>
          <span><b>${tested.length ? Math.round(correct / tested.length * 100) + "%" : "—"}</b><small>正确率</small></span>
          <span><b>${wrong}</b><small>当前错题</small></span>
          <span><b>${familiarCount}</b><small>已熟悉题</small></span>`;

        const chapterStats = new Map();
        const focusStats = new Map();
        for (const state of states) {
          if (state.value === null) continue;
          const focus = focusMap.get(state.focusId);
          if (!focus) continue;
          for (const [map, key] of [[chapterStats, focusChapter(focus)], [focusStats, focus.id]]) {
            if (!map.has(key)) map.set(key, { correct: 0, total: 0 });
            const item = map.get(key);
            item.total++;
            if (state.value) item.correct++;
          }
        }

        const host = analysisPane.querySelector("#comm-chart");
        const width = Math.max(320, Math.round(host.clientWidth || 720));
        const compact = width < 560;
        const height = compact ? 242 : 254;
        const margin = { top: 19, right: 18, bottom: compact ? 56 : 42, left: 42 };
        const plotW = width - margin.left - margin.right;
        const plotH = height - margin.top - margin.bottom;
        const chapters = [...commChapterNames.entries()];
        const points = chapters.map(([chapter, name], index) => {
          const stat = chapterStats.get(chapter);
          const mastery = stat && stat.total ? stat.correct / stat.total : null;
          return {
            chapter,
            name,
            mastery,
            x: margin.left + index * plotW / (chapters.length - 1),
            y: mastery === null ? null : margin.top + (1 - mastery) * plotH,
          };
        });

        let svg = `<defs><linearGradient id="commCurveFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#65469a" stop-opacity=".24"/><stop offset="1" stop-color="#65469a" stop-opacity=".02"/></linearGradient></defs>`;
        for (const tick of [0, 0.5, 1]) {
          const y = margin.top + (1 - tick) * plotH;
          svg += `<line x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}" stroke="#ded8eb" stroke-dasharray="${tick === 0 ? "0" : "4 5"}"/><text x="${margin.left - 8}" y="${y + 4}" text-anchor="end" class="sig-axis-label">${Math.round(tick * 100)}%</text>`;
        }
        points.forEach((point, index) => {
          const shortName = commChapterShortNames.get(point.chapter) || point.name.slice(0, 4);
          if (compact) {
            svg += `<text x="${point.x}" y="${height - 36}" text-anchor="middle" class="sig-axis-label sig-axis-x">${point.chapter}</text><text x="${point.x}" y="${height - 18}" text-anchor="middle" class="sig-axis-label sig-axis-name">${shortName}</text>`;
          } else {
            svg += `<text x="${point.x}" y="${height - 15}" text-anchor="middle" class="sig-axis-label sig-axis-x">${point.chapter} ${shortName}</text>`;
          }
        });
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
            svg += `<path d="${d} L${last.x.toFixed(1)} ${margin.top + plotH} L${first.x.toFixed(1)} ${margin.top + plotH} Z" fill="url(#commCurveFill)"/>`;
          }
          svg += `<path d="${d}" fill="none" stroke="#65469a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
        }
        for (const point of points) {
          const firstFocus = [...focusMap.values()]
            .filter((focus) => focusChapter(focus) === point.chapter)
            .sort((a, b) => b.score - a.score)[0];
          const label = point.mastery === null ? "未练" : `${Math.round(point.mastery * 100)}%`;
          const color = point.mastery === null ? "#fff" : point.mastery >= 0.8 ? "#0a7b66" : point.mastery >= 0.5 ? "#d58a20" : "#b94e38";
          const stroke = point.mastery === null ? "#aabdc0" : "#fff";
          svg += `<g class="sig-chart-point" data-comm-chapter-jump="${firstFocus?.id || ""}" tabindex="0" role="button" aria-label="第 ${point.chapter} 章 ${point.name}，掌握度 ${label}">`;
          svg += `<circle cx="${point.x}" cy="${point.y ?? margin.top + plotH}" r="13" fill="transparent"/>`;
          svg += `<circle cx="${point.x}" cy="${point.y ?? margin.top + plotH}" r="${point.mastery === null ? 4 : 5.5}" fill="${color}" stroke="${stroke}" stroke-width="2"/>`;
          if (width >= 560) svg += `<text x="${point.x}" y="${(point.y ?? margin.top + plotH) - 11}" text-anchor="middle" class="sig-point-label">${label}</text>`;
          svg += `<title>第 ${point.chapter} 章 ${point.name}：${label}</title></g>`;
        }
        if (!tested.length) svg += `<text x="${width / 2}" y="${margin.top + plotH / 2 - 4}" text-anchor="middle" class="sig-empty-label">完成任意一题后生成掌握曲线</text>`;
        host.innerHTML = `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="通信原理各章掌握度曲线">${svg}</svg>`;

        const ranked = [...focusMap.values()].map((focus) => {
          const stat = focusStats.get(focus.id);
          return { ...focus, chapter: focusChapter(focus), mastery: stat && stat.total ? stat.correct / stat.total : null };
        }).sort((a, b) => {
          const aKnown = a.mastery === null ? 2 : a.mastery < 1 ? 0 : 1;
          const bKnown = b.mastery === null ? 2 : b.mastery < 1 ? 0 : 1;
          if (aKnown !== bKnown) return aKnown - bKnown;
          if (aKnown === 0 && a.mastery !== b.mastery) return a.mastery - b.mastery;
          return b.score - a.score;
        }).slice(0, 5);
        analysisPane.querySelector("#comm-weak").innerHTML = `<h4>优先复习</h4><div class="sig-weak-list">${ranked.map((focus) => {
          const tag = focus.mastery === null ? "未练" : `${Math.round(focus.mastery * 100)}%`;
          const tone = focus.mastery === null ? "new" : focus.mastery < 0.5 ? "low" : focus.mastery < 1 ? "mid" : "done";
          return `<button type="button" class="sig-weak-item" data-comm-weak-jump="${focus.id}"><span class="sig-weak-title"><b>${"★".repeat(focus.stars)}</b> ${focus.title}</span><small>第 ${focus.chapter} 章 · <em class="${tone}">${tag}</em></small></button>`;
        }).join("")}</div>`;
      }

      analysisPane.addEventListener("click", (event) => {
        const jump = event.target.closest("[data-comm-chapter-jump],[data-comm-weak-jump]");
        if (!jump) return;
        const id = Number(jump.dataset.commChapterJump || jump.dataset.commWeakJump);
        if (id) openCommFocus(id);
      });
      window.addEventListener("study-progress-change", (event) => {
        if (String(event.detail?.examId || "").startsWith("comm-")) renderCommInsights();
      });
      window.addEventListener("review-records-merged", () => {
        familiar = loadFamiliar();
        baseAttempts = loadBaseAttempts();
        if (!analysisPane.hidden) requestAnimationFrame(renderCommInsights);
      });
      practice.addEventListener("click", (event) => {
        if (event.target.closest("button.pick[data-letter]")) setTimeout(renderCommInsights, 0);
      });
      const inlineHost = document.createElement("div");
      inlineHost.id = "comm-learning-inline";
      inlineHost.className = "inline-learning-host";
      const baseCardByKey = new Map();
      for (const card of cards) {
        const key = cardKey(card);
        if (key && !baseCardByKey.has(key)) baseCardByKey.set(key, card);
      }
      const baseRecords = Object.entries(baseAttempts).map(([key, raw]) => {
        const total = Math.max(0, Number(raw?.total) || 0);
        const correct = Math.min(total, Math.max(0, Number(raw?.correct) || 0));
        const card = baseCardByKey.get(key);
        const focusId = Number(card?.dataset.focusId) || FOCUS_BY_RECORD[key] || 0;
        let saved = card?.dataset.saved || "";
        if (!saved && card?.dataset.record) {
          try {
            saved = localStorage.getItem(`fourcourses-2026-five-${card.dataset.record}`) || "";
          } catch (_) {}
        }
        return {
          key,
          total,
          correct,
          title: card?.querySelector("h4")?.textContent.trim() || `基础题 ${key}`,
          saved,
          answer: card?.dataset.correct || "",
          focusId,
          wrong: total > 0 && correct < total,
        };
      }).filter((item) => item.total > 0).sort((a, b) =>
        Number(b.wrong) - Number(a.wrong) ||
        (focusMap.get(Number(b.focusId))?.score || 0) - (focusMap.get(Number(a.focusId))?.score || 0));
      if (baseRecords.length) {
        const answered = baseRecords.length;
        const attempts = baseRecords.reduce((sum, item) => sum + item.total, 0);
        const correct = baseRecords.reduce((sum, item) => sum + item.correct, 0);
        const wrong = baseRecords.filter((item) => item.wrong).length;
        const accuracy = attempts ? Math.round(correct / attempts * 100) : 0;
        const baseTotal = baseCardByKey.size || 85;
        const panel = document.createElement("section");
        panel.className = "legacy-history";
        panel.id = "comm-legacy-history";
        panel.setAttribute("aria-label", "旧版基础题刷题记录");
        panel.innerHTML = `
          <div class="legacy-history-head">
            <div><small>旧版基础题 · 记录已保留</small><h3>历史刷题记录</h3></div>
            <div class="legacy-history-stats">
              <span><b>${answered} / ${baseTotal}</b><small>已答</small></span>
              <span><b>${correct}</b><small>答对</small></span>
              <span><b>${wrong}</b><small>错题</small></span>
              <span><b>${accuracy}%</b><small>正确率</small></span>
            </div>
          </div>
          <details class="legacy-history-details">
            <summary>查看 ${answered} 条历史记录${wrong ? `与 ${wrong} 道错题` : ""}</summary>
            <div class="legacy-history-list">${baseRecords.map((item) => `
              <article class="legacy-record ${item.wrong ? "is-wrong" : "is-good"}">
                <div class="legacy-record-main">
                  <span class="legacy-result">${item.wrong ? "错题" : "已答对"}</span>
                  <b>${esc(item.title)}</b>
                </div>
                <div class="legacy-record-meta">
                  <span>${item.wrong ? `你的答案 ${esc(item.saved || "—")} · 正确答案 ${esc(item.answer || "—")}` : "回答正确"}</span>
                  <span>刷过 ${item.total} 次 · 正确率 ${Math.round(item.correct / item.total * 100)}%</span>
                  ${item.focusId ? `<button type="button" class="legacy-jump" data-focus-jump="${item.focusId}">回看考点 →</button>` : ""}
                </div>
              </article>`).join("")}</div>
          </details>`;
        inlineHost.append(panel);
      }
      practice.append(inlineHost);
      const openInlineLearning = () => {
        inlineHost.hidden = false;
        inlineHost.removeAttribute("hidden");
        if (window.LearningExamDrawer?.mountInline) window.LearningExamDrawer.mountInline(inlineHost, "comm-all");
      };
      subnav?.addEventListener("click", (event) => {
        const part = event.target.closest("[data-part]");
        if (!part) return;
        if (["focus", "calc"].includes(part.dataset.part)) window.LearningExamDrawer?.leaveInline?.();
        if (part.dataset.part === "bank") setTimeout(openInlineLearning, 0);
        if (part.dataset.part === "analytics") {
          window.LearningExamDrawer?.leaveInline?.();
          setTimeout(renderCommInsights, 30);
        }
      });
      if (!practice.hidden) setTimeout(openInlineLearning, 0);
      const commObserver = new ResizeObserver(() => {
        if (!analysisPane.hidden) renderCommInsights();
      });
      commObserver.observe(analysisPane.querySelector("#comm-chart"));
      renderCommInsights();
    }

    root.addEventListener("click", (event) => {
      const jump = event.target.closest("[data-focus-jump]");
      if (jump) {
        event.preventDefault();
        event.stopPropagation();
        openCommFocus(Number(jump.dataset.focusJump));
      }
    }, true);

    const search = document.querySelector("#search");
    if (search) {
      search.addEventListener("input", () => {
        if (!search.value) updateAfterSearch();
      });
    }

    function updateAfterSearch() {
      if (!root.hidden && !root.querySelector('[data-pane="calc"]:not([hidden])') && !root.querySelector('[data-pane="focus"]:not([hidden])') && !root.querySelector('[data-pane="practice"]:not([hidden])') && !root.querySelector('[data-pane="analytics"]:not([hidden])')) {
        root.querySelector('.subnav [data-part="focus"]')?.click();
      }
    }

    // If a saved session opens the communication page in a removed pane, land on 考点 / 知识点.
    setTimeout(() => {
      if (!root.hidden) updateAfterSearch();
    }, 0);
  }

  function openCommFocus(focusId) {
    if (window.LearningExamDrawer?.close) window.LearningExamDrawer.close();
    else if (document.querySelector("#le-overlay:not([hidden])")) document.querySelector("#le-close")?.click();
    const search = document.querySelector("#search");
    if (search && search.value) {
      search.value = "";
      search.dispatchEvent(new Event("input", { bubbles: true }));
    }
    const nav = document.querySelector('nav [data-n="2"]');
    if (nav && nav.getAttribute("aria-pressed") !== "true") nav.click();
    const root = document.querySelector("#course2");
    root?.querySelector('.subnav [data-part="focus"]')?.click();
    const all = root?.querySelector('.focus-filters [data-scope="all"]');
    if (all && all.getAttribute("aria-pressed") !== "true") all.click();
    const item = root?.querySelector(`.focus-item[data-focus="${Number(focusId)}"]`);
    if (!item) return;
    item.hidden = false;
    item.open = true;
    item.classList.remove("focus-target-flash");
    requestAnimationFrame(() => {
      item.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      void item.offsetWidth;
      item.classList.add("focus-target-flash");
      setTimeout(() => item.classList.remove("focus-target-flash"), 1900);
    });
  }

  function openSignalsKnowledge(chapter) {
    if (window.LearningExamDrawer?.close) window.LearningExamDrawer.close();
    const nav = document.querySelector('nav [data-n="1"]');
    if (nav && nav.getAttribute("aria-pressed") !== "true") nav.click();
    if (typeof window.setSignalTab === "function") window.setSignalTab("knowledge");
    else document.querySelector('#modes [data-mode="learn"]')?.click();
    setTimeout(() => {
      if (typeof chapter === "string" && chapter.startsWith("s-")) {
        document.querySelector('#reading [data-chapter="all"]')?.click();
        setTimeout(() => {
          const item = document.getElementById(chapter);
          if (!item) return;
          item.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
          item.classList.add("sig-topic-flash");
          setTimeout(() => item.classList.remove("sig-topic-flash"), 1900);
        }, 30);
      } else {
        document.querySelector(`#reading [data-chapter="${Number(chapter)}"]`)?.click();
        document.querySelector("#reading")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      }
    }, 60);
  }

  window.openCommFocus = openCommFocus;
  window.openSignalsKnowledge = openSignalsKnowledge;
  window.COMM_QUESTION_FOCUS = FOCUS_BY_RECORD;

  if (window.ReviewCloudSync?.ready) window.ReviewCloudSync.ready.then(init);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
