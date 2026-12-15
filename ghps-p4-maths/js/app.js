// ============================================================================
// GHPS P4 Maths Starlight Studio — Main Application Controller
// ============================================================================

(function () {
  const STORAGE_KEY = 'ghps_p4_maths_v1';

  const STICKERS = [
    { id: 's1', emoji: '🌸', name: 'Cherry Blossom', req: 3 },
    { id: 's2', emoji: '🧁', name: 'Sweet Cupcake', req: 8 },
    { id: 's3', emoji: '🦋', name: 'Magic Butterfly', req: 15 },
    { id: 's4', emoji: '🌈', name: 'Rainbow Ribbon', req: 25 },
    { id: 's5', emoji: '🦄', name: 'Starlight Unicorn', req: 35 },
    { id: 's6', emoji: '🎀', name: 'Pink Bow', req: 50 },
    { id: 's7', emoji: '🧭', name: 'Golden Compass', req: 65 },
    { id: 's8', emoji: '💎', name: 'Diamond Rhombus', req: 80 },
    { id: 's9', emoji: '🐱', name: 'Lucky Kitty', req: 100 },
    { id: 's10', emoji: '🪄', name: 'Maths Wand', req: 125 },
    { id: 's11', emoji: '👑', name: 'Star Princess Crown', req: 160 },
    { id: 's12', emoji: '🏆', name: 'GHPS Maths Champion', req: 200 }
  ];

  const CHEER_CORRECT = [
    '哇！！小白拍手讚你好叻呀！Keep going! ✨',
    'Awesome! 計得又快又準，小白好開心！🌟',
    'Brilliant! 德望小四數學小達人就係你！🎀',
    'Superstar! 小白同你一齊繼續衝！🚀',
    'Well done! 星星到手！⭐'
  ];

  const CHEER_WRONG = [
    '唔緊要呀～ 小白陪你一齊睇步驟，明白咗下次一定識！💪',
    '差少少咋！小白幫你加油，睇下邊步出錯就賺咗！💖',
    'No worries! 小白同你一齊慢慢研究～ ✨'
  ];

  // Persistent State
  let state = loadState();
  // Session State (persisted seenFingerprints across days!)
  const seenFingerprints = new Set(Array.isArray(state.seenFingerprints) ? state.seenFingerprints : []);
  const DIFF_META = {
    1: { label: '🌱 Lv.1 標準', cls: 'lv1', desc: '標準基礎題型', stars: 1 },
    2: { label: '🔥 Lv.2 進階', cls: 'lv2', desc: '進階校本及多步題型', stars: 2 },
    3: { label: '👑 Lv.3 挑戰王', cls: 'lv3', desc: '德望最高難度＋陷阱挑戰題', stars: 3 }
  };

  let session = {
    mode: 'chapter', // 'chapter' | 'mix' | 'exam'
    label: '',
    chapterPool: [],
    difficulty: 1,
    batchAnswered: 0,
    batchCorrect: 0,
    qIndex: 0,
    examTotal: 15,
    examResults: [],
    currentQ: null,
    answered: false,
    selectedOption: null,
    selectedMulti: new Set()
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      stars: 0,
      streak: 0,
      soundOn: true,
      langMode: 'both', // 'both' | 'en' | 'zh'
      chapterStats: {},
      mistakes: []
    };
  }

  function saveState() {
    try {
      state.seenFingerprints = Array.from(seenFingerprints).slice(-600);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  // ---- Web Audio Gentle Sound Effects ----
  let audioCtx = null;
  function playTone(type) {
    if (!state.soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      if (type === 'correct') {
        [523.25, 659.25, 783.99].forEach((freq, i) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.08);
          gain.gain.setValueAtTime(0.12, now + i * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.25);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + i * 0.08);
          osc.stop(now + i * 0.08 + 0.26);
        });
      } else {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(210, now + 0.22);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch (e) {}
  }

  function launchConfetti() {
    const layer = document.getElementById('confetti-layer');
    const colors = ['#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#0ea5e9', '#f43f5e'];
    for (let i = 0; i < 26; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.left = `${Math.random() * 100}%`;
      el.style.top = `-10px`;
      el.style.background = colors[i % colors.length];
      el.style.animationDelay = `${Math.random() * 0.25}s`;
      layer.appendChild(el);
      setTimeout(() => el.remove(), 1700);
    }
  }

  function setMascot(text, emoji = '✨', bounce = false) {
    const av = document.getElementById('mascot-avatar');
    const mood = document.getElementById('mascot-mood');
    const txt = document.getElementById('mascot-text');
    if (mood) mood.textContent = emoji === '🐰' ? '💖' : emoji;
    txt.innerHTML = text;
    if (bounce) {
      av.classList.remove('bounce');
      void av.offsetWidth;
      av.classList.add('bounce');
    }
  }

  // ---- Top Bar & Header Updates ----
  function updateStatsUI() {
    document.getElementById('stat-stars').textContent = state.stars;
    document.getElementById('stat-streak').textContent = state.streak;
    document.getElementById('btn-sound').textContent = state.soundOn ? '🔊' : '🔇';
    const langLabels = { both: '中英', en: 'EN', zh: '中文' };
    document.getElementById('btn-lang').textContent = langLabels[state.langMode] || '中英';

    const unlockedCount = STICKERS.filter(s => state.stars >= s.req).length;
    document.getElementById('badge-stickers').textContent = `${unlockedCount}/${STICKERS.length}`;
    document.getElementById('badge-mistakes').textContent = state.mistakes.length;
  }

  // ---- View Switching ----
  function showView(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    const showTabs = ['view-chapters', 'view-stickers', 'view-mistakes'].includes(viewId);
    document.getElementById('main-tabs').style.display = showTabs ? 'flex' : 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.tab === tabName);
    });
    if (tabName === 'chapters') {
      renderChapters();
      showView('view-chapters');
    } else if (tabName === 'stickers') {
      renderStickers();
      showView('view-stickers');
    } else if (tabName === 'mistakes') {
      renderMistakes();
      showView('view-mistakes');
    }
  }

  // ---- Render Chapter Grids ----
  function renderChapters() {
    const grid4a = document.getElementById('grid-4a');
    const grid4b = document.getElementById('grid-4b');
    grid4a.innerHTML = '';
    grid4b.innerHTML = '';

    window.SYLLABUS.forEach(ch => {
      const st = state.chapterStats[ch.id] || { attempted: 0, correct: 0 };
      const pct = st.attempted > 0 ? Math.round((st.correct / st.attempted) * 100) : 0;
      const card = document.createElement('div');
      card.className = 'chapter-card';
      card.innerHTML = `
        <div class="ch-top">
          <div class="ch-icon" style="background:${ch.color}18; color:${ch.color}">${ch.icon}</div>
          <span class="ch-num">${ch.book} Ch.${ch.ch}</span>
        </div>
        <div class="ch-title-en">${ch.titleEn}</div>
        <div class="ch-title-zh">${ch.titleZh}</div>
        <div class="ch-progress-row">
          <div class="ch-bar-bg">
            <div class="ch-bar-fill" style="width:${pct}%; background:${ch.color}"></div>
          </div>
          <div class="ch-stats-text">
            <span>已做 ${st.attempted} 題</span>
            <span>${st.attempted > 0 ? `準確率 ${pct}%` : '開始操練 →'}</span>
          </div>
        </div>
      `;
      card.addEventListener('click', () => {
        startSession({
          mode: 'chapter',
          label: `${ch.book} Ch.${ch.ch}: ${ch.titleEn}`,
          chapterPool: [ch.id]
        });
      });
      (ch.book === '4A' ? grid4a : grid4b).appendChild(card);
    });
  }

  // ---- Render Stickers ----
  function renderStickers() {
    document.getElementById('sticker-progress-text').textContent = `⭐ ${state.stars} Stars`;
    const grid = document.getElementById('sticker-grid');
    grid.innerHTML = STICKERS.map(s => {
      const unlocked = state.stars >= s.req;
      return `
        <div class="sticker-card ${unlocked ? 'unlocked' : 'locked'}">
          <span class="sticker-emoji">${s.emoji}</span>
          <div class="sticker-name">${s.name}</div>
          <div class="sticker-req">${unlocked ? '✨ 已解鎖 Unlocked!' : `需要 ⭐ ${s.req}`}</div>
        </div>
      `;
    }).join('');
  }

  // ---- Render Mistake Notebook ----
  function renderMistakes() {
    const list = document.getElementById('mistakes-list');
    if (state.mistakes.length === 0) {
      list.innerHTML = `<div class="empty-state">🎉 太好啦！錯題本而家係空嘅，繼續加油！</div>`;
      return;
    }
    list.innerHTML = state.mistakes.slice().reverse().map(m => {
      const ch = window.SYLLABUS.find(c => c.id === m.chapterId);
      return `
        <div class="mistake-item">
          <div class="mistake-top">
            <span class="q-chapter-pill">${ch ? `${ch.book} Ch.${ch.ch} ${ch.titleEn}` : m.chapterId}</span>
            <span class="q-badge">${m.badge || ''}</span>
          </div>
          <div class="mistake-q">${m.prompt} ${m.mathDisplay ? `<strong>(${m.mathDisplay})</strong>` : ''}</div>
          <div class="mistake-ans-row">
            <span class="ans-wrong-tag">❌ 你的答案：${m.userAnswer}</span>
            <span class="ans-right-tag">✅ 正確答案：${m.correctAnswer}</span>
          </div>
          <div class="feedback-explain">${formatExplanationHTML(m.explainEn, m.explainZh)}</div>
        </div>
      `;
    }).join('');
  }

  // ---- Non-Repeating Question Generator ----
  function generateUniqueQuestion(chapterId, difficulty = 1) {
    const gen = window.Generators[chapterId];
    if (!gen) throw new Error(`Missing generator for ${chapterId}`);
    let q = null;
    for (let attempt = 0; attempt < 40; attempt++) {
      const candidate = gen(difficulty);
      if (!seenFingerprints.has(candidate.fingerprint)) {
        seenFingerprints.add(candidate.fingerprint);
        q = candidate;
        break;
      }
      q = candidate;
    }
    // Keep Set bounded if she does 1000+ questions
    if (seenFingerprints.size > 600) {
      const first = seenFingerprints.values().next().value;
      seenFingerprints.delete(first);
    }
    saveState();
    return q;
  }

  function updateDiffPillUI() {
    const pill = document.getElementById('btn-diff-pill');
    const meta = DIFF_META[session.difficulty] || DIFF_META[1];
    pill.textContent = meta.label;
    pill.className = `diff-pill ${meta.cls}`;
  }

  // ---- Start Practice / Exam Session ----
  function startSession({ mode, label, chapterPool, examTotal = 15, difficulty = 1 }) {
    session = {
      mode,
      label,
      chapterPool: chapterPool.slice(),
      difficulty: mode === 'exam' ? 2 : difficulty,
      batchAnswered: 0,
      batchCorrect: 0,
      qIndex: 0,
      examTotal,
      examResults: [],
      currentQ: null,
      answered: false,
      selectedOption: null,
      selectedMulti: new Set()
    };

    document.getElementById('practice-mode-label').textContent = label;
    document.getElementById('exam-progress-wrap').style.display = mode === 'exam' ? 'block' : 'none';
    updateDiffPillUI();
    showView('view-practice');
    setMascot(`開始 <strong>${label}</strong>！慢慢計，每完成 10 題仲可以選擇升級挑戰更高難度呀～ 💪`, '🐰');
    loadNextQuestion();
  }

  function loadNextQuestion() {
    session.qIndex++;
    session.answered = false;
    session.selectedOption = null;
    session.selectedMulti = new Set();

    let chapterId;
    if (session.mode === 'exam') {
      chapterId = session.chapterPool[(session.qIndex - 1) % session.chapterPool.length];
      document.getElementById('practice-progress').textContent = `Q ${session.qIndex} / ${session.examTotal}`;
      document.getElementById('exam-progress-fill').style.width = `${((session.qIndex - 1) / session.examTotal) * 100}%`;
    } else {
      chapterId = window.MathsUtils.pick(session.chapterPool);
      document.getElementById('practice-progress').textContent = `第 ${session.qIndex} 題`;
    }

    const q = generateUniqueQuestion(chapterId, session.difficulty);
    session.currentQ = q;
    renderQuestion(q);
  }

  function renderQuestion(q) {
    const ch = window.SYLLABUS.find(c => c.id === q.chapterId);
    document.getElementById('q-chapter-pill').textContent = ch ? `${ch.book} Ch.${ch.ch} • ${ch.titleEn}` : q.chapterId;
    document.getElementById('q-badge').textContent = q.badge || 'Practice';
    document.getElementById('q-prompt').innerHTML = q.prompt;

    const mathEl = document.getElementById('q-math');
    if (q.mathDisplay) {
      mathEl.style.display = 'block';
      mathEl.textContent = q.mathDisplay;
    } else {
      mathEl.style.display = 'none';
    }

    const diagEl = document.getElementById('q-diagram');
    if (q.diagram) {
      diagEl.style.display = 'block';
      diagEl.innerHTML = window.DiagramRenderer.render(q.diagram);
    } else {
      diagEl.style.display = 'none';
      diagEl.innerHTML = '';
    }

    // Build Input Area
    const inputArea = document.getElementById('q-input-area');
    inputArea.innerHTML = '';

    if (q.type === 'number') {
      inputArea.innerHTML = `
        <div class="num-input-wrap">
          <input type="number" inputmode="numeric" id="ans-num" class="num-input" placeholder="輸入答案..." autocomplete="off" />
          ${q.unit ? `<span class="input-unit">${q.unit}</span>` : ''}
        </div>
      `;
      setTimeout(() => {
        const inp = document.getElementById('ans-num');
        if (inp) inp.focus();
      }, 60);
    } else if (q.type === 'division-qr') {
      inputArea.innerHTML = `
        <div class="num-input-wrap">
          <input type="number" inputmode="numeric" id="ans-q" class="num-input small" placeholder="商 Q" autocomplete="off" />
          <span class="qr-dots">...</span>
          <input type="number" inputmode="numeric" id="ans-r" class="num-input small" placeholder="餘數 R" autocomplete="off" />
        </div>
      `;
      setTimeout(() => {
        const inp = document.getElementById('ans-q');
        if (inp) inp.focus();
      }, 60);
    } else if (q.type === 'mcq' || q.type === 'truefalse') {
      const grid = document.createElement('div');
      grid.className = 'options-grid';
      q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'opt-btn';
        btn.dataset.value = opt;
        btn.textContent = opt === 'True' ? '✅ True (正確)' : opt === 'False' ? '❌ False (錯誤)' : opt;
        btn.addEventListener('click', () => {
          if (session.answered) return;
          grid.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          session.selectedOption = opt;
        });
        grid.appendChild(btn);
      });
      inputArea.appendChild(grid);
    } else if (q.type === 'multiselect') {
      const hint = document.createElement('div');
      hint.className = 'multiselect-hint';
      hint.textContent = '👆 可以揀多過一個答案，揀完按「核對答案」(Tap all that apply)';
      inputArea.appendChild(hint);

      const wrap = document.createElement('div');
      wrap.className = 'options-chips';
      q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'opt-btn chip-btn';
        btn.dataset.value = opt;
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          if (session.answered) return;
          if (session.selectedMulti.has(opt)) {
            session.selectedMulti.delete(opt);
            btn.classList.remove('selected');
          } else {
            session.selectedMulti.add(opt);
            btn.classList.add('selected');
          }
        });
        wrap.appendChild(btn);
      });
      inputArea.appendChild(wrap);
    }

    // Reset buttons & feedback
    document.getElementById('btn-submit').style.display = 'inline-block';
    document.getElementById('btn-skip').style.display = 'inline-block';
    document.getElementById('btn-next').style.display = 'none';
    document.getElementById('feedback-box').style.display = 'none';
  }

  function formatExplanationHTML(en, zh) {
    let html = '';
    if (state.langMode === 'both' || state.langMode === 'en') {
      html += `<div class="explain-block"><span class="explain-lang-tag">English Step-by-Step</span><div>${en}</div></div>`;
    }
    if (state.langMode === 'both' || state.langMode === 'zh') {
      html += `<div class="explain-block"><span class="explain-lang-tag zh">中文解題步驟</span><div>${zh}</div></div>`;
    }
    return html;
  }

  function checkAnswer() {
    if (session.answered) return;
    const q = session.currentQ;
    let isCorrect = false;
    let userRaw = null;
    let userDisplay = '';
    let correctDisplay = '';

    if (q.type === 'number') {
      const val = document.getElementById('ans-num').value.trim();
      if (val === '') {
        setMascot('未輸入答案呀！打咗數字再按核對啦～ ✏️', '🐰', true);
        return;
      }
      userRaw = Number(val);
      userDisplay = val;
      correctDisplay = String(q.answer);
      isCorrect = userRaw === Number(q.answer);
      document.getElementById('ans-num').disabled = true;
    } else if (q.type === 'division-qr') {
      const qv = document.getElementById('ans-q').value.trim();
      const rv = document.getElementById('ans-r').value.trim();
      if (qv === '' || rv === '') {
        setMascot('商 (Q) 同 餘數 (R) 兩個格都要填呀！✏️', '🐰', true);
        return;
      }
      userRaw = { q: Number(qv), r: Number(rv) };
      userDisplay = `${qv} ... ${rv}`;
      correctDisplay = `${q.answer.q} ... ${q.answer.r}`;
      isCorrect = userRaw.q === q.answer.q && userRaw.r === q.answer.r;
      document.getElementById('ans-q').disabled = true;
      document.getElementById('ans-r').disabled = true;
    } else if (q.type === 'mcq' || q.type === 'truefalse') {
      if (session.selectedOption === null) {
        setMascot('請先揀一個選項再按核對呀！👆', '🐰', true);
        return;
      }
      userRaw = session.selectedOption;
      userDisplay = session.selectedOption;
      correctDisplay = String(q.answer);
      isCorrect = userDisplay === correctDisplay;
      document.querySelectorAll('#q-input-area .opt-btn').forEach(btn => {
        btn.disabled = true;
        if (btn.dataset.value === correctDisplay) btn.classList.add('correct');
        else if (btn.dataset.value === userDisplay && !isCorrect) btn.classList.add('wrong');
      });
    } else if (q.type === 'multiselect') {
      if (session.selectedMulti.size === 0) {
        setMascot('請至少揀一個答案再按核對呀！👆', '🐰', true);
        return;
      }
      const smartSort = (a, b) => (!isNaN(a) && !isNaN(b) ? Number(a) - Number(b) : String(a).localeCompare(String(b)));
      const chosen = Array.from(session.selectedMulti).sort(smartSort);
      const expected = q.answer.slice().sort(smartSort);
      userRaw = chosen;
      userDisplay = chosen.join(', ');
      correctDisplay = expected.join(', ');
      isCorrect = chosen.length === expected.length && chosen.every((v, i) => v === expected[i]);
      const expSet = new Set(expected);
      document.querySelectorAll('#q-input-area .opt-btn').forEach(btn => {
        btn.disabled = true;
        const val = btn.dataset.value;
        if (expSet.has(val)) btn.classList.add('correct');
        else if (session.selectedMulti.has(val)) btn.classList.add('wrong');
      });
    }

    session.answered = true;

    // Update Chapter Stats
    if (!state.chapterStats[q.chapterId]) {
      state.chapterStats[q.chapterId] = { attempted: 0, correct: 0 };
    }
    state.chapterStats[q.chapterId].attempted++;

    // Track 10-question batch progress for KooBits-style level-up prompt
    if (session.mode !== 'exam') {
      session.batchAnswered++;
      if (isCorrect) session.batchCorrect++;
    }

    // Record Exam Result
    if (session.mode === 'exam') {
      session.examResults.push({ chapterId: q.chapterId, correct: isCorrect });
    }

    const fbBox = document.getElementById('feedback-box');
    const fbHead = document.getElementById('feedback-header');
    const fbDiag = document.getElementById('feedback-diagnosis');
    const fbExp = document.getElementById('feedback-explain');

    fbBox.style.display = 'block';
    fbBox.className = `feedback-box ${isCorrect ? 'is-correct' : 'is-wrong'}`;

    if (isCorrect) {
      state.chapterStats[q.chapterId].correct++;
      state.streak++;
      const prevUnlocked = STICKERS.filter(s => state.stars >= s.req).length;
      const baseStars = (DIFF_META[session.difficulty] || DIFF_META[1]).stars;
      const earned = baseStars + (state.streak >= 5 ? 1 : 0);
      state.stars += earned;
      const nowUnlocked = STICKERS.filter(s => state.stars >= s.req).length;

      playTone('correct');
      launchConfetti();

      fbHead.innerHTML = `🎉 答啱咗！Correct! <span style="font-size:0.9rem; font-weight:700;">(+${earned} ⭐${state.streak >= 3 ? ` • 🔥 ${state.streak} 連勝!` : ''})</span>`;
      fbDiag.style.display = 'none';
      fbExp.innerHTML = formatExplanationHTML(q.explainEn, q.explainZh);

      if (nowUnlocked > prevUnlocked) {
        const newSticker = STICKERS[nowUnlocked - 1];
        setMascot(`嘩！！你解鎖咗新貼紙 <strong>${newSticker.emoji} ${newSticker.name}</strong>！快啲去貼紙簿睇下！`, '🎉', true);
      } else {
        setMascot(window.MathsUtils.pick(CHEER_CORRECT), '🥳', true);
      }
    } else {
      state.streak = 0;
      playTone('wrong');

      fbHead.innerHTML = `💡 答錯咗少少～ 正確答案係：<strong>${correctDisplay}</strong>`;
      const diagMsg = typeof q.diagnose === 'function' ? q.diagnose(userRaw) : null;
      if (diagMsg) {
        fbDiag.style.display = 'block';
        fbDiag.innerHTML = `🔍 <strong>點解會答錯？</strong> ${diagMsg}`;
      } else {
        fbDiag.style.display = 'none';
      }
      fbExp.innerHTML = formatExplanationHTML(q.explainEn, q.explainZh);
      setMascot(window.MathsUtils.pick(CHEER_WRONG), '🐰', true);

      // Save to Mistake Notebook (keep last 40)
      state.mistakes.push({
        chapterId: q.chapterId,
        badge: q.badge,
        prompt: q.prompt,
        mathDisplay: q.mathDisplay || '',
        userAnswer: userDisplay,
        correctAnswer: correctDisplay,
        explainEn: q.explainEn,
        explainZh: q.explainZh
      });
      if (state.mistakes.length > 40) state.mistakes.shift();
    }

    saveState();
    updateStatsUI();

    document.getElementById('btn-submit').style.display = 'none';
    document.getElementById('btn-skip').style.display = 'none';
    const nextBtn = document.getElementById('btn-next');
    nextBtn.style.display = 'inline-block';
    if (session.mode === 'exam' && session.qIndex >= session.examTotal) {
      nextBtn.textContent = '📊 查看成績單 View Exam Report';
    } else if (session.mode !== 'exam' && session.batchAnswered >= 10) {
      nextBtn.textContent = '🌟 完成 10 題！選擇下一步 →';
    } else {
      nextBtn.textContent = '下一題 Next Question →';
    }
  }

  function skipQuestion() {
    if (session.answered) return;
    if (session.mode === 'exam') {
      session.examResults.push({ chapterId: session.currentQ.chapterId, correct: false });
      if (session.qIndex >= session.examTotal) {
        showExamReport();
        return;
      }
    }
    setMascot('跳過咗呢題，即刻換一條新題俾你！⏭️', '🐰');
    loadNextQuestion();
  }

  function showLevelUpModal() {
    const modal = document.getElementById('levelup-modal');
    const pct = Math.round((session.batchCorrect / Math.max(1, session.batchAnswered)) * 100);
    const curLv = session.difficulty;
    const goBtn = document.getElementById('btn-levelup-go');
    const stayBtn = document.getElementById('btn-levelup-stay');

    document.getElementById('levelup-stats').textContent = `剛剛 10 題答啱 ${session.batchCorrect} / 10 題（${pct}%）`;

    if (curLv < 3) {
      const nextLv = curLv + 1;
      const nextMeta = DIFF_META[nextLv];
      document.getElementById('levelup-medal').textContent = pct >= 70 ? '🚀' : '🌟';
      document.getElementById('levelup-title').textContent = pct >= 70 ? `好犀利！準備好升級去 Lv.${nextLv} 未？` : `完成咗 10 題練習！`;
      document.getElementById('levelup-desc').innerHTML =
        `下一級係 <strong>${nextMeta.label}（${nextMeta.desc}）</strong>，答啱每題可以賺 <strong>+${nextMeta.stars} ⭐</strong>！<br>你想升級挑戰更高難度＋更多陷阱，定係留喺 ${DIFF_META[curLv].label} 繼續操穩？`;
      goBtn.textContent = `🚀 升級挑戰 ${nextMeta.label} (+${nextMeta.stars} ⭐/題)`;
      stayBtn.textContent = `🛡️ 留喺 ${DIFF_META[curLv].label} 繼續操練`;
    } else {
      document.getElementById('levelup-medal').textContent = '👑';
      document.getElementById('levelup-title').textContent = `德望挑戰王！完成 10 題 Lv.3！`;
      document.getElementById('levelup-desc').innerHTML =
        `你已經喺最高難度 <strong>👑 Lv.3 挑戰王</strong>（每題 +3 ⭐）！想繼續征服 Lv.3 陷阱題，定係轉返 Lv.2 輕鬆操下？`;
      goBtn.textContent = `👑 繼續挑戰 Lv.3 最高難度 (+3 ⭐/題)`;
      stayBtn.textContent = `🔥 轉返 Lv.2 進階操練`;
    }
    modal.style.display = 'flex';
  }

  function handleNext() {
    if (session.mode === 'exam' && session.qIndex >= session.examTotal) {
      showExamReport();
    } else if (session.mode !== 'exam' && session.batchAnswered >= 10) {
      showLevelUpModal();
    } else {
      loadNextQuestion();
    }
  }

  function showExamReport() {
    document.getElementById('exam-progress-fill').style.width = '100%';
    const total = session.examResults.length;
    const correct = session.examResults.filter(r => r.correct).length;
    const pct = Math.round((correct / total) * 100);

    let medal = '🌟', comment = '繼續操多幾次，好快就 100 分！';
    if (pct >= 90) { medal = '👑'; comment = '超級犀利！完全係 A+ 考試水平！德望數學小天后！'; launchConfetti(); }
    else if (pct >= 75) { medal = '🏆'; comment = '好叻呀！已經掌握得好好，睇返錯題就更完美！'; }
    else if (pct >= 60) { medal = '🎀'; comment = '唔錯喎！去錯題本重溫下唔熟嘅單元，一定進步得好快！'; }

    document.getElementById('report-medal').textContent = medal;
    document.getElementById('report-score').textContent = `${correct} / ${total} (${pct}%)`;
    document.getElementById('report-comment').textContent = comment;

    const byCh = {};
    session.examResults.forEach(r => {
      if (!byCh[r.chapterId]) byCh[r.chapterId] = { ok: 0, tot: 0 };
      byCh[r.chapterId].tot++;
      if (r.correct) byCh[r.chapterId].ok++;
    });

    const bd = document.getElementById('report-breakdown');
    bd.innerHTML = Object.entries(byCh).map(([cid, s]) => {
      const ch = window.SYLLABUS.find(c => c.id === cid);
      const okAll = s.ok === s.tot;
      return `<div class="report-row">
        <span>${ch ? `${ch.book} Ch.${ch.ch} ${ch.titleZh}` : cid}</span>
        <span style="color:${okAll ? '#059669' : '#e11d48'}">${okAll ? '✅' : '⚠️'} ${s.ok}/${s.tot}</span>
      </div>`;
    }).join('');

    setMascot(`模擬考試完成！你攞到 <strong>${pct}%</strong>！${medal}`, '🎉', true);
    showView('view-report');
  }

  // ---- Event Listeners ----
  function init() {
    updateStatsUI();
    renderChapters();

    document.getElementById('btn-go-home').addEventListener('click', () => switchTab('chapters'));
    document.getElementById('btn-exit-practice').addEventListener('click', () => switchTab('chapters'));

    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('btn-sound').addEventListener('click', () => {
      state.soundOn = !state.soundOn;
      saveState();
      updateStatsUI();
    });

    document.getElementById('btn-lang').addEventListener('click', () => {
      const order = ['both', 'en', 'zh'];
      state.langMode = order[(order.indexOf(state.langMode) + 1) % order.length];
      saveState();
      updateStatsUI();
      if (session.answered && session.currentQ) {
        document.getElementById('feedback-explain').innerHTML =
          formatExplanationHTML(session.currentQ.explainEn, session.currentQ.explainZh);
      }
    });

    // Mode Buttons
    document.getElementById('btn-start-endless').addEventListener('click', () => {
      startSession({
        mode: 'mix',
        label: '🚀 全範圍無限綜合操數 (4A & 4B)',
        chapterPool: window.SYLLABUS.map(c => c.id)
      });
    });

    document.getElementById('btn-start-exam').addEventListener('click', () => {
      const shuffled = window.MathsUtils.shuffle(window.SYLLABUS.map(c => c.id));
      startSession({
        mode: 'exam',
        label: '🏆 模擬考試 Mock Exam (15 題)',
        chapterPool: shuffled,
        examTotal: 15
      });
    });

    document.getElementById('btn-mix-4a').addEventListener('click', () => {
      startSession({
        mode: 'mix',
        label: '🎲 Book 4A 綜合練習 (Ch. 1–10)',
        chapterPool: window.SYLLABUS.filter(c => c.book === '4A').map(c => c.id)
      });
    });

    document.getElementById('btn-mix-4b').addEventListener('click', () => {
      startSession({
        mode: 'mix',
        label: '🎲 Book 4B 綜合練習 (Ch. 12–19)',
        chapterPool: window.SYLLABUS.filter(c => c.book === '4B').map(c => c.id)
      });
    });

    // Practice Actions
    document.getElementById('btn-submit').addEventListener('click', checkAnswer);
    document.getElementById('btn-skip').addEventListener('click', skipQuestion);
    document.getElementById('btn-next').addEventListener('click', handleNext);

    // Difficulty Pill manual toggle
    document.getElementById('btn-diff-pill').addEventListener('click', () => {
      if (session.mode === 'exam') return;
      session.difficulty = session.difficulty >= 3 ? 1 : session.difficulty + 1;
      session.batchAnswered = 0;
      session.batchCorrect = 0;
      updateDiffPillUI();
      const meta = DIFF_META[session.difficulty];
      setMascot(`已切換去 <strong>${meta.label}（${meta.desc}）</strong>，答啱每題 +${meta.stars} ⭐！即刻出一條新題！`, '🚀', true);
      loadNextQuestion();
    });

    // Level-Up Modal choices
    document.getElementById('btn-levelup-go').addEventListener('click', () => {
      if (session.difficulty < 3) session.difficulty++;
      session.batchAnswered = 0;
      session.batchCorrect = 0;
      document.getElementById('levelup-modal').style.display = 'none';
      updateDiffPillUI();
      const meta = DIFF_META[session.difficulty];
      launchConfetti();
      setMascot(`🎉 升級成功！歡迎嚟到 <strong>${meta.label}</strong>（每題 +${meta.stars} ⭐），小心陷阱題呀！`, '🔥', true);
      loadNextQuestion();
    });

    document.getElementById('btn-levelup-stay').addEventListener('click', () => {
      if (session.difficulty === 3) session.difficulty = 2;
      session.batchAnswered = 0;
      session.batchCorrect = 0;
      document.getElementById('levelup-modal').style.display = 'none';
      updateDiffPillUI();
      setMascot(`好！留喺 <strong>${DIFF_META[session.difficulty].label}</strong> 繼續操穩佢！💪`, '🐰');
      loadNextQuestion();
    });

    // Keyboard Enter shortcut
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      if (!document.getElementById('view-practice').classList.contains('active')) return;
      e.preventDefault();
      if (!session.answered) checkAnswer();
      else handleNext();
    });

    // Mistakes Actions
    document.getElementById('btn-practice-weak').addEventListener('click', () => {
      if (state.mistakes.length === 0) {
        setMascot('你暫時無錯題喎！不如直接玩全範圍無限操數？🚀', '🐰', true);
        return;
      }
      const weakIds = Array.from(new Set(state.mistakes.map(m => m.chapterId)));
      startSession({
        mode: 'mix',
        label: '🎯 弱項單元重溫練習',
        chapterPool: weakIds
      });
    });

    document.getElementById('btn-clear-mistakes').addEventListener('click', () => {
      state.mistakes = [];
      saveState();
      updateStatsUI();
      renderMistakes();
    });

    // Report Actions
    document.getElementById('btn-report-retry').addEventListener('click', () => {
      const shuffled = window.MathsUtils.shuffle(window.SYLLABUS.map(c => c.id));
      startSession({
        mode: 'exam',
        label: '🏆 模擬考試 Mock Exam (15 題)',
        chapterPool: shuffled,
        examTotal: 15
      });
    });
    document.getElementById('btn-report-mistakes').addEventListener('click', () => switchTab('mistakes'));
    document.getElementById('btn-report-home').addEventListener('click', () => switchTab('chapters'));
  }

  document.addEventListener('DOMContentLoaded', init);
})();
