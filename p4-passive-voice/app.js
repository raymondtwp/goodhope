// Starlight Grammar - P.4 Passive Voice Interactive App Controller

(function () {
  const DATA = window.PASSIVE_DATA;
  const ENGINE = window.PASSIVE_ENGINE;
  const STATE_KEY = 'p4_passive_state_v1';

  const DEFAULT_STATE = {
    stars: 0,
    streak: 0,
    bestStreak: 0,
    totalCorrect: 0,
    noByCorrect: 0,
    storiesCompleted: 0,
    detectiveCorrect: 0,
    quizBest: 0,
    showZh: true,
    soundOn: true,
    unlockedStickers: [],
    unlockedBadges: [],
    mistakes: [],
    skills: {
      no_by: { right: 0, total: 0 },
      object_id: { right: 0, total: 0 },
      phrasal: { right: 0, total: 0 },
      double_obj: { right: 0, total: 0 },
      verb_forms: { right: 0, total: 0 },
      capitalization: { right: 0, total: 0 }
    }
  };

  let state = loadState();
  let currentTab = 'home';
  let session = null; // { mode, isMix, total, index, starsEarned, correctCount, currentQ, answered, builderSelected }
  let activeQuiz = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...DEFAULT_STATE,
          ...parsed,
          skills: { ...DEFAULT_STATE.skills, ...(parsed.skills || {}) }
        };
      }
    } catch (e) { /* ignore */ }
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function saveState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch (e) { /* ignore */ }
  }

  // =========================================================================
  // SOUND SYNTHESIZER (Web Audio API - zero external files!)
  // =========================================================================
  let audioCtx = null;
  function playTone(freqs, duration = 0.14, type = 'sine') {
    if (!state.soundOn) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      freqs.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.value = f;
        const start = audioCtx.currentTime + idx * 0.08;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.14, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + duration + 0.02);
      });
    } catch (e) { /* ignore */ }
  }

  const SFX = {
    correct: () => playTone([523.25, 659.25, 783.99], 0.16, 'triangle'),
    wrong: () => playTone([260, 210], 0.18, 'sine'),
    fanfare: () => playTone([523.25, 659.25, 783.99, 1046.5], 0.22, 'triangle'),
    tap: () => playTone([440], 0.05, 'sine')
  };

  // =========================================================================
  // CONFETTI BURST
  // =========================================================================
  function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#7C5CFA', '#FF6B8B', '#24B47E', '#FFB020', '#38BDF8'];
    const particles = Array.from({ length: 70 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 12,
      vy: -Math.random() * 10 - 4,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.3,
      life: 75
    }));

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach(p => {
        if (p.life <= 0) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        p.rot += p.vrot;
        p.life--;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.life / 75);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });
      if (alive) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(frame);
  }

  // =========================================================================
  // HELPERS & BADGE CHECKS
  // =========================================================================
  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function hintText(q) {
    if (state.showZh && q.hintZh) {
      return `${q.hintEn}<br/><span style="color:#7C5CFA;">💡 ${q.hintZh}</span>`;
    }
    return q.hintEn || '';
  }

  function recordSkill(tag, isRight) {
    if (!tag || !state.skills[tag]) return;
    state.skills[tag].total++;
    if (isRight) state.skills[tag].right++;
  }

  function awardCorrect(starsAmt, skillTag, extra = {}) {
    state.stars += starsAmt;
    state.streak++;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    state.totalCorrect++;
    if (extra.isNoByPassive) state.noByCorrect++;
    if (extra.isDetective) state.detectiveCorrect++;
    recordSkill(skillTag, true);
    checkBadges();
    saveState();
    updateTopBar();
  }

  function recordWrong(skillTag, mistakeObj) {
    state.streak = 0;
    recordSkill(skillTag, false);
    if (mistakeObj) {
      const exists = state.mistakes.some(m => m.prompt === mistakeObj.prompt && m.answer === mistakeObj.answer);
      if (!exists) {
        state.mistakes.unshift({ ...mistakeObj, id: Date.now() + Math.random() });
        if (state.mistakes.length > 40) state.mistakes.pop();
      }
    }
    saveState();
    updateTopBar();
  }

  function checkBadges() {
    const unlock = (id) => {
      if (!state.unlockedBadges.includes(id)) {
        state.unlockedBadges.push(id);
        SFX.fanfare();
        launchConfetti();
      }
    };
    if (state.totalCorrect >= 5) unlock('first_win');
    if (state.bestStreak >= 5) unlock('streak_5');
    if (state.bestStreak >= 10) unlock('streak_10');
    if (state.noByCorrect >= 5) unlock('no_by_ninja');
    if (state.storiesCompleted >= 3) unlock('story_hero');
    if (state.quizBest >= 8) unlock('quiz_ace');
    if (state.detectiveCorrect >= 5) unlock('detective');
    if (state.unlockedStickers.length >= 4) unlock('collector');
  }

  // =========================================================================
  // TOP BAR & NAVIGATION
  // =========================================================================
  function updateTopBar() {
    document.getElementById('starCount').textContent = state.stars;
    document.getElementById('streakCount').textContent = state.streak;
    document.getElementById('langLabel').textContent = state.showZh ? '中文提示：開' : 'EN Only';
    document.getElementById('soundLabel').textContent = state.soundOn ? '🔊' : '🔇';

    const badge = document.getElementById('mistakeBadge');
    if (state.mistakes.length > 0) {
      badge.textContent = state.mistakes.length;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }

    const poolBadge = document.getElementById('poolBadge');
    if (poolBadge) {
      poolBadge.textContent = `✨ ${ENGINE.getTotalPoolEstimate().toLocaleString()}+ unique questions · ${ENGINE.getSeenCount()} practised`;
    }
  }

  function switchTab(tab) {
    currentTab = tab;
    const views = ['home', 'arena', 'quiz', 'cheatsheet', 'mistakes', 'garden'];
    views.forEach(v => {
      const el = document.getElementById('view-' + v);
      if (el) el.classList.toggle('hidden', v !== tab);
    });

    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });

    const nav = document.getElementById('mainNav');
    nav.classList.toggle('hidden', tab === 'arena');

    if (tab === 'home') renderSkills();
    if (tab === 'quiz' && !activeQuiz) startNewMockQuiz();
    if (tab === 'mistakes') renderMistakes();
    if (tab === 'garden') renderGarden();
    updateTopBar();
  }

  // =========================================================================
  // SKILL DASHBOARD
  // =========================================================================
  const SKILL_META = [
    { key: 'no_by', name: '🥷 Hidden Passive (No "by")', zh: '無 "by" 被動句' },
    { key: 'object_id', name: '🎯 Direct Object vs Place', zh: '搵對主語（唔揀地點）' },
    { key: 'phrasal', name: '🔗 Phrasal Verbs (pick up)', zh: '短語動詞' },
    { key: 'double_obj', name: '🎁 Double Objects (tell/give)', zh: '雙受詞句子' },
    { key: 'verb_forms', name: '✍️ Past Participles', zh: '過去分詞串字' },
    { key: 'capitalization', name: '🔠 Capital Letters (Mum/Dad)', zh: '大楷專有名詞' }
  ];

  function renderSkills() {
    const grid = document.getElementById('skillsGrid');
    if (!grid) return;
    grid.innerHTML = SKILL_META.map(sm => {
      const st = state.skills[sm.key] || { right: 0, total: 0 };
      const pct = st.total > 0 ? Math.round((st.right / st.total) * 100) : 0;
      const label = state.showZh ? `${sm.name} <span style="color:var(--ink-soft);font-weight:700;">(${sm.zh})</span>` : sm.name;
      return `
        <div class="skill-item">
          <div class="skill-label">
            <span>${label}</span>
            <span>${st.total > 0 ? pct + '%' : 'New'}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  // =========================================================================
  // PRACTICE ARENA (6 MODES + ADVENTURE MIX)
  // =========================================================================
  const MODE_TITLES = {
    'mix': '🎲 Adventure Mix',
    'voice-radar': '⚡ Voice Radar',
    'builder': '🧩 Sentence Builder',
    'rewrite': '✍️ Rewrite Challenge',
    'story': '📖 Story Cloze Mission',
    'detective': '🔍 Mistake Detective',
    'verb-ninja': '🥷 Verb Ninja Blitz'
  };

  const MIX_ROTATION = ['voice-radar', 'builder', 'detective', 'verb-ninja', 'rewrite', 'voice-radar', 'builder', 'rewrite'];

  function startPractice(mode) {
    const isStory = mode === 'story';
    session = {
      mode,
      isMix: mode === 'mix',
      total: isStory ? 1 : 8,
      index: 0,
      starsEarned: 0,
      correctCount: 0,
      currentQ: null,
      answered: false,
      builderSelected: []
    };
    switchTab('arena');
    nextQuestion();
  }

  function nextQuestion() {
    if (session.index >= session.total) {
      renderSessionSummary();
      return;
    }

    const activeMode = session.isMix ? MIX_ROTATION[session.index % MIX_ROTATION.length] : session.mode;
    let q = null;
    if (activeMode === 'voice-radar') q = ENGINE.generateVoiceRadarQuestion();
    else if (activeMode === 'builder') q = ENGINE.generateBuilderQuestion();
    else if (activeMode === 'rewrite') q = ENGINE.generateRewriteQuestion();
    else if (activeMode === 'story') q = ENGINE.generateStoryPassage();
    else if (activeMode === 'detective') q = ENGINE.generateDetectiveQuestion();
    else if (activeMode === 'verb-ninja') q = ENGINE.generateVerbNinjaQuestion();

    session.currentQ = q;
    session.answered = false;
    session.builderSelected = [];

    document.getElementById('arenaModeTitle').textContent = MODE_TITLES[session.mode] || 'Practice';
    document.getElementById('arenaStepText').textContent = session.mode === 'story' ? 'Story Mission' : `${session.index + 1} / ${session.total}`;
    document.getElementById('arenaProgressFill').style.width = `${Math.round(((session.index + 1) / session.total) * 100)}%`;
    document.getElementById('sessionStars').textContent = session.starsEarned;

    renderQuestion(q);
  }

  function renderQuestion(q) {
    const stage = document.getElementById('questionStage');

    if (q.mode === 'voice-radar') {
      stage.innerHTML = `
        <div class="q-meta">
          <span class="q-badge">⚡ Voice Radar · Active or Passive?</span>
          <button class="btn-fun btn-ghost" id="hintBtn" style="padding:6px 12px;font-size:0.85rem;">💡 Clue</button>
        </div>
        <div class="q-prompt">Choose the correct form (Simple Present or Simple Past · Active or Passive):</div>
        <div class="sentence-box">
          ${esc(q.before)} <span class="blank-slot" id="radarBlank">______</span> <span class="verb-hint-tag">(${esc(q.verb)})</span> ${esc(q.after)}
        </div>
        <div class="options-grid" id="optionsBox">
          ${q.options.map(opt => `<button class="opt-btn" data-val="${esc(opt)}">${esc(opt)}</button>`).join('')}
        </div>
        <div id="feedbackArea"></div>
      `;

      document.getElementById('hintBtn').onclick = () => showHintBox(q);
      stage.querySelectorAll('.opt-btn').forEach(btn => {
        btn.onclick = () => {
          if (session.answered) return;
          session.answered = true;
          const chosen = btn.dataset.val;
          const ok = chosen === q.answer;
          document.getElementById('radarBlank').textContent = q.answer;
          stage.querySelectorAll('.opt-btn').forEach(b => {
            b.disabled = true;
            if (b.dataset.val === q.answer) b.classList.add('correct');
            else if (b === btn && !ok) b.classList.add('wrong');
          });
          handleResult(ok, 5, q, {
            prompt: `${q.before} ___ (${q.verb}) ${q.after}`,
            answer: q.answer,
            tip: q.hintZh || q.hintEn
          });
        };
      });
      return;
    }

    if (q.mode === 'builder') {
      stage.innerHTML = `
        <div class="q-meta">
          <span class="q-badge">🧩 Sentence Builder · Tap the Tiles!</span>
          <button class="btn-fun btn-ghost" id="hintBtn" style="padding:6px 12px;font-size:0.85rem;">💡 Clue</button>
        </div>
        <div class="q-prompt">Change this sentence into <strong>Passive Voice</strong> by tapping tiles in order (watch out for 2 trap tiles!):</div>
        <div class="sentence-box">${esc(q.active)}</div>
        <div class="builder-zone" id="builderZone"><span class="builder-placeholder">Tap word tiles below to build your passive sentence...</span></div>
        <div class="tiles-tray" id="tilesTray">
          ${q.allTiles.map((t, i) => `<button class="tile-chip" data-idx="${i}" data-text="${esc(t)}">${esc(t)}</button>`).join('')}
        </div>
        <div class="action-row">
          <button class="btn-fun btn-primary" id="checkBuilderBtn">✅ Check Sentence</button>
          <button class="btn-fun btn-ghost" id="clearBuilderBtn">↩️ Clear</button>
        </div>
        <div id="feedbackArea"></div>
      `;

      document.getElementById('hintBtn').onclick = () => showHintBox(q);

      const renderBuilderZone = () => {
        const zone = document.getElementById('builderZone');
        if (session.builderSelected.length === 0) {
          zone.innerHTML = '<span class="builder-placeholder">Tap word tiles below to build your passive sentence...</span>';
        } else {
          zone.innerHTML = session.builderSelected.map((item, pos) =>
            `<button class="tile-chip selected" data-pos="${pos}">${esc(item.text)}</button>`
          ).join('') + '<span style="font-weight:800;font-size:1.2rem;margin-left:4px;">.</span>';

          zone.querySelectorAll('.tile-chip').forEach(chip => {
            chip.onclick = () => {
              if (session.answered) return;
              SFX.tap();
              const pos = Number(chip.dataset.pos);
              const removed = session.builderSelected.splice(pos, 1)[0];
              const trayBtn = stage.querySelector(`#tilesTray [data-idx="${removed.idx}"]`);
              if (trayBtn) trayBtn.classList.remove('used');
              renderBuilderZone();
            };
          });
        }
      };

      stage.querySelectorAll('#tilesTray .tile-chip').forEach(btn => {
        btn.onclick = () => {
          if (session.answered) return;
          SFX.tap();
          btn.classList.add('used');
          session.builderSelected.push({ idx: btn.dataset.idx, text: btn.dataset.text });
          renderBuilderZone();
        };
      });

      document.getElementById('clearBuilderBtn').onclick = () => {
        if (session.answered) return;
        session.builderSelected = [];
        stage.querySelectorAll('#tilesTray .tile-chip').forEach(b => b.classList.remove('used'));
        renderBuilderZone();
      };

      document.getElementById('checkBuilderBtn').onclick = () => {
        if (session.answered || session.builderSelected.length === 0) return;
        session.answered = true;
        const built = session.builderSelected.map(s => s.text).join(' ') + '.';
        const ok = q.accepted.some(a => a.trim() === built.trim());
        handleResult(ok, 6, q, {
          prompt: `Change to passive: ${q.active}`,
          answer: q.primary,
          tip: q.hintZh || q.hintEn
        }, q.primary);
      };
      return;
    }

    if (q.mode === 'rewrite') {
      stage.innerHTML = `
        <div class="q-meta">
          <span class="q-badge">✍️ Rewrite Challenge · Part A Style</span>
          <button class="btn-fun btn-ghost" id="hintBtn" style="padding:6px 12px;font-size:0.85rem;">💡 Clue</button>
        </div>
        <div class="q-prompt">Change the following sentence into a <strong>passive sentence</strong> (watch capital letters!):</div>
        <div class="sentence-box">${esc(q.active)}</div>
        <input type="text" class="rewrite-input" id="rewriteInput" placeholder="Type the passive sentence here..." autocomplete="off" spellcheck="false" />
        <div class="action-row">
          <button class="btn-fun btn-primary" id="checkRewriteBtn">✅ Check Answer</button>
          <button class="btn-fun btn-ghost" id="showAnsBtn">👀 Reveal Answer</button>
        </div>
        <div id="feedbackArea"></div>
      `;

      const input = document.getElementById('rewriteInput');
      input.focus();
      document.getElementById('hintBtn').onclick = () => showHintBox(q);

      const submit = () => {
        if (session.answered) return;
        const res = ENGINE.evaluateRewrite(input.value, q);
        if (res.kind === 'empty') {
          showCustomFeedback('hint', '✏️', res.msgEn, state.showZh ? res.msgZh : '');
          return;
        }
        // If only capitalization is wrong, let her fix it right away OR learn!
        if (res.kind === 'capitalization') {
          SFX.wrong();
          recordSkill('capitalization', false);
          saveState();
          showCustomFeedback('hint', '🔠', res.msgEn, state.showZh ? res.msgZh : '', 'Fix the capital letter and press Check again!');
          input.focus();
          return;
        }

        session.answered = true;
        input.disabled = true;
        handleResult(res.ok, 8, q, {
          prompt: `Rewrite: ${q.active}`,
          answer: q.primary,
          tip: q.hintZh || q.hintEn
        }, q.accepted.join('  /  '), res.msgEn, res.msgZh);
      };

      document.getElementById('checkRewriteBtn').onclick = submit;
      input.addEventListener('keydown', e => {
        if (e.key === 'Enter') submit();
      });

      document.getElementById('showAnsBtn').onclick = () => {
        if (session.answered) return;
        session.answered = true;
        input.disabled = true;
        handleResult(false, 0, q, {
          prompt: `Rewrite: ${q.active}`,
          answer: q.primary,
          tip: q.hintZh || q.hintEn
        }, q.accepted.join('  /  '));
      };
      return;
    }

    if (q.mode === 'detective') {
      stage.innerHTML = `
        <div class="q-meta">
          <span class="q-badge">🔍 Mistake Detective · ${esc(q.bugLabel)}</span>
          <button class="btn-fun btn-ghost" id="hintBtn" style="padding:6px 12px;font-size:0.85rem;">💡 Clue</button>
        </div>
        <div class="q-prompt">${q.active ? `Active: <strong>${esc(q.active)}</strong><br/>` : ''}A cheeky alien wrote this buggy sentence! Pick the <strong>correct</strong> sentence:</div>
        <div class="sentence-box" style="background:var(--coral-light);border-color:#FFB8CA;">
          👾 "${esc(q.buggySentence)}"
        </div>
        <div class="options-stack" id="optionsBox">
          ${q.options.map(opt => `<button class="opt-btn" data-val="${esc(opt)}">${esc(opt)}</button>`).join('')}
        </div>
        <div id="feedbackArea"></div>
      `;

      document.getElementById('hintBtn').onclick = () => showHintBox(q);
      stage.querySelectorAll('.opt-btn').forEach(btn => {
        btn.onclick = () => {
          if (session.answered) return;
          session.answered = true;
          const ok = btn.dataset.val === q.answer;
          stage.querySelectorAll('.opt-btn').forEach(b => {
            b.disabled = true;
            if (b.dataset.val === q.answer) b.classList.add('correct');
            else if (b === btn && !ok) b.classList.add('wrong');
          });
          handleResult(ok, 6, q, {
            prompt: `Fix bug: ${q.buggySentence}`,
            answer: q.answer,
            tip: q.hintZh || q.hintEn
          }, null, null, null, { isDetective: true });
        };
      });
      return;
    }

    if (q.mode === 'verb-ninja') {
      const isType = q.askType === 'type';
      stage.innerHTML = `
        <div class="q-meta">
          <span class="q-badge">🥷 Verb Ninja · Past Participle</span>
          <button class="btn-fun btn-ghost" id="hintBtn" style="padding:6px 12px;font-size:0.85rem;">💡 Clue</button>
        </div>
        <div class="q-prompt">What is the <strong>Past Participle (p.p.)</strong> used in Passive Voice (<em>is / was + ___</em>)?</div>
        <div class="sentence-box" style="text-align:center;font-size:1.55rem;">
          ${esc(q.verb)} → ${esc(q.past)} → <span class="blank-slot" id="vnBlank">?</span>
        </div>
        ${isType ? `
          <input type="text" class="rewrite-input" id="vnInput" placeholder="Type the past participle..." autocomplete="off" spellcheck="false" style="text-align:center;" />
          <div class="action-row" style="justify-content:center;">
            <button class="btn-fun btn-primary" id="vnCheckBtn">⚡ Strike!</button>
          </div>
        ` : `
          <div class="options-grid" id="optionsBox">
            ${q.options.map(opt => `<button class="opt-btn" style="text-align:center;" data-val="${esc(opt)}">${esc(opt)}</button>`).join('')}
          </div>
        `}
        <div id="feedbackArea"></div>
      `;

      document.getElementById('hintBtn').onclick = () => showHintBox(q);

      if (isType) {
        const inp = document.getElementById('vnInput');
        inp.focus();
        const check = () => {
          if (session.answered) return;
          const val = inp.value.trim().toLowerCase();
          if (!val) return;
          session.answered = true;
          inp.disabled = true;
          const ok = val === q.answer.toLowerCase();
          document.getElementById('vnBlank').textContent = q.answer;
          handleResult(ok, 5, q, {
            prompt: `Past participle of "${q.verb}"`,
            answer: q.answer,
            tip: q.hintEn
          }, q.answer);
        };
        document.getElementById('vnCheckBtn').onclick = check;
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
      } else {
        stage.querySelectorAll('.opt-btn').forEach(btn => {
          btn.onclick = () => {
            if (session.answered) return;
            session.answered = true;
            const ok = btn.dataset.val === q.answer;
            document.getElementById('vnBlank').textContent = q.answer;
            stage.querySelectorAll('.opt-btn').forEach(b => {
              b.disabled = true;
              if (b.dataset.val === q.answer) b.classList.add('correct');
              else if (b === btn && !ok) b.classList.add('wrong');
            });
            handleResult(ok, 4, q, {
              prompt: `Past participle of "${q.verb}"`,
              answer: q.answer,
              tip: q.hintEn
            });
          };
        });
      }
      return;
    }

    if (q.mode === 'story') {
      let blankIdx = 0;
      const blanks = [];
      const htmlSegments = q.segments.map(seg => {
        if (typeof seg === 'string') return esc(seg);
        blankIdx++;
        blanks.push(seg);
        return `
          <span class="cloze-wrap">
            <span class="cloze-num">${blankIdx}.</span>
            <input type="text" class="cloze-input" data-bidx="${blankIdx - 1}" autocomplete="off" spellcheck="false" />
            <span class="cloze-verb">(${esc(seg.verb)})</span>
            <span class="cloze-correction hidden" id="corr-${blankIdx - 1}"></span>
          </span>
        `;
      }).join('');

      stage.innerHTML = `
        <div class="q-meta">
          <span class="q-badge">📖 Story Cloze · ${esc(q.icon)} ${esc(q.title)} (${esc(q.category)})</span>
          <span class="q-badge" style="background:var(--amber-light);color:#8A5200;">Active or Passive · Present or Past</span>
        </div>
        <div class="q-prompt">Complete the story with the given verbs in <strong>Active</strong> or <strong>Passive Voice</strong> (Simple Present or Simple Past):</div>
        <div class="story-card">${htmlSegments}</div>
        <div class="action-row">
          <button class="btn-fun btn-primary" id="checkStoryBtn">✅ Check Story</button>
          <button class="btn-fun btn-ghost" id="storyNextBtn" style="display:none;">📖 Try Another Story →</button>
        </div>
        <div id="feedbackArea"></div>
      `;

      document.getElementById('checkStoryBtn').onclick = () => {
        if (session.answered) return;
        session.answered = true;
        let score = 0;
        const details = [];

        stage.querySelectorAll('.cloze-input').forEach(inp => {
          const i = Number(inp.dataset.bidx);
          const b = blanks[i];
          const ok = ENGINE.evaluateStoryBlank(inp.value, b);
          inp.disabled = true;
          inp.classList.add(ok ? 'ok' : 'bad');
          if (ok) {
            score++;
            recordSkill(b.voice === 'passive' ? 'no_by' : 'verb_forms', true);
          } else {
            const corr = document.getElementById('corr-' + i);
            corr.textContent = '✓ ' + b.answer;
            corr.classList.remove('hidden');
            details.push(`<strong>#${i + 1} (${esc(b.verb)}) → ${esc(b.answer)}</strong>: ${state.showZh ? esc(b.hintZh) : esc(b.hintEn)}`);
            recordWrong(b.voice === 'passive' ? 'no_by' : 'verb_forms', {
              prompt: `${q.title} #${i + 1}: (${b.verb})`,
              answer: b.answer,
              tip: b.hintZh || b.hintEn
            });
          }
        });

        const earned = score * 4;
        state.stars += earned;
        state.storiesCompleted++;
        session.starsEarned += earned;
        checkBadges();
        saveState();
        updateTopBar();
        document.getElementById('sessionStars').textContent = session.starsEarned;

        if (score === blanks.length) {
          SFX.fanfare();
          launchConfetti();
        } else if (score >= blanks.length - 2) {
          SFX.correct();
        } else {
          SFX.wrong();
        }

        document.getElementById('checkStoryBtn').style.display = 'none';
        const nextBtn = document.getElementById('storyNextBtn');
        nextBtn.style.display = 'inline-flex';
        nextBtn.onclick = () => {
          session.index = 0;
          nextQuestion();
        };

        const fb = document.getElementById('feedbackArea');
        fb.innerHTML = `
          <div class="feedback-box ${score >= blanks.length - 1 ? 'feedback-ok' : 'feedback-bad'}">
            <div class="feedback-icon">${score === blanks.length ? '🌟' : '📖'}</div>
            <div class="feedback-body">
              <strong>You scored ${score} / ${blanks.length}! (+${earned} ⭐)</strong>
              ${details.length ? `<div style="margin-top:8px;font-size:0.92rem;line-height:1.6;">${details.join('<br/>')}</div>` : 'Amazing! Every single Active & Passive blank is 100% right!'}
            </div>
          </div>
        `;
      };
    }
  }

  function showHintBox(q) {
    SFX.tap();
    const fb = document.getElementById('feedbackArea');
    if (!fb || session.answered) return;
    fb.innerHTML = `
      <div class="feedback-box feedback-hint">
        <div class="feedback-icon">🦉</div>
        <div class="feedback-body">
          <strong>Mochi's Clue:</strong>
          <div>${hintText(q)}</div>
        </div>
      </div>
    `;
  }

  function showCustomFeedback(type, icon, title, sub, extraNote) {
    const fb = document.getElementById('feedbackArea');
    if (!fb) return;
    fb.innerHTML = `
      <div class="feedback-box feedback-${type}">
        <div class="feedback-icon">${icon}</div>
        <div class="feedback-body">
          <strong>${esc(title)}</strong>
          ${sub ? `<div>${esc(sub)}</div>` : ''}
          ${extraNote ? `<div style="margin-top:6px;font-weight:800;">${esc(extraNote)}</div>` : ''}
        </div>
      </div>
    `;
  }

  function handleResult(ok, starsAmt, q, mistakeObj, revealAnswer, customEn, customZh, extraFlags = {}) {
    if (ok) {
      SFX.correct();
      session.correctCount++;
      session.starsEarned += starsAmt;
      awardCorrect(starsAmt, q.skillTag, { isNoByPassive: q.isNoByPassive, ...extraFlags });
      if (state.streak > 0 && state.streak % 5 === 0) launchConfetti();
    } else {
      SFX.wrong();
      recordWrong(q.skillTag, mistakeObj);
    }

    document.getElementById('sessionStars').textContent = session.starsEarned;
    const fb = document.getElementById('feedbackArea');
    const title = ok
      ? (customEn || `Awesome! +${starsAmt} ⭐`)
      : (customEn || 'Good try! Let’s learn from this one:');
    const zhLine = state.showZh && customZh ? `<div>${esc(customZh)}</div>` : '';

    fb.innerHTML = `
      <div class="feedback-box ${ok ? 'feedback-ok' : 'feedback-bad'}">
        <div class="feedback-icon">${ok ? '🎉' : '🦉'}</div>
        <div class="feedback-body" style="flex:1;">
          <strong>${esc(title)}</strong>
          ${zhLine}
          <div style="margin-top:4px;">${hintText(q)}</div>
          ${!ok && revealAnswer ? `<div class="answer-reveal">✅ ${esc(revealAnswer)}</div>` : ''}
          <div style="margin-top:14px;">
            <button class="btn-fun btn-primary" id="nextQBtn">${session.index + 1 >= session.total ? '🏆 See Results' : 'Next Question →'}</button>
          </div>
        </div>
      </div>
    `;

    const nextBtn = document.getElementById('nextQBtn');
    nextBtn.focus();
    nextBtn.onclick = () => {
      session.index++;
      nextQuestion();
    };
  }

  function renderSessionSummary() {
    SFX.fanfare();
    launchConfetti();
    const stage = document.getElementById('questionStage');
    const pct = Math.round((session.correctCount / session.total) * 100);
    stage.innerHTML = `
      <div style="text-align:center;padding:16px 8px;">
        <div style="font-size:64px;margin-bottom:8px;">${pct >= 80 ? '🏆' : pct >= 50 ? '🌟' : '🌱'}</div>
        <h2 style="font-size:1.7rem;margin-bottom:8px;">Round Complete!</h2>
        <p style="font-size:1.05rem;color:var(--ink-soft);margin-bottom:18px;">
          You got <strong>${session.correctCount} / ${session.total}</strong> correct (${pct}%) and earned <strong>+${session.starsEarned} ⭐ Stars</strong>!
        </p>
        <div class="action-row" style="justify-content:center;">
          <button class="btn-fun btn-primary" id="playAgainBtn">✨ Play Fresh Round (New Qs!)</button>
          <button class="btn-fun btn-amber" id="goGardenBtn">🎀 Visit Sticker Garden</button>
          <button class="btn-fun btn-ghost" id="goHomeBtn">🏠 Choose Another Mode</button>
        </div>
      </div>
    `;
    document.getElementById('playAgainBtn').onclick = () => startPractice(session.mode);
    document.getElementById('goGardenBtn').onclick = () => switchTab('garden');
    document.getElementById('goHomeBtn').onclick = () => switchTab('home');
  }

  // =========================================================================
  // 10-MARK MOCK QUIZ (Good Hope P.4 Worksheet Format!)
  // =========================================================================
  function startNewMockQuiz() {
    activeQuiz = ENGINE.generateMiniQuiz();
    const banner = document.getElementById('quizScoreBanner');
    banner.classList.add('hidden');

    const paper = document.getElementById('quizPaper');
    const partAHtml = activeQuiz.partA.map((q, idx) => `
      <div class="quiz-q-row">
        <label>${idx + 1}. ${esc(q.active)}</label>
        <input type="text" class="rewrite-input quiz-a-inp" data-idx="${idx}" placeholder="Write the passive sentence..." autocomplete="off" spellcheck="false" />
        <div class="hidden" id="quiz-a-fb-${idx}"></div>
      </div>
    `).join('');

    let bIdx = 0;
    const partBBlanks = [];
    const partBHtml = activeQuiz.partB.segments.map(seg => {
      if (typeof seg === 'string') return esc(seg);
      bIdx++;
      partBBlanks.push(seg);
      return `
        <span class="cloze-wrap">
          <span class="cloze-num">${bIdx}.</span>
          <input type="text" class="cloze-input quiz-b-inp" data-bidx="${bIdx - 1}" autocomplete="off" spellcheck="false" />
          <span class="cloze-verb">(${esc(seg.verb)})</span>
          <span class="cloze-correction hidden" id="quiz-b-corr-${bIdx - 1}"></span>
        </span>
      `;
    }).join('');

    activeQuiz.partBBlanks = partBBlanks;

    paper.innerHTML = `
      <div style="text-align:center;margin-bottom:14px;">
        <h3 style="font-size:1.25rem;">Grammar Mini-Quiz · Passive Voice (P.4)</h3>
        <p style="font-size:0.88rem;color:var(--ink-soft);">Freshly generated! Part A (4 marks) + Part B (6 marks) = 10 marks</p>
      </div>

      <h4 class="quiz-part-title">A. Change the following sentences into passive sentences. (4 marks)</h4>
      ${partAHtml}

      <h4 class="quiz-part-title">B. Complete the passage with Active or Passive Voice (Simple Present or Simple Past). (6 marks)</h4>
      <div style="font-weight:800;margin-bottom:8px;">${esc(activeQuiz.partB.icon)} ${esc(activeQuiz.partB.title)}</div>
      <div class="story-card">${partBHtml}</div>

      <div class="action-row" style="justify-content:center;">
        <button class="btn-fun btn-mint" id="submitQuizBtn" style="padding:14px 30px;font-size:1.08rem;">📝 Mark My Quiz!</button>
      </div>
    `;

    document.getElementById('submitQuizBtn').onclick = gradeMockQuiz;
  }

  function gradeMockQuiz() {
    let score = 0;
    const total = activeQuiz.partA.length + activeQuiz.partBBlanks.length;

    // Grade Part A
    document.querySelectorAll('.quiz-a-inp').forEach(inp => {
      const idx = Number(inp.dataset.idx);
      const q = activeQuiz.partA[idx];
      const res = ENGINE.evaluateRewrite(inp.value, q);
      inp.disabled = true;
      const fb = document.getElementById('quiz-a-fb-' + idx);
      fb.classList.remove('hidden');

      if (res.ok) {
        score++;
        inp.style.borderColor = 'var(--mint)';
        inp.style.background = 'var(--mint-light)';
        fb.innerHTML = `<span style="color:#0F6A48;font-weight:800;">✅ Correct! ${esc(res.msgEn)}</span>`;
        recordSkill(q.skillTag, true);
      } else {
        inp.style.borderColor = 'var(--danger)';
        inp.style.background = 'var(--danger-light)';
        fb.innerHTML = `<span style="color:#B91C1C;font-weight:800;">❌ ${esc(res.msgEn)}</span><br/><span style="color:#0F6A48;font-weight:800;">Answer: ${esc(q.primary)}</span>`;
        recordWrong(q.skillTag, { prompt: `Mock Quiz Part A: ${q.active}`, answer: q.primary, tip: q.hintZh || q.hintEn });
      }
    });

    // Grade Part B
    document.querySelectorAll('.quiz-b-inp').forEach(inp => {
      const idx = Number(inp.dataset.bidx);
      const b = activeQuiz.partBBlanks[idx];
      const ok = ENGINE.evaluateStoryBlank(inp.value, b);
      inp.disabled = true;
      inp.classList.add(ok ? 'ok' : 'bad');
      if (ok) {
        score++;
        recordSkill(b.voice === 'passive' ? 'no_by' : 'verb_forms', true);
      } else {
        const corr = document.getElementById('quiz-b-corr-' + idx);
        corr.textContent = '✓ ' + b.answer;
        corr.classList.remove('hidden');
        recordWrong(b.voice === 'passive' ? 'no_by' : 'verb_forms', {
          prompt: `Mock Quiz (${activeQuiz.partB.title}) #${idx + 1}: (${b.verb})`,
          answer: b.answer,
          tip: b.hintZh || b.hintEn
        });
      }
    });

    const earned = score * 5;
    state.stars += earned;
    if (score > state.quizBest) state.quizBest = score;
    checkBadges();
    saveState();
    updateTopBar();

    if (score >= 8) {
      SFX.fanfare();
      launchConfetti();
    } else {
      SFX.correct();
    }

    const submitBtn = document.getElementById('submitQuizBtn');
    submitBtn.style.display = 'none';

    const banner = document.getElementById('quizScoreBanner');
    banner.classList.remove('hidden');
    banner.innerHTML = `
      <div>
        <div style="font-size:1.45rem;font-weight:800;">Marks: ${score} / ${total} ${score >= 8 ? '🏆 Amazing!' : score >= 6 ? '🌟 Good progress!' : '💪 Keep practising!'}</div>
        <div>You earned <strong>+${earned} ⭐ Stars</strong>! Missed items were saved to your Mistake Notebook.</div>
      </div>
      <button class="btn-fun btn-white" id="retryFreshQuizBtn">✨ Try Another Fresh Quiz</button>
    `;
    document.getElementById('retryFreshQuizBtn').onclick = startNewMockQuiz;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // =========================================================================
  // MISTAKE NOTEBOOK
  // =========================================================================
  function renderMistakes() {
    const list = document.getElementById('mistakesList');
    if (state.mistakes.length === 0) {
      list.innerHTML = `
        <div class="question-card" style="text-align:center;padding:36px;">
          <div style="font-size:54px;margin-bottom:8px;">✨</div>
          <h3>Your Mistake Notebook is spotless!</h3>
          <p style="color:var(--ink-soft);">Any tricky questions you miss will appear here so you can review and master them.</p>
        </div>
      `;
      return;
    }

    list.innerHTML = state.mistakes.map(m => `
      <div class="mistake-item">
        <div>
          <div style="font-weight:800;font-size:1.02rem;margin-bottom:4px;">${esc(m.prompt)}</div>
          <div style="color:#0F6A48;font-weight:800;">✅ ${esc(m.answer)}</div>
          ${m.tip ? `<div style="font-size:0.88rem;color:var(--ink-soft);margin-top:3px;">💡 ${esc(m.tip)}</div>` : ''}
        </div>
        <button class="btn-fun btn-mint" data-mid="${m.id}" style="padding:8px 14px;font-size:0.88rem;">✓ Got it! (+2 ⭐)</button>
      </div>
    `).join('');

    list.querySelectorAll('[data-mid]').forEach(btn => {
      btn.onclick = () => {
        const id = Number(btn.dataset.mid);
        state.mistakes = state.mistakes.filter(m => m.id !== id);
        state.stars += 2;
        SFX.correct();
        saveState();
        updateTopBar();
        renderMistakes();
      };
    });
  }

  // =========================================================================
  // STICKER GARDEN & BADGES
  // =========================================================================
  function renderGarden() {
    const sGrid = document.getElementById('stickerGrid');
    sGrid.innerHTML = DATA.STICKERS.map(st => {
      const owned = state.unlockedStickers.includes(st.id);
      const canBuy = state.stars >= st.cost;
      return `
        <div class="sticker-card ${owned ? 'unlocked' : 'locked'}">
          <div class="sticker-emoji">${st.emoji}</div>
          <div class="sticker-name">${esc(st.name)}</div>
          <div class="sticker-sub">${state.showZh ? esc(st.zh) : esc(st.rarity)}</div>
          ${owned
            ? `<span class="mode-tag bg-mint">Owned ✨</span>`
            : `<button class="btn-fun ${canBuy ? 'btn-amber' : 'btn-ghost'}" data-buy="${st.id}" style="padding:6px 12px;font-size:0.85rem;width:100%;" ${canBuy ? '' : 'disabled'}>⭐ ${st.cost}</button>`
          }
        </div>
      `;
    }).join('');

    sGrid.querySelectorAll('[data-buy]').forEach(btn => {
      btn.onclick = () => {
        const st = DATA.STICKERS.find(s => s.id === btn.dataset.buy);
        if (!st || state.stars < st.cost || state.unlockedStickers.includes(st.id)) return;
        state.stars -= st.cost;
        state.unlockedStickers.push(st.id);
        SFX.fanfare();
        launchConfetti();
        checkBadges();
        saveState();
        updateTopBar();
        renderGarden();
      };
    });

    const bGrid = document.getElementById('badgeGrid');
    bGrid.innerHTML = DATA.BADGES.map(b => {
      const owned = state.unlockedBadges.includes(b.id);
      return `
        <div class="sticker-card ${owned ? 'unlocked' : 'locked'}">
          <div class="sticker-emoji">${b.icon}</div>
          <div class="sticker-name">${esc(b.title)}</div>
          <div class="sticker-sub">${state.showZh ? esc(b.zh) : esc(b.desc)}</div>
          <span class="mode-tag ${owned ? 'bg-violet' : ''}" style="${owned ? '' : 'background:#F1EDF9;color:#8E85A8;'}">${owned ? 'Unlocked 🏆' : 'Locked'}</span>
        </div>
      `;
    }).join('');
  }

  // =========================================================================
  // WIRE UP GLOBAL EVENTS
  // =========================================================================
  document.getElementById('brandHomeBtn').onclick = () => switchTab('home');
  document.getElementById('exitArenaBtn').onclick = () => switchTab('home');
  document.getElementById('startMixBtn').onclick = () => startPractice('mix');
  document.getElementById('startQuizHeroBtn').onclick = () => {
    activeQuiz = null;
    switchTab('quiz');
  };
  document.getElementById('newQuizBtn').onclick = startNewMockQuiz;

  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.onclick = () => switchTab(btn.dataset.tab);
  });

  document.querySelectorAll('.mode-card').forEach(card => {
    card.onclick = () => startPractice(card.dataset.mode);
  });

  document.getElementById('langToggleBtn').onclick = () => {
    state.showZh = !state.showZh;
    SFX.tap();
    saveState();
    updateTopBar();
    if (currentTab === 'home') renderSkills();
    if (currentTab === 'garden') renderGarden();
  };

  document.getElementById('soundToggleBtn').onclick = () => {
    state.soundOn = !state.soundOn;
    saveState();
    updateTopBar();
    if (state.soundOn) SFX.tap();
  };

  document.getElementById('clearMistakesBtn').onclick = () => {
    state.mistakes = [];
    saveState();
    updateTopBar();
    renderMistakes();
  };

  document.getElementById('resetSeenBtn').onclick = () => {
    ENGINE.resetSeen();
    SFX.tap();
    updateTopBar();
  };

  // Initial render
  updateTopBar();
  renderSkills();
})();
