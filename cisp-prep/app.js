// CISP 備考操題系統核心邏輯
const STORAGE_KEY_STATE = "cisp_prep_state_v1";
const STORAGE_KEY_CUSTOM_Q = "cisp_prep_custom_questions_v1";

let allQuestions = [];
let studyQuestionsOrder = [];
let studyPage = 1;
let studyLayout = "card"; // default to focused single-question card mode
let reviewTab = "wrong";
let activeCheatIndex = 0;

let userState = {
  mastered: [],
  starred: [],
  wrong: [],
  domainStats: {},
  examHistory: []
};

let examSession = null;
let examTimerInterval = null;

function init() {
  loadState();
  loadQuestions();
  populateStaticSelectors();
  renderCheatSheet();
  renderDashboard();
  updateBadges();
  bindKeyboardShortcuts();
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_STATE);
    if (raw) userState = { ...userState, ...JSON.parse(raw) };
  } catch (e) {
    console.warn("Failed to load state", e);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(userState));
  updateBadges();
}

function loadQuestions() {
  const base = Array.isArray(window.CISP_QUESTIONS) ? window.CISP_QUESTIONS : [];
  let custom = [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CUSTOM_Q);
    if (raw) custom = JSON.parse(raw);
  } catch (e) {
    console.warn("Failed to load custom questions", e);
  }
  allQuestions = [...base, ...custom];
  studyQuestionsOrder = allQuestions.map((_, i) => i);
}

function populateStaticSelectors() {
  const studyFilter = document.getElementById("studyDomainFilter");
  studyFilter.innerHTML = `<option value="all">全部知識域（${allQuestions.length}）</option>`;
  window.CISP_DOMAINS.forEach(d => {
    const count = allQuestions.filter(q => q.domainId === d.id).length;
    const opt = document.createElement("option");
    opt.value = String(d.id);
    opt.textContent = `${String(d.id).padStart(2, "0")}. ${d.name}（${count}）`;
    studyFilter.appendChild(opt);
  });

  const examBoxes = document.getElementById("examDomainCheckboxes");
  examBoxes.innerHTML = "";
  window.CISP_DOMAINS.forEach(d => {
    const count = allQuestions.filter(q => q.domainId === d.id).length;
    const label = document.createElement("label");
    label.className = "domain-checkbox-item";
    label.innerHTML = `<input type="checkbox" class="exam-domain-cb" value="${d.id}" checked /> <span>${d.name} (${count})</span>`;
    examBoxes.appendChild(label);
  });
}

function updateBadges() {
  const el = document.getElementById("navWrongCount");
  if (el) el.textContent = userState.wrong.length;
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2000);
}

