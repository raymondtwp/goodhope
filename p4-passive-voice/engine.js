// P.4 Passive Voice Practice - Non-Repeating Procedural Question Engine & Smart Evaluator

window.PASSIVE_ENGINE = (function () {
  const DATA = window.PASSIVE_DATA;
  const VERB_MAP = {};
  DATA.VERBS.forEach(v => { VERB_MAP[v.base] = v; });

  // Extra verbs used in phrasal/story templates if not in main list
  const EXTRA_VERBS = {
    look: { base: 'look', s: 'looks', past: 'looked', pp: 'looked', type: 'regular', tip: 'look → looked' },
    arrive: { base: 'arrive', s: 'arrives', past: 'arrived', pp: 'arrived', type: 'regular', tip: 'arrive → arrived' }
  };

  function getVerb(base) {
    return VERB_MAP[base] || EXTRA_VERBS[base];
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function capFirst(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function lowerStartIfNotProper(item) {
    if (item.proper) return item.text;
    // Lowercase "The ..." -> "the ..." when placed mid-sentence
    return item.text.charAt(0).toLowerCase() + item.text.slice(1);
  }

  function beVerb(tense, isPlural, isNeg) {
    let be = tense === 'present' ? (isPlural ? 'are' : 'is') : (isPlural ? 'were' : 'was');
    return isNeg ? `${be} not` : be;
  }

  function activeVerbPhrase(v, tense, agentPlural, isNeg, particle) {
    const p = particle ? ` ${particle}` : '';
    if (tense === 'present') {
      if (isNeg) {
        return `${agentPlural ? 'do not' : 'does not'} ${v.base}${p}`;
      }
      return `${agentPlural ? v.base : v.s}${p}`;
    } else {
      if (isNeg) {
        return `did not ${v.base}${p}`;
      }
      return `${v.past}${p}`;
    }
  }

  // =========================================================================
  // ANTI-REPEAT MEMORY
  // =========================================================================
  const SEEN_KEY = 'p4_passive_seen_v1';
  let seenSet = new Set();
  let recentVerbs = [];
  let recentCategories = [];

  function loadSeen() {
    try {
      const raw = localStorage.getItem(SEEN_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) seenSet = new Set(parsed);
      }
    } catch (e) { /* ignore */ }
  }

  function saveSeen() {
    try {
      const arr = Array.from(seenSet);
      // Keep most recent 1500 signatures so memory stays fast
      const trimmed = arr.length > 1500 ? arr.slice(arr.length - 1500) : arr;
      localStorage.setItem(SEEN_KEY, JSON.stringify(trimmed));
    } catch (e) { /* ignore */ }
  }

  function markSeen(sig, verb, category) {
    seenSet.add(sig);
    if (verb) {
      recentVerbs.push(verb);
      if (recentVerbs.length > 5) recentVerbs.shift();
    }
    if (category) {
      recentCategories.push(category);
      if (recentCategories.length > 3) recentCategories.shift();
    }
    saveSeen();
  }

  function getSeenCount() {
    return seenSet.size;
  }

  function resetSeen() {
    seenSet.clear();
    recentVerbs = [];
    recentCategories = [];
    try { localStorage.removeItem(SEEN_KEY); } catch (e) { /* ignore */ }
  }

  loadSeen();

  // =========================================================================
  // CORE PROCEDURAL SENTENCE GENERATOR (Active <-> Passive)
  // Generates 4 distinct P.4 sentence structures matching her worksheet!
  // =========================================================================
  function generateTransformCore(forceCategory) {
    const categories = ['simple', 'person_place', 'phrasal', 'double_obj'];
    // Weight slightly toward her weak areas (person_place, phrasal, double_obj)
    const weighted = ['simple', 'simple', 'person_place', 'person_place', 'phrasal', 'phrasal', 'double_obj'];

    let best = null;
    for (let attempt = 0; attempt < 40; attempt++) {
      let cat = forceCategory || pick(weighted);
      if (!forceCategory && attempt < 15 && recentCategories.slice(-1)[0] === cat) {
        continue;
      }

      let item = null;
      if (cat === 'simple') item = buildSimpleSentence();
      else if (cat === 'person_place') item = buildPersonPlaceSentence();
      else if (cat === 'phrasal') item = buildPhrasalSentence();
      else item = buildDoubleObjectSentence();

      if (!item) continue;
      best = item;

      const isVerbRecent = recentVerbs.includes(item.verb);
      const isSeen = seenSet.has(item.sig);
      if (!isSeen && !isVerbRecent) {
        return item;
      }
      if (attempt > 25 && !isSeen) {
        return item;
      }
    }
    return best;
  }

  function buildSimpleSentence() {
    const sc = pick(DATA.SIMPLE_SCENARIOS);
    const v = getVerb(sc.verb);
    let agent, obj;
    if (sc.paired) {
      const idx = Math.floor(Math.random() * Math.min(sc.agents.length, sc.objects.length));
      agent = sc.agents[idx];
      obj = sc.objects[idx];
    } else {
      agent = pick(sc.agents);
      obj = pick(sc.objects);
    }

    const tense = pick(sc.tenses);
    const isNeg = sc.allowNeg ? Math.random() < 0.32 : false;
    const place = pick(sc.places);
    const useTime = Math.random() < 0.65;
    const time = useTime ? pick(tense === 'present' ? DATA.TIME_PRESENT : DATA.TIME_PAST) : '';

    const activeVP = activeVerbPhrase(v, tense, agent.plural, isNeg, '');
    const tail = [place, time].filter(Boolean).join(' ');
    const active = `${capFirst(agent.text)} ${activeVP} ${obj.text}${tail ? ' ' + tail : ''}.`;

    const be = beVerb(tense, obj.plural, isNeg);
    const byAgent = `by ${lowerStartIfNotProper(agent)}`;
    const primaryParts = [capFirst(obj.text), `${be} ${v.pp}`, byAgent];
    if (place) primaryParts.push(place);
    if (time) primaryParts.push(time);
    const primary = primaryParts.join(' ') + '.';

    const accepted = [primary];
    if (place) {
      const altParts = [capFirst(obj.text), `${be} ${v.pp}`, place, byAgent];
      if (time) altParts.push(time);
      accepted.push(altParts.join(' ') + '.');
    }

    const tiles = [capFirst(obj.text), `${be} ${v.pp}`, byAgent];
    if (place) tiles.push(place);
    if (time) tiles.push(time);

    // Distractor tiles for Builder mode
    const wrongBe = beVerb(tense, !obj.plural, isNeg);
    const wrongTenseBe = beVerb(tense === 'present' ? 'past' : 'present', obj.plural, isNeg);
    const distractors = [`${wrongBe} ${v.pp}`, `${wrongTenseBe} ${v.pp}`];

    const sig = `simple|${agent.text}|${v.base}|${obj.text}|${tense}|${isNeg}|${place}|${time}`;
    return {
      sig,
      category: 'simple',
      skillTag: isNeg ? 'negative_passive' : 'simple_passive',
      verb: v.base,
      verbData: v,
      tense,
      isNeg,
      agent,
      obj,
      place,
      time,
      active,
      primary,
      accepted,
      tiles,
      distractors,
      hintEn: `Object = "${capFirst(obj.text)}" (${obj.plural ? 'plural' : 'singular'}). Tense = Simple ${capFirst(tense)}${isNeg ? ' (negative!)' : ''}. Use "${be} ${v.pp}".`,
      hintZh: `受詞係「${capFirst(obj.text)}」（${obj.plural ? '眾數' : '單數'}）。時態係${tense === 'present' ? '現在式' : '過去式'}${isNeg ? '（否定句！）' : ''}，所以用「${be} ${v.pp}」${agent.proper ? `，記得「${agent.text}」要大楷！` : '。'}`
    };
  }

  function buildPersonPlaceSentence() {
    const sc = pick(DATA.PERSON_PLACE_SCENARIOS);
    const v = getVerb(sc.verb);
    const agent = pick(sc.agents);
    const target = pick(sc.targets);
    const place = pick(sc.places);
    const tense = pick(sc.tenses);
    const isNeg = sc.allowNeg ? Math.random() < 0.55 : false; // High focus on negatives like Q2!
    const time = pick(tense === 'present' ? DATA.TIME_PRESENT : DATA.TIME_PAST);

    const activeVP = activeVerbPhrase(v, tense, agent.plural, isNeg, '');
    const active = `${capFirst(agent.text)} ${activeVP} ${target.text} ${place} ${time}.`;

    const be = beVerb(tense, target.plural, isNeg);
    const byAgent = `by ${lowerStartIfNotProper(agent)}`;
    // Standard HK order: "Mary was not brought to the park by Mum yesterday."
    const primary = `${capFirst(target.text)} ${be} ${v.pp} ${place} ${byAgent} ${time}.`;
    const alt = `${capFirst(target.text)} ${be} ${v.pp} ${byAgent} ${place} ${time}.`;

    const tiles = [capFirst(target.text), `${be} ${v.pp}`, place, byAgent, time];
    // Cheeky distractor: the place noun! (e.g. "The park")
    const placeNoun = capFirst(place.replace(/^to\s+/, ''));
    const wrongBe = beVerb(tense, !target.plural, isNeg);
    const distractors = [placeNoun, `${wrongBe} ${v.pp}`];

    const sig = `pp|${agent.text}|${v.base}|${target.text}|${place}|${tense}|${isNeg}|${time}`;
    return {
      sig,
      category: 'person_place',
      skillTag: 'object_id',
      verb: v.base,
      verbData: v,
      tense,
      isNeg,
      agent,
      obj: target,
      place,
      placeNoun,
      time,
      active,
      primary,
      accepted: [primary, alt],
      tiles,
      distractors,
      hintEn: `Careful! WHO was ${v.pp}? "${capFirst(target.text)}" — NOT "${placeNoun}"! Keep "${place}" after "${be} ${v.pp}".`,
      hintZh: `小心陷阱！邊個被「${v.base}」？係「${capFirst(target.text)}」，唔係「${placeNoun}」呀！地點「${place}」放喺「${be} ${v.pp}」後面！`
    };
  }

  function buildPhrasalSentence() {
    const sc = pick(DATA.PHRASAL_SCENARIOS);
    const v = sc.verbObj || getVerb(sc.verb);
    const agent = pick(sc.agents);
    const obj = pick(sc.objects);
    const place = pick(sc.places);
    const tense = pick(sc.tenses);
    const isNeg = sc.allowNeg ? Math.random() < 0.25 : false;
    const useTime = !place || Math.random() < 0.45;
    const time = useTime && !place.startsWith('every') ? pick(tense === 'present' ? DATA.TIME_PRESENT : DATA.TIME_PAST) : '';

    const activeVP = activeVerbPhrase(v, tense, agent.plural, isNeg, sc.particle);
    const tail = [place, time].filter(Boolean).join(' ');
    const active = `${capFirst(agent.text)} ${activeVP} ${obj.text}${tail ? ' ' + tail : ''}.`;

    const be = beVerb(tense, obj.plural, isNeg);
    const byAgent = `by ${lowerStartIfNotProper(agent)}`;
    const primaryParts = [capFirst(obj.text), `${be} ${v.pp} ${sc.particle}`, byAgent];
    if (place) primaryParts.push(place);
    if (time) primaryParts.push(time);
    const primary = primaryParts.join(' ') + '.';

    const accepted = [primary];
    if (place) {
      const altParts = [capFirst(obj.text), `${be} ${v.pp} ${sc.particle}`, place, byAgent];
      if (time) altParts.push(time);
      accepted.push(altParts.join(' ') + '.');
    }

    const tiles = [capFirst(obj.text), `${be} ${v.pp} ${sc.particle}`, byAgent];
    if (place) tiles.push(place);
    if (time) tiles.push(time);

    const distractors = [`${be} ${v.pp}`, `${beVerb(tense === 'present' ? 'past' : 'present', obj.plural, isNeg)} ${v.pp} ${sc.particle}`];

    const sig = `phrasal|${agent.text}|${v.base}_${sc.particle}|${obj.text}|${tense}|${isNeg}|${place}|${time}`;
    return {
      sig,
      category: 'phrasal',
      skillTag: 'phrasal',
      verb: v.base,
      particle: sc.particle,
      verbData: v,
      tense,
      isNeg,
      agent,
      obj,
      place,
      time,
      active,
      primary,
      accepted,
      tiles,
      distractors,
      hintEn: `Don't lose "${sc.particle}"! "${v.base} ${sc.particle}" stays together → "${be} ${v.pp} ${sc.particle}".${agent.proper ? ` Remember capital "${agent.text}"!` : ''}`,
      hintZh: `唔好漏咗「${sc.particle}」！短語動詞「${v.base} ${sc.particle}」要黐實一齊 →「${be} ${v.pp} ${sc.particle}」。${agent.proper ? `仲有「${agent.text}」要大楷呀！` : ''}`
    };
  }

  function buildDoubleObjectSentence() {
    const sc = pick(DATA.DOUBLE_OBJECT_SCENARIOS);
    const v = getVerb(sc.verb);
    const agent = pick(sc.agents);
    const rec = pick(sc.recipients);
    const thing = pick(sc.things);
    const tense = pick(sc.tenses);

    const activeVP = activeVerbPhrase(v, tense, agent.plural, false, '');
    const active = `${capFirst(agent.text)} ${activeVP} ${rec.text} ${thing.text}.`;

    const byAgent = `by ${lowerStartIfNotProper(agent)}`;
    // Form 1 (Person as subject): "The children were told a joke by the teacher."
    const beRec = beVerb(tense, rec.plural, false);
    const form1 = `${capFirst(rec.text)} ${beRec} ${v.pp} ${thing.text} ${byAgent}.`;

    // Form 2 (Thing as subject): "A joke was told to the children by the teacher."
    const beThing = beVerb(tense, thing.plural, false);
    const form2 = `${capFirst(thing.text)} ${beThing} ${v.pp} ${sc.prep} ${lowerStartIfNotProper(rec)} ${byAgent}.`;

    // Randomly choose which form to feature in Builder tiles, while Rewrite accepts BOTH!
    const usePersonPrimary = Math.random() < 0.55;
    const primary = usePersonPrimary ? form1 : form2;
    const tiles = usePersonPrimary
      ? [capFirst(rec.text), `${beRec} ${v.pp}`, thing.text, byAgent]
      : [capFirst(thing.text), `${beThing} ${v.pp}`, `${sc.prep} ${lowerStartIfNotProper(rec)}`, byAgent];

    const distractors = usePersonPrimary
      ? [`${beVerb(tense, !rec.plural, false)} ${v.pp}`, `${sc.prep} ${thing.text}`]
      : [`${beVerb(tense, !thing.plural, false)} ${v.pp}`, lowerStartIfNotProper(rec)];

    const sig = `dbl|${agent.text}|${v.base}|${rec.text}|${thing.text}|${tense}`;
    return {
      sig,
      category: 'double_obj',
      skillTag: 'double_obj',
      verb: v.base,
      verbData: v,
      tense,
      isNeg: false,
      agent,
      obj: usePersonPrimary ? rec : thing,
      rec,
      thing,
      prep: sc.prep,
      active,
      primary,
      accepted: [form1, form2],
      tiles,
      distractors,
      hintEn: `Two valid answers! Either start with "${capFirst(rec.text)}" (${beRec} ${v.pp} ${thing.text} ${byAgent}) OR start with "${capFirst(thing.text)}" (${beThing} ${v.pp} ${sc.prep} ${lowerStartIfNotProper(rec)} ${byAgent}).`,
      hintZh: `呢題有兩個正確寫法！可以用「${capFirst(rec.text)}」開頭，或者用「${capFirst(thing.text)}」開頭（記得加「${sc.prep} ${lowerStartIfNotProper(rec)}」再放「${byAgent}」！）`
    };
  }

  // =========================================================================
  // MODE 1: VOICE RADAR (Active vs Passive — heavy focus on NO-"BY" Passive!)
  // =========================================================================
  function generateVoiceRadarQuestion() {
    // 65% from curated VOICE_RADAR_ITEMS (great facts & no-"by" traps), 35% procedural!
    if (Math.random() < 0.65) {
      const unseen = DATA.VOICE_RADAR_ITEMS.filter(it => !seenSet.has('vr|' + it.before + '|' + it.verb));
      const pool = unseen.length > 0 ? unseen : DATA.VOICE_RADAR_ITEMS;
      const item = pick(pool);
      const sig = 'vr|' + item.before + '|' + item.verb;
      markSeen(sig, item.verb, 'voice_radar');

      const options = buildVoiceRadarOptions(item.verb, item.answer);
      return {
        mode: 'voice-radar',
        sig,
        skillTag: !item.hasBy && item.voice === 'passive' ? 'no_by' : 'tense_voice',
        isNoByPassive: !item.hasBy && item.voice === 'passive',
        before: item.before,
        verb: item.verb,
        after: item.after,
        answer: item.answer,
        voice: item.voice,
        tense: item.tense,
        options,
        hintEn: item.clueEn,
        hintZh: item.clueZh
      };
    }

    // Procedural Voice Radar item (gives unlimited variety!)
    const core = generateTransformCore('simple');
    const makePassive = Math.random() < 0.65;
    const hideBy = Math.random() < 0.65; // Train no-"by" passive!
    const v = core.verbData;

    let before, after, answer, voice, hintEn, hintZh;
    if (makePassive) {
      voice = 'passive';
      before = capFirst(core.obj.text);
      const be = beVerb(core.tense, core.obj.plural, false);
      answer = `${be} ${v.pp}`;
      const byPart = hideBy ? '' : ` by ${lowerStartIfNotProper(core.agent)}`;
      const tail = [core.place, core.time].filter(Boolean).join(' ');
      after = `${byPart}${tail ? ' ' + tail : ''}.`.trim();
      if (after === '.') after = '.';
      hintEn = hideBy
        ? `Can "${before}" ${v.base} itself? No! Passive without "by"! Tense: Simple ${capFirst(core.tense)} → ${answer}.`
        : `Notice "by ${lowerStartIfNotProper(core.agent)}"! Passive + Simple ${capFirst(core.tense)} → ${answer}.`;
      hintZh = hideBy
        ? `「${before}」會唔會自己做「${v.base}」？唔會！冇寫 "by" 都係被動 (Passive)！${core.tense === 'present' ? '現在式' : '過去式'} → ${answer}。`
        : `見到「by ${lowerStartIfNotProper(core.agent)}」就係被動 (Passive)！${core.tense === 'present' ? '現在式' : '過去式'} → ${answer}。`;
    } else {
      voice = 'active';
      before = capFirst(core.agent.text);
      answer = core.tense === 'present' ? (core.agent.plural ? v.base : v.s) : v.past;
      const tail = [core.place, core.time].filter(Boolean).join(' ');
      after = `${core.obj.text}${tail ? ' ' + tail : ''}.`;
      hintEn = `"${before}" does the action! That's Active Voice (Simple ${capFirst(core.tense)}) → ${answer}.`;
      hintZh = `「${before}」係做動作嘅人，所以係主動 (Active)！${core.tense === 'present' ? '現在式' : '過去式'} → ${answer}。`;
    }

    const sig = `vr_proc|${before}|${v.base}|${answer}|${after}`;
    markSeen(sig, v.base, 'voice_radar');
    const options = buildVoiceRadarOptions(v.base, answer);

    return {
      mode: 'voice-radar',
      sig,
      skillTag: voice === 'passive' && hideBy ? 'no_by' : 'tense_voice',
      isNoByPassive: voice === 'passive' && hideBy,
      before,
      verb: v.base,
      after,
      answer,
      voice,
      tense: core.tense,
      options,
      hintEn,
      hintZh
    };
  }

  function buildVoiceRadarOptions(verbBase, correctAnswer) {
    const v = getVerb(verbBase);
    const candidates = new Set([correctAnswer]);
    if (v) {
      const pool = shuffle([
        v.past,
        v.s,
        v.base,
        `is ${v.pp}`,
        `are ${v.pp}`,
        `was ${v.pp}`,
        `were ${v.pp}`
      ]);
      for (const c of pool) {
        if (candidates.size >= 4) break;
        candidates.add(c);
      }
    } else {
      // Fallback for verbs only in VOICE_RADAR_ITEMS (like rise, sail, bark, boil, live, arrive, represent)
      const ed = verbBase.endsWith('e') ? verbBase + 'd' : verbBase + 'ed';
      const s = verbBase + 's';
      const pool = shuffle([verbBase, s, ed, `is ${ed}`, `was ${ed}`, `were ${ed}`]);
      for (const c of pool) {
        if (candidates.size >= 4) break;
        candidates.add(c);
      }
    }
    return shuffle(Array.from(candidates));
  }

  // =========================================================================
  // MODE 2: SENTENCE BUILDER (Tap-to-Assemble Tiles)
  // =========================================================================
  function generateBuilderQuestion() {
    const core = generateTransformCore();
    markSeen('bld|' + core.sig, core.verb, core.category);
    const allTiles = shuffle([...core.tiles, ...core.distractors.slice(0, 2)]);
    return {
      mode: 'builder',
      sig: 'bld|' + core.sig,
      skillTag: core.skillTag,
      category: core.category,
      active: core.active,
      correctTiles: core.tiles,
      allTiles,
      accepted: core.accepted,
      primary: core.primary,
      hintEn: core.hintEn,
      hintZh: core.hintZh
    };
  }

  // =========================================================================
  // MODE 3: REWRITE CHALLENGE (Part A style typing!)
  // =========================================================================
  function generateRewriteQuestion(forceCategory) {
    const core = generateTransformCore(forceCategory);
    markSeen('rw|' + core.sig, core.verb, core.category);
    return {
      mode: 'rewrite',
      sig: 'rw|' + core.sig,
      skillTag: core.skillTag,
      category: core.category,
      active: core.active,
      primary: core.primary,
      accepted: core.accepted,
      verb: core.verb,
      verbData: core.verbData,
      particle: core.particle || '',
      agent: core.agent,
      obj: core.obj,
      placeNoun: core.placeNoun || '',
      tense: core.tense,
      isNeg: core.isNeg,
      hintEn: core.hintEn,
      hintZh: core.hintZh
    };
  }

  // Smart Answer Evaluator for Rewrite mode (detects capitalization, wrong object, missing be, etc.)
  function evaluateRewrite(userInput, q) {
    const raw = (userInput || '').trim().replace(/\s+/g, ' ');
    if (!raw) {
      return { ok: false, kind: 'empty', msgEn: 'Type your passive sentence first!', msgZh: '請先輸入你嘅被動句！' };
    }

    const withPeriod = /[.!?]$/.test(raw) ? raw : raw + '.';
    const clean = s => s.trim().replace(/\s+/g, ' ');

    // 1. Exact match (including capitalization!)
    for (const acc of q.accepted) {
      if (clean(withPeriod) === clean(acc)) {
        const missingDot = !/[.!?]$/.test(raw);
        return {
          ok: true,
          kind: 'exact',
          msgEn: missingDot ? 'Correct! (Tip: remember the full stop "." at the end!)' : 'Spot on! Perfect grammar and capitalization!',
          msgZh: missingDot ? '答啱晒！（小提示：句尾記得加句號「.」呀！）' : '完全正確！文法同大細楷都 100 分！'
        };
      }
    }

    // 2. Case-insensitive match -> Capitalization diagnostic! (Directly targets her "mum" -> "Mum" mistake!)
    for (const acc of q.accepted) {
      if (clean(withPeriod).toLowerCase() === clean(acc).toLowerCase()) {
        // Find which word had wrong capitalization
        const uWords = clean(withPeriod).split(' ');
        const aWords = clean(acc).split(' ');
        const diffs = [];
        for (let i = 0; i < Math.min(uWords.length, aWords.length); i++) {
          if (uWords[i] !== aWords[i]) {
            diffs.push(`"${uWords[i]}" → "${aWords[i]}"`);
          }
        }
        return {
          ok: false,
          kind: 'capitalization',
          almost: true,
          msgEn: `Almost perfect! Watch your CAPITAL letters: ${diffs.join(', ')} (Just like "Mum" and "Dad"!)`,
          msgZh: `爭少少就滿分！小心大楷字母：${diffs.join('、')}（好似 Mum、Dad 同句首都要大楷呀！）`
        };
      }
    }

    // 3. Contraction check (wasn't / weren't / isn't / aren't)
    const expanded = withPeriod
      .replace(/\bwasn't\b/gi, 'was not')
      .replace(/\bweren't\b/gi, 'were not')
      .replace(/\bisn't\b/gi, 'is not')
      .replace(/\baren't\b/gi, 'are not');
    for (const acc of q.accepted) {
      if (clean(expanded) === clean(acc)) {
        return {
          ok: true,
          kind: 'contraction',
          msgEn: 'Correct! (In school worksheets, full forms like "was not" are even safer!)',
          msgZh: '答啱咗！（學校工作紙寫全寫「was not」會最穩陣！）'
        };
      }
    }

    // 4. Specific pedagogical diagnostics!
    const low = raw.toLowerCase();

    // Did she start with the place instead of the person? (Her exact Q2 mistake!)
    if (q.placeNoun && low.startsWith(q.placeNoun.toLowerCase())) {
      return {
        ok: false,
        kind: 'wrong_object',
        msgEn: `Careful! Don't start with "${q.placeNoun}" — that's the place! Start with "${capFirst(q.obj.text)}".`,
        msgZh: `小心！唔好用地方「${q.placeNoun}」做開頭，要用「${capFirst(q.obj.text)}」做主語呀！`
      };
    }

    // Did she forget the phrasal verb particle?
    if (q.particle && !new RegExp(`\\b${q.particle}\\b`, 'i').test(low)) {
      return {
        ok: false,
        kind: 'missing_particle',
        msgEn: `Don't forget "${q.particle}"! Keep "${q.verbData.pp} ${q.particle}" together.`,
        msgZh: `漏咗「${q.particle}」呀！要寫「${q.verbData.pp} ${q.particle}」先啱！`
      };
    }

    // Did she forget the "be" verb (is/are/was/were)?
    if (!/\b(am|is|are|was|were)\b/i.test(low)) {
      return {
        ok: false,
        kind: 'missing_be',
        msgEn: `Passive voice ALWAYS needs a "be" verb (is / are / was / were) + past participle (${q.verbData.pp})!`,
        msgZh: `被動句一定要有「be 動詞」(is / are / was / were) + 過去分詞 (${q.verbData.pp})！`
      };
    }

    // Did she miss "by"?
    if (!/\bby\b/i.test(low)) {
      return {
        ok: false,
        kind: 'missing_by',
        msgEn: `Remember to add "by ${lowerStartIfNotProper(q.agent)}" to show who did the action!`,
        msgZh: `記得加返「by ${lowerStartIfNotProper(q.agent)}」講明係邊個做㗎！`
      };
    }

    // Did she miss the past participle?
    if (q.verbData && !new RegExp(`\\b${q.verbData.pp}\\b`, 'i').test(low)) {
      return {
        ok: false,
        kind: 'wrong_pp',
        msgEn: `Check the past participle of "${q.verbData.base}"! Tip: ${q.verbData.tip}`,
        msgZh: `檢查一下「${q.verbData.base}」嘅過去分詞！提示：${q.verbData.tip}`
      };
    }

    return {
      ok: false,
      kind: 'general',
      msgEn: `Not quite! Check word order, tense (is/are vs was/were), and spelling.`,
      msgZh: `差少少！檢查下字詞次序、時態（is/are 定 was/were）同串字呀。`
    };
  }

  // =========================================================================
  // MODE 4: STORY CLOZE MISSION (Part B style — 16 rich passages!)
  // =========================================================================
  function generateStoryPassage() {
    const unseen = DATA.STORY_PASSAGES.filter(p => !seenSet.has('story|' + p.id));
    const pool = unseen.length > 0 ? unseen : DATA.STORY_PASSAGES;
    const passage = pick(pool);
    markSeen('story|' + passage.id, null, 'story');
    return {
      mode: 'story',
      ...passage
    };
  }

  function evaluateStoryBlank(userVal, blankObj) {
    const clean = (userVal || '').trim().replace(/\s+/g, ' ').toLowerCase();
    const valid = [blankObj.answer.toLowerCase()];
    if (blankObj.alt) blankObj.alt.forEach(a => valid.push(a.toLowerCase()));
    return valid.includes(clean);
  }

  // =========================================================================
  // MODE 5: VERB NINJA BLITZ (Past Participles & Be+PP Mastery)
  // =========================================================================
  function generateVerbNinjaQuestion() {
    const unseenVerbs = DATA.VERBS.filter(v => !seenSet.has('vn|' + v.base) && !recentVerbs.includes(v.base));
    const pool = unseenVerbs.length > 0 ? unseenVerbs : DATA.VERBS.filter(v => !recentVerbs.includes(v.base));
    const v = pick(pool.length ? pool : DATA.VERBS);
    markSeen('vn|' + v.base, v.base, 'verb_ninja');

    // Generate smart distractors for past participle
    const fake1 = v.base.endsWith('e') ? v.base + 'd' : v.base + 'ed';
    const fake2 = v.base + 'en';
    const fake3 = v.past !== v.pp ? v.past : (v.base.endsWith('p') ? v.base + 'ed' : v.base + 't');
    const fake4 = v.base + 'ing';
    const distractors = [];
    for (const f of shuffle([fake1, fake2, fake3, fake4, v.s, v.base])) {
      if (f !== v.pp && !distractors.includes(f)) distractors.push(f);
      if (distractors.length === 3) break;
    }

    const askType = Math.random() < 0.65 ? 'choice' : 'type';
    return {
      mode: 'verb-ninja',
      sig: 'vn|' + v.base,
      skillTag: 'verb_forms',
      askType,
      verb: v.base,
      past: v.past,
      answer: v.pp,
      verbType: v.type,
      options: shuffle([v.pp, ...distractors]),
      hintEn: `Remember: ${v.tip}`,
      hintZh: `記住：${v.tip}`
    };
  }

  // =========================================================================
  // MODE 6: MISTAKE DETECTIVE (Spot & Fix the Grammar Bug!)
  // Procedurally creates realistic P.4 mistakes matching her worksheet!
  // =========================================================================
  function generateDetectiveQuestion() {
    const bugTypes = ['missing_be', 'wrong_object', 'lowercase_proper', 'wrong_pp', 'wrong_be_num', 'dropped_particle'];
    const bugType = pick(bugTypes);

    if (bugType === 'wrong_object') {
      const core = generateTransformCore('person_place');
      const v = core.verbData;
      const be = beVerb(core.tense, false, core.isNeg);
      const buggy = `${core.placeNoun} ${be} ${v.pp} by ${lowerStartIfNotProper(core.agent)} to ${core.obj.text} ${core.time}.`;
      markSeen('det|wo|' + core.sig, core.verb, 'detective');
      return {
        mode: 'detective',
        sig: 'det|wo|' + core.sig,
        skillTag: 'object_id',
        bugLabel: 'Wrong Subject!',
        active: core.active,
        buggySentence: buggy,
        options: shuffle([
          core.primary,
          buggy,
          `${core.placeNoun} ${be} ${v.pp} ${core.obj.text} by ${lowerStartIfNotProper(core.agent)} ${core.time}.`
        ]),
        answer: core.primary,
        hintEn: `"${core.placeNoun}" is a place, not the object! "${capFirst(core.obj.text)}" is who got ${v.pp}.`,
        hintZh: `「${core.placeNoun}」係地點，唔可以做主語！應該用「${capFirst(core.obj.text)}」做開頭！`
      };
    }

    if (bugType === 'lowercase_proper') {
      const sc = pick(DATA.PHRASAL_SCENARIOS);
      const properAgents = sc.agents.filter(a => a.proper);
      const agent = properAgents.length ? pick(properAgents) : { text: 'Mum', plural: false, proper: true };
      const v = sc.verbObj || getVerb(sc.verb);
      const obj = pick(sc.objects);
      const place = pick(sc.places) || 'at school';
      const tense = pick(sc.tenses);
      const be = beVerb(tense, obj.plural, false);
      const active = `${agent.text} ${activeVerbPhrase(v, tense, agent.plural, false, sc.particle)} ${obj.text} ${place}.`;
      const correct = `${capFirst(obj.text)} ${be} ${v.pp} ${sc.particle} by ${agent.text} ${place}.`;
      const buggy = `${capFirst(obj.text)} ${be} ${v.pp} ${sc.particle} by ${agent.text.toLowerCase()} ${place}.`;
      const sig = `det|cap|${agent.text}|${v.base}|${obj.text}`;
      markSeen(sig, v.base, 'detective');
      return {
        mode: 'detective',
        sig,
        skillTag: 'capitalization',
        bugLabel: 'Capital Letter Trap!',
        active,
        buggySentence: buggy,
        options: shuffle([
          correct,
          buggy,
          `${capFirst(obj.text)} ${be} ${v.pp} by ${agent.text} ${place}.`
        ]),
        answer: correct,
        hintEn: `Look closely at "${agent.text.toLowerCase()}"! Family names like Mum, Dad, Grandma ALWAYS start with a CAPITAL letter!`,
        hintZh: `睇真啲「${agent.text.toLowerCase()}」！稱呼（Mum、Dad、Grandma）同人名一定要大楷「${agent.text}」！`
      };
    }

    if (bugType === 'dropped_particle') {
      const core = generateTransformCore('phrasal');
      const v = core.verbData;
      const be = beVerb(core.tense, core.obj.plural, core.isNeg);
      const buggy = core.primary.replace(`${be} ${v.pp} ${core.particle}`, `${be} ${v.pp}`);
      markSeen('det|dp|' + core.sig, core.verb, 'detective');
      return {
        mode: 'detective',
        sig: 'det|dp|' + core.sig,
        skillTag: 'phrasal',
        bugLabel: 'Missing Word!',
        active: core.active,
        buggySentence: buggy,
        options: shuffle([
          core.primary,
          buggy,
          core.primary.replace(`${v.pp} ${core.particle}`, `${v.base} ${core.particle}`)
        ]),
        answer: core.primary,
        hintEn: `The particle "${core.particle}" disappeared! Keep "${v.pp} ${core.particle}" together.`,
        hintZh: `短語動詞漏咗「${core.particle}」呀！一定要保留「${v.pp} ${core.particle}」！`
      };
    }

    if (bugType === 'missing_be') {
      const noByPool = DATA.VOICE_RADAR_ITEMS.filter(it => it.voice === 'passive' && !it.hasBy);
      const item = pick(noByPool);
      const v = getVerb(item.verb);
      const buggy = `${item.before} ${v ? v.past : item.verb + 'ed'} ${item.after}`;
      const correct = `${item.before} ${item.answer} ${item.after}`;
      const sig = `det|mbe|${item.before}|${item.verb}`;
      markSeen(sig, item.verb, 'detective');
      return {
        mode: 'detective',
        sig,
        skillTag: 'no_by',
        bugLabel: 'Hidden Passive Bug!',
        active: null,
        buggySentence: buggy,
        options: shuffle([
          correct,
          buggy,
          `${item.before} ${item.tense === 'past' ? 'is' : 'was'} ${v ? v.pp : item.verb + 'ed'} ${item.after}`
        ]),
        answer: correct,
        hintEn: item.clueEn,
        hintZh: item.clueZh
      };
    }

    if (bugType === 'wrong_pp') {
      const core = generateTransformCore('simple');
      const v = core.verbData;
      const be = beVerb(core.tense, core.obj.plural, core.isNeg);
      const fakePP = v.type === 'double' ? v.base + 'ed' : (v.base.endsWith('e') ? v.base + 'd' : v.base + 'ed');
      const actualFake = fakePP === v.pp ? v.base : fakePP;
      const buggy = core.primary.replace(`${be} ${v.pp}`, `${be} ${actualFake}`);
      markSeen('det|wpp|' + core.sig, core.verb, 'detective');
      return {
        mode: 'detective',
        sig: 'det|wpp|' + core.sig,
        skillTag: 'verb_forms',
        bugLabel: 'Wrong Verb Form!',
        active: core.active,
        buggySentence: buggy,
        options: shuffle([
          core.primary,
          buggy,
          core.primary.replace(`${be} ${v.pp}`, `${v.pp}`)
        ]),
        answer: core.primary,
        hintEn: `"${actualFake}" is not the right past participle! ${v.tip}`,
        hintZh: `「${actualFake}」串錯咗過去分詞！記住：${v.tip}`
      };
    }

    // wrong_be_num (is vs are / was vs were)
    const core = generateTransformCore('simple');
    const v = core.verbData;
    const rightBe = beVerb(core.tense, core.obj.plural, core.isNeg);
    const wrongBe = beVerb(core.tense, !core.obj.plural, core.isNeg);
    const buggy = core.primary.replace(`${rightBe} ${v.pp}`, `${wrongBe} ${v.pp}`);
    markSeen('det|wbn|' + core.sig, core.verb, 'detective');
    return {
      mode: 'detective',
      sig: 'det|wbn|' + core.sig,
      skillTag: 'tense_voice',
      bugLabel: 'Singular / Plural Mix-up!',
      active: core.active,
      buggySentence: buggy,
      options: shuffle([
        core.primary,
        buggy,
        core.primary.replace(`${rightBe} ${v.pp}`, `${beVerb(core.tense === 'present' ? 'past' : 'present', core.obj.plural, core.isNeg)} ${v.pp}`)
      ]),
      answer: core.primary,
      hintEn: `"${capFirst(core.obj.text)}" is ${core.obj.plural ? 'plural (more than one)' : 'singular (one)'}, so use "${rightBe}"!`,
      hintZh: `「${capFirst(core.obj.text)}」係${core.obj.plural ? '眾數' : '單數'}，所以應該用「${rightBe}」，唔係「${wrongBe}」！`
    };
  }

  // =========================================================================
  // MINI-QUIZ GENERATOR (10-Mark Mock Worksheet just like Good Hope P.4!)
  // Part A: 4 Rewrite sentences (1 Double-Object, 1 Negative Person+Place, 1 Phrasal, 1 Simple)
  // Part B: 1 Unseen 6-blank Story Cloze passage
  // =========================================================================
  function generateMiniQuiz() {
    const partA = [
      generateRewriteQuestion('double_obj'),
      generateRewriteQuestion('person_place'),
      generateRewriteQuestion('phrasal'),
      generateRewriteQuestion('simple')
    ];
    const partB = generateStoryPassage();
    return { partA, partB };
  }

  // Estimate total unique combinatorial space for display
  function getTotalPoolEstimate() {
    return 1800; // 1,500+ procedural sentences + 36 radar + 16*6 story blanks + 90 verbs + detective variants
  }

  return {
    generateVoiceRadarQuestion,
    generateBuilderQuestion,
    generateRewriteQuestion,
    generateStoryPassage,
    generateVerbNinjaQuestion,
    generateDetectiveQuestion,
    generateMiniQuiz,
    evaluateRewrite,
    evaluateStoryBlank,
    getSeenCount,
    resetSeen,
    getTotalPoolEstimate
  };
})();
