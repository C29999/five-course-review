/* 通信原理双栏改版：只保留“考点 / 知识点”和“刷题”，并把题目绑定到重难点表。 */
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

  function init() {
    const root = document.querySelector("#course2");
    if (!root || !root.querySelector(".comm-focus")) return;
    const familiar = loadFamiliar();
    const focusMap = new Map();
    const testCount = [window.LEARNING_COMM_QUIZ_1, ...(window.LEARNING_EXAM_BANK?.exams || [])]
      .filter(Boolean)
      .reduce((sum, exam) => sum + exam.questions.length, 0);
    const homeworkCount = (window.LEARNING_COMM_HOMEWORK_BANK?.exams || [])
      .reduce((sum, exam) => sum + exam.questions.length, 0);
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
      subnav.innerHTML = '<button class="part" data-part="focus" aria-pressed="true" type="button">考点 / 知识点</button><button class="part" data-part="bank" aria-pressed="false" type="button">刷题</button>';
    }
    const counts = root.querySelector(".hero .counts");
    if (counts) counts.innerHTML = `39 个考点/知识点 <i></i> 85 道基础题 <i></i> ${learningCount} 道学习通题`;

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
        if (window.LearningExamDrawer?.open) window.LearningExamDrawer.open();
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
          <button class="q-familiar" type="button" data-familiar-key="${key}" aria-pressed="${!!familiar[key]}">${familiar[key] ? "★ 已熟悉" : "☆ 标记熟悉"}</button>`;
        const anchor = card.querySelector(":scope > h4, :scope > .onecheck");
        if (anchor) card.insertBefore(row, anchor);
        else card.prepend(row);
        row.querySelector(".q-familiar").onclick = (event) => {
          event.stopPropagation();
          toggleFamiliar(key, !familiar[key]);
        };
      }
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
      if (!root.hidden && !root.querySelector('[data-pane="focus"]:not([hidden])') && !root.querySelector('[data-pane="practice"]:not([hidden])')) {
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

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