function switchView(viewName) {
  document.querySelectorAll(".view-section").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add("active");
  const navBtn = document.querySelector(`.nav-btn[data-view="${viewName}"]`);
  if (navBtn) navBtn.classList.add("active");

  if (viewName === "dashboard") renderDashboard();
  if (viewName === "study") renderStudyList();
  if (viewName === "review") renderReviewView();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ======================== DASHBOARD ======================== */
function renderDashboard() {
  const totalQ = allQuestions.length;
  const masteredCount = userState.mastered.length;
  const wrongCount = userState.wrong.length;
  const examCount = userState.examHistory.length;
  const passCount = userState.examHistory.filter(e => e.passed).length;

  let totalAttempted = 0;
  let totalCorrect = 0;
  Object.values(userState.domainStats).forEach(s => {
    totalAttempted += s.attempted || 0;
    totalCorrect += s.correct || 0;
  });
  const acc = totalAttempted > 0 ? `${Math.round((totalCorrect / totalAttempted) * 100)}%` : "—";

  document.getElementById("dashboardStats").innerHTML = `
    <div class="metric-cell">
      <div class="metric-label">題庫總量</div>
      <div class="metric-value">${totalQ}</div>
      <div class="metric-sub">涵蓋 10 大知識域</div>
    </div>
    <div class="metric-cell">
      <div class="metric-label">背題已掌握</div>
      <div class="metric-value">${masteredCount}<span style="font-size:0.95rem;color:var(--text-muted);font-weight:500;"> / ${totalQ}</span></div>
      <div class="metric-sub">完成度 ${totalQ ? Math.round((masteredCount / totalQ) * 100) : 0}%</div>
    </div>
    <div class="metric-cell">
      <div class="metric-label">測驗正確率</div>
      <div class="metric-value">${acc}</div>
      <div class="metric-sub">累計作答 ${totalAttempted} 題次</div>
    </div>
    <div class="metric-cell">
      <div class="metric-label">模擬合格 ／ 錯題</div>
      <div class="metric-value">${passCount}/${examCount} <span style="font-size:0.95rem;color:var(--danger);font-weight:600;">· ${wrongCount} 錯題</span></div>
      <div class="metric-sub">合格線 70%</div>
    </div>
  `;

  const tbody = document.getElementById("domainTableBody");
  tbody.innerHTML = window.CISP_DOMAINS.map(d => {
    const domainQs = allQuestions.filter(q => q.domainId === d.id);
    const total = domainQs.length;
    const mastered = domainQs.filter(q => userState.mastered.includes(q.id)).length;
    const pct = total ? Math.round((mastered / total) * 100) : 0;
    const stat = userState.domainStats[d.id] || { attempted: 0, correct: 0 };
    const domainAcc = stat.attempted > 0 ? `${Math.round((stat.correct / stat.attempted) * 100)}%` : "—";

    return `
      <tr>
        <td>
          <div class="domain-title-cell">
            <span class="domain-num">${String(d.id).padStart(2, "0")}</span>${escapeHtml(d.name)}
          </div>
          <div class="domain-sub-cell" style="padding-left:24px;">${escapeHtml(d.desc)}</div>
        </td>
        <td style="font-variant-numeric:tabular-nums;color:var(--text-secondary);">${total} 題</td>
        <td>
          <div class="progress-inline">
            <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
            <span class="progress-text">${pct}%</span>
          </div>
        </td>
        <td style="font-variant-numeric:tabular-nums;color:var(--text-secondary);">${domainAcc}</td>
        <td>
          <div class="row-actions">
            <button class="btn btn-sm" onclick="openDomainStudy(${d.id})">背題</button>
            <button class="btn btn-sm btn-ghost" onclick="startDomainExam(${d.id})">測驗</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

function openDomainStudy(domainId) {
  document.getElementById("studyDomainFilter").value = String(domainId);
  document.getElementById("studyStatusFilter").value = "all";
  document.getElementById("studySearch").value = "";
  studyPage = 1;
  switchView("study");
}

function startDomainExam(domainId) {
  const qs = allQuestions.filter(q => q.domainId === domainId);
  if (qs.length === 0) return showToast("此知識域暫無題目");
  switchView("exam");
  launchExam(shuffleArray([...qs]), Math.max(15, Math.ceil(qs.length * 1.2)), false);
}

/* ======================== STUDY / MEMORIZE MODE ======================== */
function setStudyLayout(mode) {
  studyLayout = mode;
  document.getElementById("layoutBtnCard").classList.toggle("active", mode === "card");
  document.getElementById("layoutBtnList").classList.toggle("active", mode === "list");
  studyPage = 1;
  renderStudyList();
}

function resetStudyPageAndRender() {
  studyPage = 1;
  renderStudyList();
}

function shuffleStudyOrder() {
  studyQuestionsOrder = shuffleArray(allQuestions.map((_, i) => i));
  studyPage = 1;
  renderStudyList();
  showToast("已重新隨機排序");
}

function getFilteredStudyQuestions() {
  const domainVal = document.getElementById("studyDomainFilter").value;
  const statusVal = document.getElementById("studyStatusFilter").value;
  const keyword = document.getElementById("studySearch").value.trim().toLowerCase();

  return studyQuestionsOrder
    .map(idx => allQuestions[idx])
    .filter(Boolean)
    .filter(q => {
      if (domainVal !== "all" && String(q.domainId) !== domainVal) return false;
      if (statusVal === "mastered" && !userState.mastered.includes(q.id)) return false;
      if (statusVal === "unmastered" && userState.mastered.includes(q.id)) return false;
      if (statusVal === "wrong" && !userState.wrong.includes(q.id)) return false;
      if (statusVal === "starred" && !userState.starred.includes(q.id)) return false;
      if (keyword) {
        const hay = `${q.id} ${q.domain} ${q.question} ${Object.values(q.options).join(" ")} ${q.explanation || ""} ${(q.tags || []).join(" ")}`.toLowerCase();
        if (!hay.includes(keyword)) return false;
      }
      return true;
    });
}

function renderStudyList() {
  const list = getFilteredStudyQuestions();
  const showAnswer = document.getElementById("studyShowAnswer").checked;
  const pageSize = studyLayout === "card" ? 1 : 10;
  const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
  if (studyPage > totalPages) studyPage = totalPages;

  const start = (studyPage - 1) * pageSize;
  const pageItems = list.slice(start, start + pageSize);

  document.getElementById("studyCountInfo").textContent =
    `共 ${list.length} 題符合條件 · 第 ${studyPage} / ${totalPages} 頁`;

  const container = document.getElementById("studyListContainer");
  if (pageItems.length === 0) {
    container.innerHTML = `<div class="card empty-state">找不到符合條件的題目，請調整篩選或關鍵字。</div>`;
    document.getElementById("studyPagination").innerHTML = "";
    return;
  }

  container.innerHTML = pageItems.map((q, idx) => {
    const globalNum = start + idx + 1;
    const isMastered = userState.mastered.includes(q.id);
    const isStarred = userState.starred.includes(q.id);
    const isWrong = userState.wrong.includes(q.id);

    const optionsHtml = ["A", "B", "C", "D"].map(key => {
      const isCorrect = q.answer === key;
      const cls = showAnswer && isCorrect ? "option-item correct locked" : "option-item";
      return `
        <button class="${cls}" data-qid="${q.id}" data-key="${key}" onclick="handleStudyOptionClick(this, '${q.id}', '${key}')">
          <span class="option-key">${key}</span>
          <span>${escapeHtml(q.options[key] || "")}</span>
        </button>
      `;
    }).join("");

    const tagsLine = (q.tags && q.tags.length) ? `<div class="exp-tags">考點：${q.tags.map(escapeHtml).join(" · ")}</div>` : "";

    return `
      <div class="q-card" id="study-card-${q.id}">
        <div class="q-meta-row">
          <div class="q-breadcrumb">
            <span>第 ${globalNum} 題</span>
            <span>·</span>
            <span>${escapeHtml(q.domain)}</span>
            <span>·</span>
            <span>${escapeHtml(q.id)}</span>
            ${isWrong ? `<span class="q-pill q-pill-danger">錯題</span>` : ""}
            ${isMastered ? `<span class="q-pill q-pill-success">已掌握</span>` : ""}
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm ${isMastered ? "btn-primary" : ""}" onclick="toggleMastered('${q.id}')">
              ${isMastered ? "已掌握" : "標記掌握"}
            </button>
            <button class="btn btn-sm btn-ghost" onclick="toggleStarred('${q.id}')">
              ${isStarred ? "已收藏" : "收藏"}
            </button>
          </div>
        </div>
        <div class="q-text">${escapeHtml(q.question)}</div>
        <div class="options-list">${optionsHtml}</div>
        <div class="explanation-box" id="exp-${q.id}" style="display:${showAnswer ? "block" : "none"};">
          <div class="exp-title">正確答案：${q.answer}</div>
          <div>${escapeHtml(q.explanation || "暫無解析")}</div>
          ${tagsLine}
        </div>
        ${!showAnswer ? `<div style="margin-top:12px;"><button class="btn btn-sm" onclick="revealStudyAnswer('${q.id}')">顯示答案與解析</button></div>` : ""}
      </div>
    `;
  }).join("");

  renderPagination(totalPages);
}

function handleStudyOptionClick(btn, qid, chosenKey) {
  const showAnswer = document.getElementById("studyShowAnswer").checked;
  if (showAnswer) return;
  const q = allQuestions.find(item => item.id === qid);
  if (!q) return;

  const card = document.getElementById(`study-card-${qid}`);
  card.querySelectorAll(".option-item").forEach(el => {
    el.classList.remove("correct", "wrong", "selected");
    const k = el.getAttribute("data-key");
    if (k === q.answer) el.classList.add("correct");
    else if (k === chosenKey && chosenKey !== q.answer) el.classList.add("wrong");
  });

  const exp = document.getElementById(`exp-${qid}`);
  if (exp) exp.style.display = "block";

  recordDomainAttempt(q.domainId, chosenKey === q.answer);
  if (chosenKey !== q.answer) addWrong(q.id);
}

function revealStudyAnswer(qid) {
  const q = allQuestions.find(item => item.id === qid);
  if (!q) return;
  const card = document.getElementById(`study-card-${qid}`);
  card.querySelectorAll(".option-item").forEach(el => {
    if (el.getAttribute("data-key") === q.answer) el.classList.add("correct");
  });
  const exp = document.getElementById(`exp-${qid}`);
  if (exp) exp.style.display = "block";
}

function renderPagination(totalPages) {
  const pag = document.getElementById("studyPagination");
  if (totalPages <= 1) {
    pag.innerHTML = "";
    return;
  }
  const label = studyLayout === "card" ? `第 ${studyPage} / ${totalPages} 題` : `第 ${studyPage} / ${totalPages} 頁`;
  pag.innerHTML = `
    <button class="btn btn-sm" ${studyPage <= 1 ? "disabled" : ""} onclick="goStudyPage(${studyPage - 1})">上一${studyLayout === "card" ? "題" : "頁"}</button>
    <span style="font-size:0.85rem;color:var(--text-secondary);font-variant-numeric:tabular-nums;">${label}</span>
    <button class="btn btn-sm btn-primary" ${studyPage >= totalPages ? "disabled" : ""} onclick="goStudyPage(${studyPage + 1})">下一${studyLayout === "card" ? "題" : "頁"}</button>
  `;
}

function goStudyPage(p) {
  studyPage = p;
  renderStudyList();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ======================== EXAM MODE ======================== */
function toggleAllExamDomains(checked) {
  document.querySelectorAll(".exam-domain-cb").forEach(cb => (cb.checked = checked));
}

function startPresetExam(count, minutes) {
  switchView("exam");
  const perDomain = Math.floor(count / 10);
  let selected = [];
  const usedIds = new Set();

  window.CISP_DOMAINS.forEach(d => {
    const pool = shuffleArray(allQuestions.filter(q => q.domainId === d.id));
    pool.slice(0, perDomain).forEach(q => {
      selected.push(q);
      usedIds.add(q.id);
    });
  });

  if (selected.length < count) {
    const remaining = shuffleArray(allQuestions.filter(q => !usedIds.has(q.id)));
    selected = selected.concat(remaining.slice(0, count - selected.length));
  }

  if (selected.length === 0) return showToast("題庫為空");
  launchExam(shuffleArray(selected), minutes, false);
}

function startCustomExam() {
  const count = Math.max(1, parseInt(document.getElementById("customExamCount").value, 10) || 20);
  const minutes = Math.max(1, parseInt(document.getElementById("customExamMinutes").value, 10) || 25);
  const shuffleOpts = document.getElementById("shuffleOptionsCheck").checked;
  const selectedDomains = Array.from(document.querySelectorAll(".exam-domain-cb:checked")).map(cb => Number(cb.value));

  if (selectedDomains.length === 0) return showToast("請至少選擇一個知識域");

  const pool = shuffleArray(allQuestions.filter(q => selectedDomains.includes(q.domainId)));
  if (pool.length === 0) return showToast("所選知識域沒有題目");

  launchExam(pool.slice(0, Math.min(count, pool.length)), minutes, shuffleOpts);
}

function startWrongExam() {
  const wrongQs = allQuestions.filter(q => userState.wrong.includes(q.id));
  if (wrongQs.length === 0) return showToast("錯題本目前為空");
  switchView("exam");
  launchExam(shuffleArray(wrongQs), Math.max(10, Math.ceil(wrongQs.length * 1.2)), false);
}

function launchExam(questions, minutes, shuffleOptions) {
  const prepared = questions.map(q => {
    if (!shuffleOptions) {
      return { ...q, displayOptions: { ...q.options }, displayAnswer: q.answer };
    }
    const keys = ["A", "B", "C", "D"];
    const pairs = keys.map(k => ({ origKey: k, text: q.options[k] }));
    const shuffled = shuffleArray(pairs);
    const displayOptions = {};
    let displayAnswer = "A";
    shuffled.forEach((p, i) => {
      const newKey = keys[i];
      displayOptions[newKey] = p.text;
      if (p.origKey === q.answer) displayAnswer = newKey;
    });
    return { ...q, displayOptions, displayAnswer };
  });

  examSession = {
    questions: prepared,
    answers: {},
    flags: new Set(),
    currentIndex: 0,
    totalSeconds: minutes * 60,
    remainingSeconds: minutes * 60
  };

  document.getElementById("examSetup").style.display = "none";
  document.getElementById("examResult").style.display = "none";
  document.getElementById("examActive").style.display = "block";

  startExamTimer();
  renderExamQuestion();
  renderExamNav();
}

function startExamTimer() {
  clearInterval(examTimerInterval);
  updateTimerDisplay();
  examTimerInterval = setInterval(() => {
    if (!examSession) return clearInterval(examTimerInterval);
    examSession.remainingSeconds--;
    updateTimerDisplay();
    if (examSession.remainingSeconds <= 0) {
      clearInterval(examTimerInterval);
      showToast("考試時間到，系統自動交卷");
      submitExam(true);
    }
  }, 1000);
}

function updateTimerDisplay() {
  const el = document.getElementById("examTimer");
  if (!examSession || !el) return;
  const s = Math.max(0, examSession.remainingSeconds);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  el.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  el.classList.toggle("urgent", s <= 300);
}

function renderExamQuestion() {
  const idx = examSession.currentIndex;
  const q = examSession.questions[idx];
  const chosen = examSession.answers[idx];
  const isFlagged = examSession.flags.has(idx);
  const isStarred = userState.starred.includes(q.id);

  const optionsHtml = ["A", "B", "C", "D"].map(key => `
    <button class="option-item ${chosen === key ? "selected" : ""}" onclick="selectExamOption('${key}')">
      <span class="option-key">${key}</span>
      <span>${escapeHtml(q.displayOptions[key] || "")}</span>
    </button>
  `).join("");

  document.getElementById("examQuestionContainer").innerHTML = `
    <div class="q-card">
      <div class="q-meta-row">
        <div class="q-breadcrumb">
          <span>第 ${idx + 1} / ${examSession.questions.length} 題</span>
          <span>·</span>
          <span>${escapeHtml(q.domain)}</span>
          ${isFlagged ? `<span class="q-pill q-pill-warning">已標記</span>` : ""}
        </div>
        <span style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(q.id)}</span>
      </div>
      <div class="q-text">${escapeHtml(q.question)}</div>
      <div class="options-list">${optionsHtml}</div>
    </div>
  `;

  document.getElementById("btnExamPrev").disabled = idx === 0;
  document.getElementById("btnExamNext").textContent =
    idx === examSession.questions.length - 1 ? "完成交卷" : "下一題";
  document.getElementById("btnExamFlag").textContent = isFlagged ? "取消標記" : "標記此題";
  document.getElementById("btnExamStar").textContent = isStarred ? "已收藏" : "收藏";
}

function renderExamNav() {
  const grid = document.getElementById("examNavGrid");
  const total = examSession.questions.length;
  const answeredCount = Object.keys(examSession.answers).length;

  document.getElementById("examAnsweredCount").textContent = answeredCount;
  document.getElementById("examTotalCount").textContent = total;

  grid.innerHTML = examSession.questions.map((_, i) => {
    const classes = ["q-nav-dot"];
    if (i === examSession.currentIndex) classes.push("current");
    if (examSession.answers[i]) classes.push("answered");
    if (examSession.flags.has(i)) classes.push("flagged");
    return `<button class="${classes.join(" ")}" onclick="jumpToExamQuestion(${i})">${i + 1}</button>`;
  }).join("");
}

function selectExamOption(key) {
  if (!examSession) return;
  examSession.answers[examSession.currentIndex] = key;
  renderExamQuestion();
  renderExamNav();
}

function examNavigate(delta) {
  if (!examSession) return;
  const next = examSession.currentIndex + delta;
  if (next >= 0 && next < examSession.questions.length) {
    examSession.currentIndex = next;
    renderExamQuestion();
    renderExamNav();
  } else if (next >= examSession.questions.length) {
    submitExam();
  }
}

function jumpToExamQuestion(idx) {
  examSession.currentIndex = idx;
  renderExamQuestion();
  renderExamNav();
}

function toggleExamFlag() {
  const idx = examSession.currentIndex;
  if (examSession.flags.has(idx)) examSession.flags.delete(idx);
  else examSession.flags.add(idx);
  renderExamQuestion();
  renderExamNav();
}

function toggleCurrentExamStar() {
  if (!examSession) return;
  toggleStarred(examSession.questions[examSession.currentIndex].id, false);
  renderExamQuestion();
}

function quitExam() {
  if (!confirm("確定要退出本次測驗嗎？")) return;
  clearInterval(examTimerInterval);
  examSession = null;
  document.getElementById("examActive").style.display = "none";
  document.getElementById("examSetup").style.display = "block";
}

function submitExam(auto = false) {
  if (!examSession) return;
  const total = examSession.questions.length;
  const answered = Object.keys(examSession.answers).length;
  if (!auto && answered < total) {
    if (!confirm(`仲有 ${total - answered} 題未作答，確定交卷計分？`)) return;
  }

  clearInterval(examTimerInterval);
  let correctCount = 0;
  const domainBreakdown = {};

  examSession.questions.forEach((q, i) => {
    const userAns = examSession.answers[i] || null;
    const isCorrect = userAns === q.displayAnswer;
    if (isCorrect) correctCount++;

    if (!domainBreakdown[q.domainId]) {
      domainBreakdown[q.domainId] = { name: q.domain, total: 0, correct: 0 };
    }
    domainBreakdown[q.domainId].total++;
    if (isCorrect) domainBreakdown[q.domainId].correct++;

    recordDomainAttempt(q.domainId, isCorrect);
    if (!isCorrect) addWrong(q.id);
  });

  const scorePct = Math.round((correctCount / total) * 100);
  const passed = scorePct >= 70;
  const minutesUsed = Math.max(1, Math.round((examSession.totalSeconds - examSession.remainingSeconds) / 60));

  userState.examHistory.unshift({
    date: new Date().toLocaleString("zh-HK"),
    score: scorePct,
    correct: correctCount,
    total,
    passed,
    minutesUsed
  });
  saveState();

  renderExamResult(examSession, correctCount, total, scorePct, passed, minutesUsed, domainBreakdown);
  examSession = null;
}

function renderExamResult(session, correctCount, total, scorePct, passed, minutesUsed, domainBreakdown) {
  document.getElementById("examActive").style.display = "none";
  const resEl = document.getElementById("examResult");
  resEl.style.display = "block";

  const breakdownRows = Object.entries(domainBreakdown).map(([dId, info]) => {
    const pct = Math.round((info.correct / info.total) * 100);
    return `
      <div style="margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;font-size:0.84rem;margin-bottom:4px;">
          <span>${String(dId).padStart(2, "0")}. ${escapeHtml(info.name)}</span>
          <span style="font-variant-numeric:tabular-nums;color:var(--text-secondary);">${info.correct} / ${info.total} (${pct}%)</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:${pct >= 70 ? "var(--success)" : "var(--danger)"}"></div></div>
      </div>
    `;
  }).join("");

  const reviewHtml = session.questions.map((q, i) => {
    const userAns = session.answers[i] || "未作答";
    const isCorrect = userAns === q.displayAnswer;
    const optsHtml = ["A", "B", "C", "D"].map(k => {
      let cls = "option-item locked";
      if (k === q.displayAnswer) cls += " correct";
      else if (k === userAns && !isCorrect) cls += " wrong";
      return `
        <div class="${cls}">
          <span class="option-key">${k}</span>
          <span>${escapeHtml(q.displayOptions[k] || "")}</span>
        </div>
      `;
    }).join("");

    return `
      <div class="q-card result-q-item" data-correct="${isCorrect}">
        <div class="q-meta-row">
          <div class="q-breadcrumb">
            <span class="q-pill ${isCorrect ? "q-pill-success" : "q-pill-danger"}">${isCorrect ? "答對" : "答錯"}</span>
            <span>第 ${i + 1} 題 · ${escapeHtml(q.domain)}</span>
          </div>
          <span style="font-size:0.82rem;color:var(--text-secondary);">你的答案：<strong>${userAns}</strong> · 正確答案：<strong style="color:var(--success);">${q.displayAnswer}</strong></span>
        </div>
        <div class="q-text">${escapeHtml(q.question)}</div>
        <div class="options-list">${optsHtml}</div>
        <div class="explanation-box ${isCorrect ? "" : "is-wrong"}">
          <div class="exp-title">考點解析</div>
          <div>${escapeHtml(q.explanation || "")}</div>
        </div>
      </div>
    `;
  }).join("");

  resEl.innerHTML = `
    <div class="result-summary">
      <div>
        <div style="font-size:0.84rem;color:var(--text-muted);margin-bottom:4px;">${passed ? "模擬考試合格（達 70% 標準）" : "未達 70% 合格線"}</div>
        <div class="result-score-big ${passed ? "pass" : "fail"}">${scorePct} 分</div>
        <div style="font-size:0.86rem;color:var(--text-secondary);margin-top:6px;">
          答對 ${correctCount} / ${total} 題 · 用時約 ${minutesUsed} 分鐘 · 錯題已自動收錄
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn" onclick="switchView('review')">檢視錯題本</button>
        <button class="btn btn-primary" onclick="backToExamSetup()">再考一次</button>
      </div>
    </div>

    <div class="card" style="margin-bottom:20px;">
      <div class="section-heading"><span>各知識域得分分佈</span></div>
      ${breakdownRows}
    </div>

    <div class="filter-bar">
      <div class="section-heading" style="margin:0;"><span>試卷詳解</span></div>
      <div class="segmented">
        <button id="resFilterAll" class="active" onclick="filterResultReview(false)">全部 (${total})</button>
        <button id="resFilterWrong" onclick="filterResultReview(true)">只看錯題 (${total - correctCount})</button>
      </div>
    </div>
    <div>${reviewHtml}</div>
  `;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function filterResultReview(onlyWrong) {
  document.getElementById("resFilterAll").classList.toggle("active", !onlyWrong);
  document.getElementById("resFilterWrong").classList.toggle("active", onlyWrong);
  document.querySelectorAll(".result-q-item").forEach(el => {
    const isCorrect = el.getAttribute("data-correct") === "true";
    el.style.display = onlyWrong && isCorrect ? "none" : "block";
  });
}

function backToExamSetup() {
  document.getElementById("examResult").style.display = "none";
  document.getElementById("examSetup").style.display = "block";
}

/* ======================== WRONG & STARRED ======================== */
function setReviewTab(tab) {
  reviewTab = tab;
  document.getElementById("tabReviewWrong").classList.toggle("active", tab === "wrong");
  document.getElementById("tabReviewStarred").classList.toggle("active", tab === "starred");
  renderReviewView();
}

function renderReviewView() {
  const ids = reviewTab === "wrong" ? userState.wrong : userState.starred;
  const list = allQuestions.filter(q => ids.includes(q.id));
  const container = document.getElementById("reviewContainer");

  if (list.length === 0) {
    container.innerHTML = `<div class="card empty-state">${reviewTab === "wrong" ? "目前沒有錯題記錄。" : "目前沒有收藏任何題目。"}</div>`;
    return;
  }

  container.innerHTML = list.map((q, idx) => {
    const optsHtml = ["A", "B", "C", "D"].map(k => `
      <div class="option-item locked ${k === q.answer ? "correct" : ""}">
        <span class="option-key">${k}</span>
        <span>${escapeHtml(q.options[k] || "")}</span>
      </div>
    `).join("");

    return `
      <div class="q-card">
        <div class="q-meta-row">
          <div class="q-breadcrumb">
            <span>第 ${idx + 1} 題</span>
            <span>·</span>
            <span>${escapeHtml(q.domain)}</span>
            <span>·</span>
            <span>${escapeHtml(q.id)}</span>
          </div>
          <div>
            ${reviewTab === "wrong"
              ? `<button class="btn btn-sm" onclick="removeWrong('${q.id}')">移出錯題本</button>`
              : `<button class="btn btn-sm btn-ghost" onclick="toggleStarred('${q.id}')">取消收藏</button>`}
          </div>
        </div>
        <div class="q-text">${escapeHtml(q.question)}</div>
        <div class="options-list">${optsHtml}</div>
        <div class="explanation-box">
          <div class="exp-title">正確答案：${q.answer}</div>
          <div>${escapeHtml(q.explanation || "")}</div>
        </div>
      </div>
    `;
  }).join("");
}

/* ======================== CHEAT SHEET ======================== */
function renderCheatSheet() {
  const tabsEl = document.getElementById("cheatTabs");
  tabsEl.innerHTML = window.CISP_CHEATSHEET.map((sec, idx) => `
    <button class="btn btn-sm ${idx === activeCheatIndex ? "btn-primary" : ""}" onclick="selectCheatSection(${idx})">
      ${escapeHtml(sec.title)}
    </button>
  `).join("");

  const sec = window.CISP_CHEATSHEET[activeCheatIndex] || window.CISP_CHEATSHEET[0];
  document.getElementById("cheatsheetContainer").innerHTML = `
    <div class="cheat-card">
      <div class="cheat-card-header">${escapeHtml(sec.title)}</div>
      <table class="cheat-table">
        <tbody>
          ${sec.items.map(it => `
            <tr>
              <td class="cheat-key">${escapeHtml(it.key)}</td>
              <td>${escapeHtml(it.val)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function selectCheatSection(idx) {
  activeCheatIndex = idx;
  renderCheatSheet();
}

/* ======================== STATE HELPERS ======================== */
function toggleMastered(qid) {
  const idx = userState.mastered.indexOf(qid);
  if (idx >= 0) userState.mastered.splice(idx, 1);
  else userState.mastered.push(qid);
  saveState();
  renderStudyList();
}

function toggleStarred(qid, rerender = true) {
  const idx = userState.starred.indexOf(qid);
  if (idx >= 0) {
    userState.starred.splice(idx, 1);
    showToast("已取消收藏");
  } else {
    userState.starred.push(qid);
    showToast("已加入收藏夾");
  }
  saveState();
  if (rerender) {
    renderStudyList();
    renderReviewView();
  }
}

function addWrong(qid) {
  if (!userState.wrong.includes(qid)) {
    userState.wrong.push(qid);
    saveState();
  }
}

function removeWrong(qid) {
  userState.wrong = userState.wrong.filter(id => id !== qid);
  saveState();
  renderReviewView();
  showToast("已移出錯題本");
}

function clearWrongBook() {
  if (userState.wrong.length === 0) return;
  if (!confirm("確定要清空整個錯題本嗎？")) return;
  userState.wrong = [];
  saveState();
  renderReviewView();
  showToast("已清空錯題本");
}

function recordDomainAttempt(domainId, isCorrect) {
  if (!userState.domainStats[domainId]) {
    userState.domainStats[domainId] = { attempted: 0, correct: 0 };
  }
  userState.domainStats[domainId].attempted++;
  if (isCorrect) userState.domainStats[domainId].correct++;
  saveState();
}

/* ======================== IMPORT / EXPORT ======================== */
function handleImportFile(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    document.getElementById("importJsonText").value = e.target.result;
    showToast("檔案已讀取，請點擊「匯入並去重」");
  };
  reader.readAsText(file, "utf-8");
}

function importFromTextarea() {
  const raw = document.getElementById("importJsonText").value.trim();
  if (!raw) return showToast("請先貼上 JSON 或選擇檔案");
  try {
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) throw new Error("必須是 JSON 陣列");

    const existingTexts = new Set(allQuestions.map(q => q.question.trim()));
    let custom = [];
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CUSTOM_Q);
      if (saved) custom = JSON.parse(saved);
    } catch (_) {}

    let added = 0;
    let skipped = 0;
    arr.forEach((item, i) => {
      if (!item.question || !item.options || !item.answer) {
        skipped++;
        return;
      }
      const normText = String(item.question).trim();
      if (existingTexts.has(normText)) {
        skipped++;
        return;
      }
      existingTexts.add(normText);
      const dId = Number(item.domainId) || 1;
      const dObj = window.CISP_DOMAINS.find(d => d.id === dId) || window.CISP_DOMAINS[0];
      custom.push({
        id: item.id || `IMP-${Date.now()}-${i}`,
        domainId: dObj.id,
        domain: item.domain || dObj.name,
        question: normText,
        options: item.options,
        answer: String(item.answer).trim().toUpperCase(),
        explanation: item.explanation || "",
        tags: Array.isArray(item.tags) ? item.tags : ["匯入題目"]
      });
      added++;
    });

    localStorage.setItem(STORAGE_KEY_CUSTOM_Q, JSON.stringify(custom));
    loadQuestions();
    populateStaticSelectors();
    renderDashboard();
    showToast(`成功匯入 ${added} 題（略過重複或無效 ${skipped} 題）`);
  } catch (e) {
    alert("JSON 格式有誤：" + e.message);
  }
}

function exportFullBank() {
  downloadJson(allQuestions, "cisp-question-bank-zh-hant.json");
}

function resetImportedQuestions() {
  if (!confirm("確定要移除所有手動匯入的題目，還原至內置題庫嗎？")) return;
  localStorage.removeItem(STORAGE_KEY_CUSTOM_Q);
  loadQuestions();
  populateStaticSelectors();
  renderDashboard();
  showToast("已還原至內置題庫");
}

function exportProgress() {
  downloadJson(userState, "cisp-study-progress.json");
}

function importProgress(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const parsed = JSON.parse(e.target.result);
      userState = { ...userState, ...parsed };
      saveState();
      renderDashboard();
      showToast("已成功還原學習進度");
    } catch (err) {
      alert("進度檔格式錯誤：" + err.message);
    }
  };
  reader.readAsText(file, "utf-8");
}

function resetAllProgress() {
  if (!confirm("確定要清空所有錯題、收藏、已掌握標記與模擬考成績嗎？")) return;
  userState = { mastered: [], starred: [], wrong: [], domainStats: {}, examHistory: [] };
  saveState();
  renderDashboard();
  showToast("已重置所有學習紀錄");
}

/* ======================== UTILITIES ======================== */
function downloadJson(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function bindKeyboardShortcuts() {
  document.addEventListener("keydown", e => {
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;

    // Study mode arrow navigation in card view
    const studyActive = document.getElementById("view-study").classList.contains("active");
    if (studyActive && studyLayout === "card") {
      if (e.key === "ArrowRight") {
        const list = getFilteredStudyQuestions();
        if (studyPage < list.length) goStudyPage(studyPage + 1);
      } else if (e.key === "ArrowLeft" && studyPage > 1) {
        goStudyPage(studyPage - 1);
      }
      return;
    }

    if (!examSession) return;
    const key = e.key.toUpperCase();
    if (["A", "B", "C", "D"].includes(key)) {
      selectExamOption(key);
    } else if (e.key === "ArrowRight") {
      examNavigate(1);
    } else if (e.key === "ArrowLeft") {
      examNavigate(-1);
    } else if (key === "F") {
      toggleExamFlag();
    }
  });
}

document.addEventListener("DOMContentLoaded", init);
