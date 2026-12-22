/* 学习通原题抽卡：先遮住答案与解析，点击揭晓或按 Enter 后才写入页面。 */
(function () {
  "use strict";
  const legacy = window.LEARNING_EXAM_BANK?.exams?.find((exam) => exam.id === "signals-quiz-4");
  const exams = [window.LEARNING_COMM_QUIZ_1, legacy].filter(Boolean);
  if (!exams.length) return;

  const typeNames = { single: "单选", multiple: "多选", judge: "判断", fill: "填空", calc: "计算" };
  const state = { exam: exams[0], type: "all", count: 10, queue: [], pos: 0, retry: [], known: 0, round: 1, revealed: false };

  const launcher = document.createElement("button");
  launcher.type = "button";
  launcher.className = "le-launch";
  launcher.id = "le-launch";
  launcher.innerHTML = "<b>学习通</b>测验抽卡";
  document.body.append(launcher);

  const overlay = document.createElement("div");
  overlay.className = "le-overlay";
  overlay.id = "le-overlay";
  overlay.hidden = true;
  overlay.innerHTML = `
    <section class="le-dialog" role="dialog" aria-modal="true" aria-labelledby="le-title" tabindex="-1">
      <header class="le-head">
        <div><small>LEARNING · ORIGINAL QUIZ</small><h2 id="le-title">学习通测验抽卡</h2><p id="le-subtitle">一次一张，先作答再揭晓</p></div>
        <button class="le-close" id="le-close" type="button">关闭</button>
      </header>
      <div class="le-body">
        <div class="le-setup" id="le-setup"></div>
        <div class="le-card" id="le-card" hidden></div>
        <div class="le-done" id="le-done" hidden></div>
      </div>
    </section>`;
  document.body.append(overlay);

  const $ = (selector, root = overlay) => root.querySelector(selector);
  const shuffle = (list) => {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const current = () => state.queue[state.pos];
  const answerText = (question) => Array.isArray(question.answer) ? question.answer.join("、") : question.answer;

  function openDrawer() {
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    showSetup();
    $(".le-dialog").focus({ preventScroll: true });
  }
  function closeDrawer() {
    overlay.hidden = true;
    document.body.style.overflow = "";
    $(".le-dialog").focus({ preventScroll: true });
    launcher.focus({ preventScroll: true });
  }

  function availableTypes() {
    return [...new Set(state.exam.questions.map((q) => q.type))];
  }
  function filteredQuestions() {
    return state.exam.questions.filter((q) => state.type === "all" || q.type === state.type);
  }

  function showSetup() {
    $("#le-card").hidden = true;
    $("#le-done").hidden = true;
    const setup = $("#le-setup");
    setup.hidden = false;
    const examOptions = exams.map((exam) =>
      `<option value="${exam.id}"${exam.id === state.exam.id ? " selected" : ""}>${exam.courseName} · ${exam.title}</option>`).join("");
    const counts = {};
    for (const q of state.exam.questions) counts[q.type] = (counts[q.type] || 0) + 1;
    const chips = [`<button class="le-chip" type="button" data-le-type="all" aria-pressed="${state.type === "all"}">全部 ${state.exam.questions.length}</button>`]
      .concat(availableTypes().map((type) =>
        `<button class="le-chip" type="button" data-le-type="${type}" aria-pressed="${state.type === type}">${typeNames[type]} ${counts[type] || 0}</button>`));
    setup.innerHTML = `
      <div class="le-field"><label for="le-exam">选择学习通测验</label><select class="le-select" id="le-exam">${examOptions}</select></div>
      <div class="le-field"><span class="le-label">从哪类题里抽</span><div class="le-chips">${chips.join("")}</div></div>
      <div class="le-field"><label for="le-count">本轮抽题数量</label>
        <select class="le-select" id="le-count">
          <option value="5"${state.count === 5 ? " selected" : ""}>随机 5 题</option>
          <option value="10"${state.count === 10 ? " selected" : ""}>随机 10 题</option>
          <option value="all"${state.count === "all" ? " selected" : ""}>符合条件的全部题目</option>
        </select>
      </div>
      <p class="le-source-note"><b>${state.exam.source}</b><br>${state.exam.meta}。${state.exam.note}</p>
      <button class="le-start" id="le-start" type="button">开始抽卡</button>`;
    $("#le-title").textContent = state.exam.title;
    $("#le-subtitle").textContent = state.exam.meta;
    $("#le-exam").onchange = (event) => {
      state.exam = exams.find((exam) => exam.id === event.target.value) || exams[0];
      state.type = "all";
      showSetup();
    };
    for (const chip of setup.querySelectorAll("[data-le-type]")) {
      chip.onclick = () => { state.type = chip.dataset.leType; showSetup(); };
    }
    $("#le-count").onchange = (event) => { state.count = event.target.value === "all" ? "all" : Number(event.target.value); };
    $("#le-start").onclick = startRound;
  }

  function startRound() {
    const pool = filteredQuestions();
    if (!pool.length) return;
    const amount = state.count === "all" ? pool.length : Math.min(Number(state.count), pool.length);
    state.queue = shuffle(pool).slice(0, amount);
    state.pos = 0;
    state.retry = [];
    state.known = 0;
    state.round = 1;
    renderQuestion();
  }

  function progress(done, total) {
    return `<div class="le-progress"><span>第 ${Math.min(done + 1, total)} / ${total} 题</span><progress max="${total}" value="${done}"></progress></div>`;
  }

  function renderQuestion() {
    const question = current();
    state.revealed = false;
    $("#le-setup").hidden = true;
    $("#le-done").hidden = true;
    const card = $("#le-card");
    card.hidden = false;
    const options = question.options.length
      ? `<ol class="le-options">${question.options.map((option) => `<li>${option}</li>`).join("")}</ol>` : "";
    card.innerHTML = `
      ${progress(state.pos, state.queue.length)}
      <div class="le-meta"><span class="le-tag">${typeNames[question.type] || "题目"}</span><span>${question.points} 分</span><span>· 学习通原题</span></div>
      <p class="le-prompt">${question.stem}</p>
      ${options}
      <div class="le-actions" id="le-before-reveal"><button class="le-reveal" id="le-reveal" type="button">显示答案与解析</button><span class="le-hint">答案和解析尚未显示 · 可按 Enter 揭晓</span></div>
      <div id="le-reveal-slot"></div>
      <div class="le-rate" id="le-rate" hidden><button class="le-again" type="button" data-le-rate="again">还需巩固，回炉再练</button><button class="le-known" type="button" data-le-rate="known">这题会了</button></div>`;
    $("#le-reveal").onclick = reveal;
    for (const button of card.querySelectorAll("[data-le-rate]")) button.onclick = () => rate(button.dataset.leRate);
    $("#le-reveal").focus({ preventScroll: true });
  }

  function reveal() {
    if (state.revealed || !current()) return;
    state.revealed = true;
    const question = current();
    $("#le-before-reveal").remove();
    const answer = answerText(question);
    const key = answer === "见解析" ? "参考解答见下方" : answer;
    const source = question.analysisSource === "learning" ? "学习通解析" : "自编解析";
    $("#le-reveal-slot").innerHTML = `
      <div class="le-answer" tabindex="-1"><h3>正确答案</h3><span class="le-key">${key}</span></div>
      <div class="le-analysis" style="margin-top:10px"><h3>题目解析 <small>${source}</small></h3><p>${question.analysis}</p></div>`;
    $("#le-rate").hidden = false;
    $(".le-answer").focus({ preventScroll: true });
  }

  function rate(result) {
    if (!state.revealed) return;
    const question = current();
    const known = result === "known";
    try {
      const key = `learning-exam-known-${state.exam.id}-${question.id}`;
      if (known) localStorage.setItem(key, "1"); else localStorage.removeItem(key);
    } catch (_) {}
    if (known) state.known++;
    else state.retry.push(question);
    state.pos++;
    if (state.pos < state.queue.length) renderQuestion();
    else showRoundDone();
  }

  function showRoundDone() {
    $("#le-card").hidden = true;
    $("#le-setup").hidden = true;
    const weak = state.retry.length;
    const done = $("#le-done");
    done.hidden = false;
    done.innerHTML = `
      <h3>${weak ? "这一轮抽卡完成" : "这一轮全部拿下"}</h3>
      <p>本轮作答 ${state.queue.length} 题，标记会了 ${state.known} 题${weak ? `，还需巩固 ${weak} 题。` : "，没有遗留题。"}</p>
      <div class="le-actions">
        ${weak ? `<button class="le-retry" id="le-retry" type="button">回炉再练 ${weak} 题</button>` : ""}
        <button class="le-new" id="le-new" type="button">再抽一组</button>
        <button class="le-finish" id="le-finish" type="button">结束抽卡</button>
      </div>`;
    if (weak) $("#le-retry").onclick = () => {
      state.queue = shuffle(state.retry);
      state.retry = [];
      state.pos = 0;
      state.known = 0;
      state.round++;
      renderQuestion();
    };
    $("#le-new").onclick = startRound;
    $("#le-finish").onclick = closeDrawer;
    (weak ? $("#le-retry") : $("#le-new")).focus({ preventScroll: true });
  }

  launcher.onclick = openDrawer;
  $("#le-close", overlay).onclick = closeDrawer;
  overlay.addEventListener("click", (event) => { if (event.target === overlay) closeDrawer(); });
  document.addEventListener("keydown", (event) => {
    if (overlay.hidden) return;
    if (event.key === "Escape") { event.preventDefault(); closeDrawer(); }
    if (event.key === "Enter" && !state.revealed && !$("#le-card").hidden) {
      event.preventDefault();
      reveal();
    }
  });
})();
