// ============================================================================
// GHPS P4 Maths — Book 4B Generators (Chapters 12 - 19)
// ============================================================================
window.Generators = window.Generators || {};

(function () {
  const U = window.MathsUtils;

  // --------------------------------------------------------------------------
  // 4B Chapter 12: Multiples (Upgraded with GHPS WS 6.1 & HKAT-WS 6.7)
  // --------------------------------------------------------------------------
  window.Generators['4b-ch12'] = function (level = 1) {
    const subtype = U.pickSubtype(level, [1, 2, 4], [3, 4, 5, 6], [5, 6, 7]);

    if (subtype === 1) {
      // Find the Nth multiple of a number
      const base = U.randInt(6, 19);
      const nth = U.randInt(4, 12);
      const ans = base * nth;
      const ord = nth === 1 ? '1st' : nth === 2 ? '2nd' : nth === 3 ? '3rd' : `${nth}th`;
      return {
        chapterId: '4b-ch12',
        type: 'number',
        fingerprint: `4b12-nth-${base}-${nth}`,
        badge: 'Multiples 倍數',
        prompt: `What is the <strong>${ord} multiple</strong> of <strong>${base}</strong>?`,
        answer: ans,
        explainEn: `To find the ${ord} multiple of ${base}, multiply ${base} by ${nth}:<br>${base} × ${nth} = <strong>${ans}</strong>.`,
        explainZh: `搵 ${base} 嘅第 ${nth} 個倍數，直接將 ${base} 乘以 ${nth}：<br>${base} × ${nth} = <strong>${ans}</strong>。`,
        diagnose: (u) => {
          if (Number(u) === base + nth) return `倍數係用乘法 (×)，唔係加法 (+) 呀！${base} × ${nth} = ${ans}。`;
          return null;
        }
      };
    }

    if (subtype === 2) {
      // Multi-select: Select ALL multiples of X
      const base = U.randInt(4, 12);
      const mults = [];
      const nonMults = [];
      const used = new Set();
      while (mults.length < 3) {
        const v = base * U.randInt(2, 12);
        if (!used.has(v)) { used.add(v); mults.push(v); }
      }
      while (nonMults.length < 3) {
        const v = U.randInt(base + 1, base * 12);
        if (v % base !== 0 && !used.has(v)) { used.add(v); nonMults.push(v); }
      }
      const choices = U.shuffle(mults.concat(nonMults)).map(String);
      return {
        chapterId: '4b-ch12',
        type: 'multiselect',
        fingerprint: `4b12-ms-${base}-${choices.join('-')}`,
        badge: 'Multiples Picker 搵出倍數',
        prompt: `Select <strong>ALL</strong> numbers below that are <strong>multiples of ${base}</strong>:`,
        options: choices,
        answer: mults.map(String),
        explainEn: `A multiple of ${base} can be divided by ${base} with no remainder.<br>${mults.sort((a, b) => a - b).map(m => `${m} = ${base} × ${m / base}`).join(', ')}.`,
        explainZh: `${base} 嘅倍數可以被 ${base} 整除（無餘數）：<br>${mults.sort((a, b) => a - b).map(m => `${m} = ${base} × ${m / base}`).join('、')}。`
      };
    }

    if (subtype === 3) {
      // Largest multiple of X smaller than Y
      const base = U.randInt(6, 15);
      const limit = U.randInt(50, 120);
      const ans = Math.floor((limit - 1) / base) * base;
      return {
        chapterId: '4b-ch12',
        type: 'number',
        fingerprint: `4b12-max-${base}-${limit}`,
        badge: 'Multiples in Range 範圍內的倍數',
        prompt: `What is the <strong>largest multiple of ${base}</strong> that is smaller than <strong>${limit}</strong>?`,
        answer: ans,
        explainEn: `Divide ${limit - 1} by ${base}: ${Math.floor((limit - 1) / base)} × ${base} = <strong>${ans}</strong>.<br>The next multiple is ${ans + base}, which is not smaller than ${limit}.`,
        explainZh: `搵細過 ${limit} 嘅最大 ${base} 嘅倍數：<br>${base} × ${ans / base} = <strong>${ans}</strong>（下一個倍數係 ${ans + base}，已經超過咗 ${limit}）。`
      };
    }

    if (subtype === 4) {
      // GHPS WS 6.1 Q6(b)(c): Next / Previous multiple of N
      const base = U.randInt(11, 19);
      const k = U.randInt(9, 22);
      const given = base * k;
      const askNext = Math.random() < 0.5;
      const ans = askNext ? given + base : given - base;
      return {
        chapterId: '4b-ch12',
        type: 'number',
        fingerprint: `4b12-adj-${base}-${given}-${askNext}`,
        badge: 'GHPS WS 6.1 相鄰倍數',
        prompt: `<strong>${given}</strong> is a multiple of <strong>${base}</strong>. What is the <strong>${askNext ? 'next' : 'previous'}</strong> multiple of ${base}?`,
        answer: ans,
        explainEn: `To find the ${askNext ? 'next' : 'previous'} multiple of ${base}, simply ${askNext ? 'add' : 'subtract'} ${base}:<br>${given} ${askNext ? '+' : '−'} ${base} = <strong>${ans}</strong>.`,
        explainZh: `搵下一個／上一個 ${base} 嘅倍數，直接${askNext ? '加' : '減'} ${base} 就得：<br>${given} ${askNext ? '+' : '−'} ${base} = <strong>${ans}</strong>！`
      };
    }

    if (subtype === 5) {
      // GHPS WS 6.1 Q7 & HKAT Q3: Closest multiple of base to target (strictly no exact ties!)
      let base = U.pick([6, 7, 8, 9, 11, 12, 13]);
      let target = U.pick([100, 110, 120, 150, 200]);
      let low = Math.floor(target / base) * base;
      let high = low + base;
      if (target - low === high - target || target % base === 0) {
        target += 3;
        low = Math.floor(target / base) * base;
        high = low + base;
      }
      const dLow = target - low;
      const dHigh = high - target;
      const ans = dLow < dHigh ? low : high;
      const other = ans === low ? high : low;
      return {
        chapterId: '4b-ch12',
        type: 'number',
        fingerprint: `4b12-close-${base}-${target}`,
        badge: 'GHPS HKAT 最接近倍數',
        prompt: `Among the multiples of <strong>${base}</strong>, which one is the <strong>closest to ${target}</strong>?`,
        answer: ans,
        explainEn: `Find the two multiples of ${base} on either side of ${target}:<br>• ${low} (distance = ${dLow})<br>• ${high} (distance = ${dHigh})<br>Since ${Math.min(dLow, dHigh)} < ${Math.max(dLow, dHigh)}, <strong>${ans}</strong> is closest to ${target}!`,
        explainZh: `先搵出 ${target} 左右兩邊最接近嘅 ${base} 嘅倍數：<br>• ${low}（同 ${target} 相差 ${dLow}）<br>• ${high}（同 ${target} 相差 ${dHigh}）<br>所以 <strong>${ans}</strong> 最接近 ${target}！（記住可以大過 ${target} 㗎！）`,
        diagnose: (u) => {
          if (Number(u) === other) return `小心！${other} 同 ${target} 相差 ${Math.abs(target - other)}，但 <strong>${ans}</strong> 同 ${target} 只係相差 ${Math.abs(target - ans)}，仲接近呀！`;
          return null;
        }
      };
    }

    if (subtype === 6) {
      // GHPS WS 6.1 Q6(d) & Q8: Count multiples up to 100 OR "X is the __th multiple of Y"
      if (Math.random() < 0.5) {
        const base = U.randInt(7, 18);
        const limit = U.pick([100, 120, 150]);
        const ans = Math.floor(limit / base);
        return {
          chapterId: '4b-ch12',
          type: 'number',
          unit: 'multiples',
          fingerprint: `4b12-cnt-${base}-${limit}`,
          badge: 'GHPS WS 6.1 數出倍數',
          prompt: `For numbers up to <strong>${limit}</strong>, how many <strong>multiples of ${base}</strong> are there?`,
          answer: ans,
          explainEn: `Divide ${limit} by ${base}: ${limit} ÷ ${base} = <strong>${ans}</strong> (remainder ${limit % base}).<br>So there are <strong>${ans}</strong> multiples of ${base} up to ${limit}.`,
          explainZh: `直接用除法：${limit} ÷ ${base} = <strong>${ans}</strong> ... ${limit % base}，所以 1 至 ${limit} 之間共有 <strong>${ans}</strong> 個 ${base} 嘅倍數。`
        };
      } else {
        const base = U.randInt(4, 15);
        const nth = U.randInt(12, 32);
        const val = base * nth;
        return {
          chapterId: '4b-ch12',
          type: 'number',
          unit: 'th multiple',
          fingerprint: `4b12-which-${val}-${base}`,
          badge: 'GHPS WS 6.1 第幾個倍數',
          prompt: `<strong>${val}</strong> is the <strong>[ ? ]-th</strong> multiple of <strong>${base}</strong>.`,
          answer: nth,
          explainEn: `Divide ${val} by ${base}: ${val} ÷ ${base} = <strong>${nth}</strong>.<br>So ${val} is the <strong>${nth}th</strong> multiple of ${base}.`,
          explainZh: `用除法：${val} ÷ ${base} = <strong>${nth}</strong>，所以 ${val} 係 ${base} 嘅第 <strong>${nth}</strong> 個倍數。`
        };
      }
    }

    // Subtype 7: GHPS HKAT-WS 6.7 Q6 — Sum of a-th, b-th, c-th multiples of T!
    const pickOrds = U.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).sort((a, b) => a - b);
    const ordNames = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth', 7: 'seventh', 8: 'eighth', 9: 'ninth' };
    const ans = pickOrds[0] + pickOrds[1] + pickOrds[2];
    const prod = pickOrds[0] * pickOrds[1] * pickOrds[2];
    const opts = U.uniqueOptions(ans, [prod, ans - 1, ans + 2, pickOrds[2], pickOrds[1] + pickOrds[2]]);
    return {
      chapterId: '4b-ch12',
      type: 'mcq',
      fingerprint: `4b12-hkatT-${pickOrds.join('-')}`,
      badge: 'GHPS HKAT 代數倍數題',
      prompt: `The first multiple of <strong>T</strong> is T. How many times of T is the <strong>sum</strong> of the <strong>${ordNames[pickOrds[0]]}</strong>, <strong>${ordNames[pickOrds[1]]}</strong> and <strong>${ordNames[pickOrds[2]]}</strong> multiples of T?`,
      options: opts,
      answer: String(ans),
      explainEn: `The ${ordNames[pickOrds[0]]}, ${ordNames[pickOrds[1]]} and ${ordNames[pickOrds[2]]} multiples of T are ${pickOrds[0]}×T, ${pickOrds[1]}×T and ${pickOrds[2]}×T.<br>Sum = (${pickOrds[0]} + ${pickOrds[1]} + ${pickOrds[2]}) × T = <strong>${ans}</strong> × T!`,
      explainZh: `T 嘅第 ${pickOrds[0]}、第 ${pickOrds[1]} 同第 ${pickOrds[2]} 個倍數分別係 ${pickOrds[0]}個T、${pickOrds[1]}個T 同 ${pickOrds[2]}個T。<br>加埋一齊 = ${pickOrds[0]} + ${pickOrds[1]} + ${pickOrds[2]} = <strong>${ans}</strong> 倍！`
    };
  };

  // --------------------------------------------------------------------------
  // 4B Chapter 13: Factors (Upgraded with GHPS WS 6.2, 6.3 & HKAT-WS 6.7)
  // --------------------------------------------------------------------------
  window.Generators['4b-ch13'] = function (level = 1) {
    const subtype = U.pickSubtype(level, [1, 2, 3], [2, 4, 5, 6], [4, 5, 6, 7, 8]);

    if (subtype === 1) {
      // Multi-select: Select ALL factors of N from a list
      const n = U.pick([12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 48]);
      const allFactors = U.getFactors(n);
      const pickedCorrect = U.shuffle(allFactors).slice(0, 4);
      const wrong = [];
      const used = new Set(allFactors);
      while (wrong.length < 2) {
        const w = U.randInt(2, n);
        if (!used.has(w)) { used.add(w); wrong.push(w); }
      }
      const choices = U.shuffle(pickedCorrect.concat(wrong)).map(String);
      return {
        chapterId: '4b-ch13',
        type: 'multiselect',
        fingerprint: `4b13-ms-${n}-${choices.join('-')}`,
        badge: 'Factors Picker 找出因數',
        prompt: `Which of the following numbers are <strong>factors of ${n}</strong>? (Select ALL that apply)`,
        options: choices,
        answer: pickedCorrect.map(String),
        explainEn: `All factors of ${n} are: <strong>${allFactors.join(', ')}</strong>.<br>Remember: a factor of ${n} divides ${n} exactly with no remainder.`,
        explainZh: `${n} 嘅所有因數係：<strong>${allFactors.join(', ')}</strong>。<br>因數可以整除 ${n} 而無餘數！`
      };
    }

    if (subtype === 2) {
      // How many factors does N have?
      const n = U.pick([12, 15, 16, 18, 20, 24, 25, 28, 30, 36, 40, 45]);
      const factors = U.getFactors(n);
      const pairs = [];
      for (let i = 1; i * i <= n; i++) {
        if (n % i === 0) pairs.push(`${i} × ${n / i} = ${n}`);
      }
      return {
        chapterId: '4b-ch13',
        type: 'number',
        unit: 'factors',
        fingerprint: `4b13-cnt-${n}`,
        badge: 'Count All Factors 數出所有因數',
        prompt: `How many <strong>factors</strong> does <strong>${n}</strong> have in total?`,
        answer: factors.length,
        explainEn: `List factor pairs of ${n}:<br>${pairs.join('<br>')}<br>So the factors of ${n} are: ${factors.join(', ')}.<br>Total = <strong>${factors.length}</strong> factors.`,
        explainZh: `用乘法配對搵出 ${n} 嘅全部因數（唔好漏咗 1 同佢自己！）：<br>${pairs.join('<br>')}<br>全部因數：${factors.join(', ')}，共有 <strong>${factors.length}</strong> 個。`,
        diagnose: (u) => {
          if (Number(u) === factors.length - 2) return `你係咪漏咗「1」同埋「${n}」本身呀？1 同自己都係因數！ (Don't forget 1 and ${n} itself!)`;
          return null;
        }
      };
    }

    if (subtype === 3) {
      // Relation between factors and multiples (ensure f !== k so all 4 options are distinct!)
      const f = U.randInt(3, 12);
      let k = U.randInt(3, 9);
      while (k === f) k = U.randInt(3, 9);
      const m = f * k;
      return {
        chapterId: '4b-ch13',
        type: 'mcq',
        fingerprint: `4b13-rel-f-${f}-${m}`,
        badge: 'Factors & Multiples 因數與倍數關係',
        prompt: `Since <strong>${m} = ${f} × ${k}</strong>, which statement is <strong>CORRECT</strong>?`,
        options: U.shuffle([
          `${f} is a factor of ${m}, and ${m} is a multiple of ${f}.`,
          `${m} is a factor of ${f}, and ${f} is a multiple of ${m}.`,
          `${f} is a multiple of ${m}, and ${k} is a multiple of ${m}.`,
          `${m} is a factor of ${k}, and ${k} is a multiple of ${m}.`
        ]),
        answer: `${f} is a factor of ${m}, and ${m} is a multiple of ${f}.`,
        explainEn: `<strong>Factors are smaller (or equal)</strong>; <strong>Multiples are larger (or equal)</strong>.<br>Since ${f} × ${k} = ${m}: ${f} and ${k} are <em>factors</em> of ${m}, and ${m} is a <em>multiple</em> of ${f} and ${k}.`,
        explainZh: `記住口訣：<strong>「因數細（或相等），倍數大（或相等）」</strong>！<br>因為 ${f} × ${k} = ${m}，所以 ${f} 係 ${m} 嘅<strong>因數 (factor)</strong>，而 ${m} 係 ${f} 嘅<strong>倍數 (multiple)</strong>。`
      };
    }

    if (subtype === 4) {
      // GHPS WS p.4 Q8: Difference between largest and smallest factor is D!
      const n = U.pick([14, 16, 18, 20, 22, 24, 28, 30, 36]);
      const diff = n - 1;
      const factors = U.getFactors(n);
      const askCount = Math.random() < 0.5;
      return {
        chapterId: '4b-ch13',
        type: 'number',
        unit: askCount ? 'factors' : '',
        fingerprint: `4b13-diff-${n}-${askCount}`,
        badge: 'GHPS WS 6.2 最大與最小因數差',
        prompt: `The <strong>difference</strong> between the <strong>largest</strong> and the <strong>smallest</strong> factor of a number is <strong>${diff}</strong>. ${askCount ? 'How many factors does this number have?' : 'What is this number?'}`,
        answer: askCount ? factors.length : n,
        explainEn: `The smallest factor of ANY number is always <strong>1</strong>, and the largest factor is the <strong>number itself</strong>.<br>Step 1: Number − 1 = ${diff} → Number = ${diff} + 1 = <strong>${n}</strong>.${askCount ? `<br>Step 2: Factors of ${n} are ${factors.join(', ')} → <strong>${factors.length}</strong> factors.` : ''}`,
        explainZh: `重要概念：任何數最小嘅因數一定係 <strong>1</strong>，最大嘅因數係<strong>佢自己</strong>！<br>步驟 1：原本個數 − 1 = ${diff} → 原本個數 = ${diff} + 1 = <strong>${n}</strong>。${askCount ? `<br>步驟 2：${n} 嘅因數有 ${factors.join(', ')}，共 <strong>${factors.length}</strong> 個。` : ''}`
      };
    }

    if (subtype === 5) {
      // GHPS WS p.4 Challenge 1 & 2: Rainbow factor pairing! "All factors are 1, 2, 4, ▲, 38 and ●"
      const n = U.pick([28, 36, 42, 44, 52, 68, 76, 84, 92]);
      const f = U.getFactors(n);
      const secondLast = f[f.length - 2]; // paired with 2!
      const nth = U.pick([1, 3, 4, 5]);
      const askMult = nth > 1;
      const displayList = f.slice(0, -1).map((v, i) => (i === f.length - 3 && f.length >= 6 ? '▲' : String(v))).concat(['●']).join(', ');
      const ans = askMult ? n * nth : n;
      const ord = nth === 3 ? '3rd' : `${nth}th`;
      return {
        chapterId: '4b-ch13',
        type: 'number',
        fingerprint: `4b13-rainbow-${n}-${nth}`,
        badge: 'GHPS Challenge 彩虹配對因數題',
        prompt: `All the factors of a number (in ascending order) are: <strong>${displayList}</strong>.<br>${askMult ? `What is the <strong>${ord} multiple</strong> of this number?` : 'What is that number (●)?'}`,
        answer: ans,
        explainEn: `Use <strong>rainbow pairing</strong> (2nd factor × 2nd-to-last factor = the number)!<br>Step 1: The number = 2 × ${secondLast} = <strong>${n}</strong>.${askMult ? `<br>Step 2: The ${ord} multiple = ${n} × ${nth} = <strong>${ans}</strong>.` : ''}`,
        explainZh: `用<strong>「彩虹配對法」</strong>：第 2 個因數 × 尾二嗰個因數 = 原本個數！<br>步驟 1：原本個數 = 2 × ${secondLast} = <strong>${n}</strong>。${askMult ? `<br>步驟 2：第 ${nth} 個倍數 = ${n} × ${nth} = <strong>${ans}</strong>。` : ''}`
      };
    }

    if (subtype === 6) {
      // GHPS WS 6.3 Q5 & Q6: "K is a multiple of p and q, which MUST be a factor of K?"
      const pairs = [[3, 7], [3, 11], [5, 7], [7, 11], [2, 7], [2, 11], [3, 13], [5, 11]];
      const [p, q] = U.pick(pairs);
      const ans = p * q;
      const distractors = [p * (q - 2), p * (q + 1), (p + 1) * q, p + q];
      return {
        chapterId: '4b-ch13',
        type: 'mcq',
        fingerprint: `4b13-kmult-${p}-${q}`,
        badge: 'GHPS WS 6.3 倍數與因數推理',
        prompt: `<strong>K</strong> is a multiple of <strong>${p}</strong> and <strong>${q}</strong>. Which number below MUST be a <strong>factor of K</strong>?`,
        options: U.uniqueOptions(ans, distractors),
        answer: String(ans),
        explainEn: `Since ${p} and ${q} are prime numbers and K is a multiple of both, K must be a multiple of ${p} × ${q} = <strong>${ans}</strong>.<br>Therefore, <strong>${ans}</strong> must be a factor of K!`,
        explainZh: `因為 ${p} 同 ${q} 都係質數，K 同時係佢哋嘅倍數，所以 K 一定係 ${p} × ${q} = <strong>${ans}</strong> 嘅倍數，亦即 <strong>${ans}</strong> 一定係 K 嘅因數！`
      };
    }

    if (subtype === 7) {
      // GHPS HKAT-WS 6.7 Q1: "Which number has ONLY 3 factors?" (squares of primes!)
      const sqPrimes = [4, 9, 25, 49];
      const ans = U.pick(sqPrimes);
      const distractors = U.shuffle([8, 12, 15, 16, 18, 21, 24, 27, 32]).slice(0, 3);
      return {
        chapterId: '4b-ch13',
        type: 'mcq',
        fingerprint: `4b13-3fac-${ans}-${distractors.join('-')}`,
        badge: 'GHPS HKAT 只有三個因數',
        prompt: `Which of the following numbers has <strong>3 factors ONLY</strong>?`,
        options: U.uniqueOptions(ans, distractors),
        answer: String(ans),
        explainEn: `Check the factors of <strong>${ans}</strong>: ${U.getFactors(ans).join(', ')} → exactly <strong>3 factors</strong>!<br>(Tip: Only the square of a prime number — like 4, 9, 25, 49 — has exactly 3 factors!)`,
        explainZh: `<strong>${ans}</strong> 嘅因數係：${U.getFactors(ans).join(', ')}，剛好 <strong>3 個因數</strong>！<br>（秘訣：只有「質數 × 自己」，例如 2×2=4、3×3=9、5×5=25、7×7=49，先至會剛好有 3 個因數！）`
      };
    }

    // Subtype 8: GHPS HKAT-WS 6.7 Q4: Age & Factors ("Sam is 15 this year. Next year Mag's age is a factor...")
    const nextAge = U.pick([12, 16, 18, 20, 24]);
    const thisAge = nextAge - 1;
    const allF = U.getFactors(nextAge);
    const validF = allF.filter(x => x !== nextAge);
    const correctStr = validF.join(', ');
    const wrong1 = allF.join(', ');
    const wrong2 = validF.filter(x => x !== 1).join(', ');
    const wrong3 = U.getFactors(thisAge).filter(x => x !== thisAge).join(', ');
    return {
      chapterId: '4b-ch13',
      type: 'mcq',
      fingerprint: `4b13-age-${nextAge}`,
      badge: 'GHPS HKAT 年齡因數應用題',
      prompt: `Sam is <strong>${thisAge} years old</strong> this year. <strong>Next year</strong>, Mag's age will be a <strong>factor</strong> of Sam's age. We know that they were <strong>not born in the same year</strong>. List all possible values of Mag's age next year.`,
      options: U.uniqueOptions(correctStr, [wrong1, wrong2, wrong3]),
      answer: correctStr,
      explainEn: `Step 1: Next year, Sam will be ${thisAge} + 1 = <strong>${nextAge}</strong> years old.<br>Step 2: All factors of ${nextAge} are: ${allF.join(', ')}.<br>Step 3: They were NOT born in the same year, so Mag cannot be ${nextAge} years old!<br>Answer: <strong>${correctStr}</strong>.`,
      explainZh: `呢題有兩個陷阱！<br>步驟 1：<strong>下年 (Next year)</strong> Sam 係 ${thisAge} + 1 = <strong>${nextAge} 歲</strong>。<br>步驟 2：${nextAge} 嘅因數有 ${allF.join(', ')}。<br>步驟 3：題目話佢哋<strong>唔係同年出世</strong>，所以唔可以係 ${nextAge} 歲！<br>答案：<strong>${correctStr}</strong>。`
    };
  };

  // --------------------------------------------------------------------------
  // 4B Chapter 14: Prime Numbers, Composite Numbers & Prime Factors (GHPS WS 6.5 & 6.6)
  // --------------------------------------------------------------------------
  window.Generators['4b-ch14'] = function (level = 1) {
    const subtype = U.pickSubtype(level, [1, 2], [1, 3, 4, 5], [3, 4, 5, 6]);

    if (subtype === 1) {
      // Determine if a number (up to 100) is Prime, Composite, or Neither (include 1, 2, and tricky composites like 51, 57, 87, 91!)
      const trickyComposites = [27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93, 99];
      const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
      const roll = Math.random();
      let n, ans;
      if (roll < 0.12) {
        n = 1;
        ans = 'Neither prime nor composite';
      } else if (roll < 0.55) {
        n = U.pick(primes);
        ans = 'Prime number';
      } else {
        n = U.pick(trickyComposites);
        ans = 'Composite number';
      }
      const factors = U.getFactors(n);
      let en, zh;
      if (n === 1) {
        en = `<strong>1</strong> has only ONE factor (itself). A prime number must have exactly 2 factors, and a composite number has more than 2 factors. So 1 is <strong>neither prime nor composite</strong>!`;
        zh = `<strong>1</strong> 只有 1 個因數（佢自己）！質數要有剛好 2 個因數，合成數要有 3 個或以上因數，所以 1 <strong>既不是質數，也不是合成數</strong>！`;
      } else if (ans === 'Prime number') {
        en = `<strong>${n}</strong> has exactly 2 factors: 1 and ${n}. So it is a <strong>Prime number</strong>!${n === 2 ? ' (Fun fact: 2 is the ONLY even prime number!)' : ''}`;
        zh = `<strong>${n}</strong> 只有 1 同 ${n} 兩個因數，所以佢係<strong>質數 (Prime number)</strong>！${n === 2 ? '（2 係唯一一個雙數質數！）' : ''}`;
      } else {
        en = `<strong>${n}</strong> has more than 2 factors: ${factors.join(', ')} (for example, ${factors[1]} × ${n / factors[1]} = ${n}). So it is a <strong>Composite number</strong>!`;
        zh = `小心陷阱！<strong>${n}</strong> 唔係質數，因為佢仲可以被 ${factors[1]} 整除（${factors[1]} × ${n / factors[1]} = ${n}），所以佢係<strong>合成數 (Composite number)</strong>！`;
      }
      return {
        chapterId: '4b-ch14',
        type: 'mcq',
        fingerprint: `4b14-type-${n}`,
        badge: 'Prime or Composite? 質數定合成數',
        prompt: `Is <strong>${n}</strong> a prime number, a composite number, or neither?`,
        options: ['Prime number', 'Composite number', 'Neither prime nor composite'],
        answer: ans,
        explainEn: en,
        explainZh: zh
      };
    }

    if (subtype === 2) {
      // Multi-select: Select ALL prime numbers from 6 numbers
      const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
      const comps = [1, 9, 15, 21, 25, 27, 33, 39, 49, 51, 57, 63, 77, 87, 91];
      const chosenP = U.shuffle(primes).slice(0, 3);
      const chosenC = U.shuffle(comps).slice(0, 3);
      const choices = U.shuffle(chosenP.concat(chosenC)).map(String);
      return {
        chapterId: '4b-ch14',
        type: 'multiselect',
        fingerprint: `4b14-ms-${choices.join('-')}`,
        badge: 'Prime Hunter 質數獵人',
        prompt: `Select <strong>ALL prime numbers</strong> below:`,
        options: choices,
        answer: chosenP.map(String),
        explainEn: `Prime numbers have exactly 2 factors (1 and itself): <strong>${chosenP.sort((a, b) => a - b).join(', ')}</strong>.<br>Check the others: ${chosenC.map(c => c === 1 ? '1 is neither' : `${c} = ${U.getFactors(c)[1]} × ${c / U.getFactors(c)[1]}`).join('; ')}.`,
        explainZh: `質數只有「1 同佢自己」兩個因數：<strong>${chosenP.sort((a, b) => a - b).join(', ')}</strong>。<br>其餘嘅數：${chosenC.map(c => c === 1 ? '1 唔係質數' : `${c} = ${U.getFactors(c)[1]} × ${c / U.getFactors(c)[1]}`).join('；')}。`
      };
    }

    if (subtype === 3) {
      // Conceptual facts about prime/composite numbers (including GHPS WS 6.5 Challenge!)
      const facts = [
        { q: 'What is the <strong>smallest prime number</strong>?', ans: 2, en: '2 is the smallest prime number (and the only even prime number). Remember: 1 is NOT prime!', zh: '最小嘅質數係 <strong>2</strong>（而且係唯一嘅雙數質數）。記住 1 唔係質數呀！' },
        { q: 'What is the <strong>smallest composite number</strong>?', ans: 4, en: '1 is neither, 2 and 3 are prime, so <strong>4</strong> (factors: 1, 2, 4) is the smallest composite number!', zh: '1 既非質數亦非合成數，2 同 3 係質數，所以最小嘅合成數係 <strong>4</strong>！' },
        { q: 'What is the <strong>largest 2-digit prime number</strong>?', ans: 97, en: '99 (÷3), 98 (÷2), and <strong>97</strong> has only factors 1 and 97. So 97 is the largest 2-digit prime number!', zh: '99 可以被 3 整除，98 可以被 2 整除，<strong>97</strong> 係最大嘅兩位質數！' },
        { q: 'What is the <strong>sum</strong> of the <strong>largest 2-digit composite number</strong> and the <strong>smallest 2-digit prime number</strong>?', ans: 110, en: 'Largest 2-digit composite number = <strong>99</strong>. Smallest 2-digit prime number = <strong>11</strong>.<br>Sum = 99 + 11 = <strong>110</strong>!', zh: '最大兩位合成數係 <strong>99</strong>，最小兩位質數係 <strong>11</strong>。<br>總和 = 99 + 11 = <strong>110</strong>！' },
        { q: 'What is the <strong>difference</strong> between the <strong>largest 2-digit prime number</strong> and the <strong>smallest 2-digit composite number</strong>?', ans: 87, en: 'Largest 2-digit prime = <strong>97</strong>. Smallest 2-digit composite = <strong>10</strong>.<br>Difference = 97 − 10 = <strong>87</strong>!', zh: '最大兩位質數係 <strong>97</strong>，最小兩位合成數係 <strong>10</strong>。<br>相差 = 97 − 10 = <strong>87</strong>！' }
      ];
      const f = U.pick(facts);
      return {
        chapterId: '4b-ch14',
        type: 'number',
        fingerprint: `4b14-fact-${f.ans}-${f.q.length}`,
        badge: 'GHPS WS 6.5 質數挑戰',
        prompt: f.q,
        answer: f.ans,
        explainEn: f.en,
        explainZh: f.zh
      };
    }

    if (subtype === 4) {
      // GHPS WS 6.6 A: Express a number as a product of its prime factors!
      const bank = [
        { n: 24, ans: '2 × 2 × 2 × 3', wrong: ['2 × 3 × 4', '2 × 2 × 6', '3 × 8'] },
        { n: 36, ans: '2 × 2 × 3 × 3', wrong: ['4 × 9', '2 × 2 × 9', '2 × 3 × 6'] },
        { n: 45, ans: '3 × 3 × 5', wrong: ['5 × 9', '3 × 15', '2 × 3 × 5'] },
        { n: 60, ans: '2 × 2 × 3 × 5', wrong: ['4 × 3 × 5', '2 × 5 × 6', '2 × 3 × 10'] },
        { n: 66, ans: '2 × 3 × 11', wrong: ['6 × 11', '2 × 33', '2 × 3 × 7'] },
        { n: 84, ans: '2 × 2 × 3 × 7', wrong: ['4 × 3 × 7', '2 × 6 × 7', '2 × 2 × 21'] },
        { n: 90, ans: '2 × 3 × 3 × 5', wrong: ['2 × 5 × 9', '3 × 3 × 10', '2 × 3 × 15'] }
      ];
      const item = U.pick(bank);
      return {
        chapterId: '4b-ch14',
        type: 'mcq',
        fingerprint: `4b14-pf-${item.n}`,
        badge: 'GHPS WS 6.6 質因數連乘式',
        prompt: `Express <strong>${item.n}</strong> as a <strong>product of its prime factors</strong>:`,
        options: U.shuffle([item.ans, ...item.wrong]),
        answer: item.ans,
        explainEn: `Every factor in the product MUST be a <strong>prime number</strong> (2, 3, 5, 7, 11...)!<br>Using short division on ${item.n}: <strong>${item.n} = ${item.ans}</strong>.`,
        explainZh: `記住寫成<strong>質因數連乘式</strong>時，每一個數字都必須係<strong>質數</strong>（唔可以有 4, 6, 9, 10 等合成數）！<br>所以 <strong>${item.n} = ${item.ans}</strong>。`
      };
    }

    if (subtype === 5) {
      // GHPS WS 6.6 B & C: Find ALL prime factors of N! (Multi-select)
      const bank = [
        { n: 18, pf: ['2', '3'], pool: ['1', '2', '3', '6', '9', '18'] },
        { n: 30, pf: ['2', '3', '5'], pool: ['1', '2', '3', '5', '6', '15'] },
        { n: 42, pf: ['2', '3', '7'], pool: ['1', '2', '3', '6', '7', '14'] },
        { n: 64, pf: ['2'], pool: ['1', '2', '4', '8', '16', '32'] },
        { n: 50, pf: ['2', '5'], pool: ['1', '2', '5', '10', '25', '50'] },
        { n: 70, pf: ['2', '5', '7'], pool: ['1', '2', '5', '7', '10', '14'] }
      ];
      const item = U.pick(bank);
      return {
        chapterId: '4b-ch14',
        type: 'multiselect',
        fingerprint: `4b14-allpf-${item.n}`,
        badge: 'GHPS WS 6.6 找出所有質因數',
        prompt: `Select <strong>ALL prime factors</strong> of <strong>${item.n}</strong>:`,
        options: U.shuffle(item.pool),
        answer: item.pf,
        explainEn: `All factors of ${item.n} are: ${U.getFactors(item.n).join(', ')}.<br>Among them, the <strong>prime numbers</strong> (remember: 1 is NOT prime!) are: <strong>${item.pf.join(', ')}</strong>.`,
        explainZh: `先搵出 ${item.n} 嘅因數：${U.getFactors(item.n).join(', ')}。<br>再揀出入面嘅<strong>質數</strong>（記住 1 唔係質數！）：<strong>${item.pf.join(', ')}</strong>。`
      };
    }

    // Subtype 6: GHPS WS 6.5 Challenge 1 — "The product of two prime numbers must be a..."
    return {
      chapterId: '4b-ch14',
      type: 'mcq',
      fingerprint: `4b14-prod-two-primes`,
      badge: 'GHPS WS 6.5 挑戰題',
      prompt: `The <strong>product of two prime numbers</strong> (e.g. 2 × 3, or 3 × 5) must be a:`,
      options: ['Composite number', 'Prime number', 'Neither prime nor composite'],
      answer: 'Composite number',
      explainEn: `If you multiply two prime numbers p and q, the product (p × q) has at least 3 factors: 1, p, q, and (p × q).<br>So it MUST be a <strong>Composite number</strong>!`,
      explainZh: `兩個質數相乘（例如 2 × 3 = 6、5 × 5 = 25），結果除咗 1 同佢自己，仲可以被嗰兩個質數整除，所以一定係<strong>合成數 (Composite number)</strong>！`
    };
  };

  // --------------------------------------------------------------------------
  // 4B Chapter 15: Common Factors & H.C.F. (Upgraded with GHPS Timed Practice 7!)
  // --------------------------------------------------------------------------
  window.Generators['4b-ch15'] = function (level = 1) {
    const subtype = U.pickSubtype(level, [1, 3], [1, 2, 3, 7], [2, 4, 5, 6, 7]);

    if (subtype === 1) {
      // Find H.C.F. of 2 numbers (by listing / short division)
      const h = U.pick([4, 6, 8, 9, 10, 12, 14, 15, 16, 18]);
      const m1 = U.pick([2, 3, 4, 5]);
      let m2 = U.pick([3, 4, 5, 6, 7]);
      while (U.gcd(m1, m2) !== 1) m2 = U.randInt(2, 7);
      const a = h * m1;
      const b = h * m2;
      const lcmVal = U.lcm(a, b);
      const sdHtml = U.renderShortDivisionHTML([a, b], 'hcf');
      return {
        chapterId: '4b-ch15',
        type: 'number',
        fingerprint: `4b15-hcf2-${Math.min(a, b)}-${Math.max(a, b)}`,
        badge: 'Find H.C.F. 最大公因數',
        prompt: `Find the <strong>H.C.F.</strong> (Highest Common Factor) of <strong>${a}</strong> and <strong>${b}</strong>:`,
        answer: h,
        explainEn: `Use <strong>short division</strong> (divide by common prime factors until no common factor > 1 remains):${sdHtml}`,
        explainZh: `用<strong>短除法</strong>搵最大公因數（只乘左邊嘅公因數）：${sdHtml}`,
        diagnose: (u) => {
          if (Number(u) === lcmVal) return `哎呀！你計咗 L.C.M. (最小公倍數 ${lcmVal}) 呀！H.C.F. 係「最大公因數」，要細過或等於 ${Math.min(a, b)}，而且短除法只係乘左邊嗰行！`;
          if (h % Number(u) === 0 && Number(u) > 0 && Number(u) < h) return `${u} 係公因數，但未係「最大 (Highest)」嗰個呀！可以再除多步！`;
          return null;
        }
      };
    }

    if (subtype === 2) {
      // Find H.C.F. of 3 numbers (including GHPS Timed Practice 7 Q3 scale: 48, 72, 144!)
      const h = U.pick([4, 6, 8, 12, 16, 18, 24]);
      const mults = U.pick([[2, 3, 6], [2, 3, 4], [2, 3, 5], [3, 4, 5], [2, 4, 5], [3, 5, 7]]);
      const nums = mults.map(m => h * m);
      const sdHtml = U.renderShortDivisionHTML(nums, 'hcf');
      return {
        chapterId: '4b-ch15',
        type: 'number',
        fingerprint: `4b15-hcf3-${nums.join('-')}`,
        badge: 'GHPS TP7 三個數的H.C.F.',
        prompt: `Find the <strong>H.C.F.</strong> of <strong>${nums[0]}</strong>, <strong>${nums[1]}</strong> and <strong>${nums[2]}</strong>:`,
        answer: h,
        explainEn: `Divide ALL 3 numbers by their common prime factors, then carefully multiply all the left divisors:${sdHtml}`,
        explainZh: `搵三個數嘅 H.C.F. 時，一定要<strong>三個數同時整除</strong>先可以除落去，最後小心乘埋左邊所有除數（唔好乘錯呀！）：${sdHtml}`
      };
    }

    if (subtype === 3) {
      // Common factors of 2 numbers (multi-select)
      const h = U.pick([12, 16, 18, 20, 24]);
      const a = h * 2;
      const b = h * 3;
      const cf = U.getFactors(h);
      const pickedCF = U.shuffle(cf).slice(0, 4);
      const wrong = [];
      const used = new Set(cf);
      while (wrong.length < 2) {
        const w = U.randInt(2, h + 6);
        if (!used.has(w)) { used.add(w); wrong.push(w); }
      }
      const choices = U.shuffle(pickedCF.concat(wrong)).map(String);
      return {
        chapterId: '4b-ch15',
        type: 'multiselect',
        fingerprint: `4b15-cf-${a}-${b}-${choices.join('-')}`,
        badge: 'Common Factors 公因數',
        prompt: `Select <strong>ALL</strong> numbers below that are <strong>common factors</strong> of <strong>${a}</strong> and <strong>${b}</strong>:`,
        options: choices,
        answer: pickedCF.map(String),
        explainEn: `First find the H.C.F. of ${a} and ${b}, which is <strong>${h}</strong>.<br>All common factors are simply the factors of ${h}: <strong>${cf.join(', ')}</strong>.`,
        explainZh: `小貼士：搵到最大公因數 (${h}) 之後，${h} 嘅所有因數就係佢哋嘅全部公因數：<strong>${cf.join(', ')}</strong>！`
      };
    }

    if (subtype === 4) {
      // GHPS Timed Practice 7 Q5: Reverse H.C.F. multi-select!
      // "The H.C.F. of two numbers is H. If one number is A, what is/are the other number(s)?"
      const bank = [
        { h: 8, a: 48, good: ['40', '104'], bad: ['20', '30'], why: '48 = 8 × 6. The other number must be a multiple of 8 whose quotient with 8 shares NO common factor with 6: 40 (8×5 ✓) and 104 (8×13 ✓).' },
        { h: 6, a: 36, good: ['30', '42'], bad: ['18', '20'], why: '36 = 6 × 6. Check H.C.F.: H.C.F.(36, 30)=6 ✓, H.C.F.(36, 42)=6 ✓, while H.C.F.(36, 18)=18 ✗ and 20 is not divisible by 6.' },
        { h: 12, a: 36, good: ['24', '60'], bad: ['18', '72'], why: 'H.C.F.(36, 24)=12 ✓ and H.C.F.(36, 60)=12 ✓. Meanwhile H.C.F.(36, 72)=36 ✗ and 18 is not a multiple of 12.' },
        { h: 9, a: 27, good: ['18', '45'], bad: ['12', '54'], why: 'H.C.F.(27, 18)=9 ✓ and H.C.F.(27, 45)=9 ✓. Meanwhile H.C.F.(27, 54)=27 ✗ and 12 is not a multiple of 9.' }
      ];
      const item = U.pick(bank);
      return {
        chapterId: '4b-ch15',
        type: 'multiselect',
        fingerprint: `4b15-revhcf-${item.h}-${item.a}`,
        badge: 'GHPS TP7 必考逆向題',
        prompt: `The <strong>H.C.F.</strong> of two numbers is <strong>${item.h}</strong>. If one number is <strong>${item.a}</strong>, what is/are the other number(s)? (You may choose more than one answer.)`,
        options: U.shuffle(item.good.concat(item.bad)),
        answer: item.good,
        explainEn: `Check each option carefully:<br>${item.why}`,
        explainZh: `呢類題目有兩個條件要逐個選項檢查：<br>1️⃣ 另一個數必須係 <strong>${item.h} 嘅倍數</strong>；<br>2️⃣ 佢同 ${item.a} 嘅 H.C.F. 必須剛好等於 <strong>${item.h}</strong>（唔可以大過 ${item.h}！）。<br>符合條件嘅答案係：<strong>${item.good.join(' 及 ')}</strong>！`
      };
    }

    if (subtype === 5) {
      // GHPS Timed Practice 7 Q6: Conceptual H.C.F. Theorem!
      return {
        chapterId: '4b-ch15',
        type: 'mcq',
        fingerprint: `4b15-theorem-P`,
        badge: 'GHPS TP7 必考概念題',
        prompt: `The <strong>H.C.F. of X and Y is P</strong>. Which of the following is <strong>CORRECT</strong>?`,
        options: U.shuffle([
          'The factors of P are exactly the same as the common factors of X and Y.',
          'X, Y and P have exactly the same set of factors.',
          'The multiples of P are exactly the same as the common factors of X and Y.',
          'All the common factors of X and Y are completely different from the factors of P.'
        ]),
        answer: 'The factors of P are exactly the same as the common factors of X and Y.',
        explainEn: `Example: Let X = 12, Y = 18, then H.C.F. P = 6.<br>Common factors of 12 & 18: {1, 2, 3, 6}. Factors of 6: {1, 2, 3, 6} — <strong>exactly the same</strong>!`,
        explainZh: `用實際數字試一次就最清楚！假設 X = 12、Y = 18，咁 H.C.F. P = 6。<br>12 同 18 嘅公因數係 1, 2, 3, 6；而 6 嘅因數亦係 1, 2, 3, 6 — <strong>完全一樣</strong>！<br>（口訣：<strong>H.C.F. 嘅所有因數 = 所有公因數</strong>！）`
      };
    }

    if (subtype === 6) {
      // GHPS Timed Practice 7 Q9: Packing 3 fruits into maximum cartons!
      const h = U.pick([12, 16, 18, 24]);
      const [m1, m2, m3] = U.pick([[3, 5, 7], [2, 3, 5], [3, 4, 5], [2, 5, 7]]);
      const o = h * m1, a = h * m2, p = h * m3;
      const askPerCarton = Math.random() < 0.4;
      const sdHtml = U.renderShortDivisionHTML([o, a, p], 'hcf');
      return {
        chapterId: '4b-ch15',
        type: 'number',
        unit: askPerCarton ? 'oranges per carton' : 'cartons',
        fingerprint: `4b15-fruit-${o}-${a}-${p}-${askPerCarton}`,
        badge: 'GHPS TP7 H.C.F. 應用題',
        prompt: `A farmer has <strong>${o} oranges</strong>, <strong>${a} apples</strong> and <strong>${p} pears</strong>. He divides all of them equally into cartons, each with the same number of oranges, apples and pears respectively.<br>${askPerCarton ? 'When packing the <strong>maximum</strong> number of cartons, how many <strong>oranges</strong> are in each carton?' : 'At most how many <strong>cartons</strong> can be packed?'}`,
        answer: askPerCarton ? m1 : h,
        explainEn: `Keyword: "divides equally" & "<strong>at most</strong>" → find the <strong>H.C.F.</strong>!${sdHtml}${askPerCarton ? `Each carton has ${o} ÷ ${h} = <strong>${m1} oranges</strong> (also ${m2} apples and ${m3} pears — look at the bottom row of short division!).` : `So at most <strong>${h} cartons</strong> can be packed.`}`,
        explainZh: `見到「平均分 (divides equally)」同「最多 (at most)」→ 用 <strong>H.C.F.</strong>！${sdHtml}${askPerCarton ? `每箱橙嘅數量 = ${o} ÷ ${h} = <strong>${m1} 個</strong>（短除法底行第一個數就係啦！）。` : `所以最多可以裝成 <strong>${h} 箱</strong>。`}`
      };
    }

    // Subtype 7: GHPS Timed Practice 7 Q10: Cutting rectangular cardboard into largest equal squares!
    const h = U.pick([6, 8, 9, 12, 15, 18]);
    const [m1, m2] = U.pick([[2, 3], [3, 4], [3, 5], [2, 5], [4, 5]]);
    const w = h * m1, l = h * m2;
    const sdHtml = U.renderShortDivisionHTML([w, l], 'hcf');
    return {
      chapterId: '4b-ch15',
      type: 'number',
      unit: 'cm',
      fingerprint: `4b15-cardboard-${w}-${l}`,
      badge: 'GHPS TP7 正方形切割應用題',
      prompt: `A rectangular cardboard is <strong>${l} cm long</strong> and <strong>${w} cm wide</strong>. It is divided into <strong>squares of the same size</strong> with no cardboard left. At most how many cm long is a side of each square?`,
      answer: h,
      explainEn: `The side of each square must divide both ${l} and ${w} evenly, and we want the largest ("at most") → find the <strong>H.C.F.</strong> of ${w} and ${l}!${sdHtml}So each square has a side of at most <strong>${h} cm</strong>.`,
      explainZh: `正方形嘅邊長必須同時整除長 (${l} cm) 同闊 (${w} cm)，而且要求「最長 (at most)」→ 搵 <strong>H.C.F.</strong>！${sdHtml}所以每個正方形邊長最長係 <strong>${h} cm</strong>。`
    };
  };

  // --------------------------------------------------------------------------
  // 4B Chapter 16: Common Multiples & L.C.M. (Upgraded with GHPS Timed Practice 7!)
  // --------------------------------------------------------------------------
  window.Generators['4b-ch16'] = function (level = 1) {
    const subtype = U.pickSubtype(level, [1, 2], [1, 2, 3, 5], [3, 4, 5, 6]);

    if (subtype === 1) {
      // Find L.C.M. of 2 numbers
      const pairs = [
        [6, 8], [8, 12], [9, 12], [10, 15], [12, 18], [14, 21],
        [15, 20], [16, 24], [18, 24], [12, 16], [15, 25], [20, 30], [8, 10], [6, 15]
      ];
      const [a, b] = U.pick(pairs);
      const ans = U.lcm(a, b);
      const hcfVal = U.gcd(a, b);
      const sdHtml = U.renderShortDivisionHTML([a, b], 'lcm');
      return {
        chapterId: '4b-ch16',
        type: 'number',
        fingerprint: `4b16-lcm2-${a}-${b}`,
        badge: 'Find L.C.M. 最小公倍數',
        prompt: `Find the <strong>L.C.M.</strong> (Least Common Multiple) of <strong>${a}</strong> and <strong>${b}</strong>:`,
        answer: ans,
        explainEn: `Use <strong>short division</strong> and multiply in an "L" shape (left divisors × bottom numbers):${sdHtml}`,
        explainZh: `用<strong>短除法</strong>搵最小公倍數，記住乘晒個「L 字形」（左邊 × 底行）：${sdHtml}`,
        diagnose: (u) => {
          if (Number(u) === hcfVal) return `你計咗 H.C.F. (最大公因數 ${hcfVal}) 呀！L.C.M. 係「最小公倍數」，要大過或等於 ${Math.max(a, b)}，短除法要乘埋底行（「L」字形）！`;
          if (Number(u) === a * b && a * b !== ans) return `${a * b} 係公倍數，但唔係「最小 (Least)」嗰個呀！因為 ${a} 同 ${b} 有公因數 ${hcfVal}，用短除法可以搵到最小公倍數 ${ans}。`;
          return null;
        }
      };
    }

    if (subtype === 2) {
      // Relation between Common Multiples and L.C.M. (explicitly in GHPS syllabus!)
      const l = U.pick([12, 15, 18, 20, 24, 30, 36, 40]);
      const nth = U.randInt(2, 5);
      const ord = nth === 2 ? '2nd' : nth === 3 ? '3rd' : `${nth}th`;
      const ans = l * nth;
      return {
        chapterId: '4b-ch16',
        type: 'number',
        fingerprint: `4b16-rel-${l}-${nth}`,
        badge: 'Common Multiples & L.C.M. 關係',
        prompt: `The <strong>L.C.M.</strong> of two numbers is <strong>${l}</strong>. What is their <strong>${ord} common multiple</strong>?`,
        answer: ans,
        explainEn: `All common multiples are <strong>multiples of the L.C.M.</strong>!<br>1st = ${l} × 1 = ${l}<br>${ord} = ${l} × ${nth} = <strong>${ans}</strong>.`,
        explainZh: `重要概念：所有公倍數都係<strong>最小公倍數 (L.C.M.) 嘅倍數</strong>！<br>第 ${nth} 個公倍數 = ${l} × ${nth} = <strong>${ans}</strong>。`
      };
    }

    if (subtype === 3) {
      // L.C.M. of 3 numbers
      const triples = [
        [4, 6, 8], [6, 8, 12], [4, 6, 9], [5, 10, 15], [6, 9, 12], [8, 12, 16], [3, 4, 6], [6, 10, 15]
      ];
      const nums = U.pick(triples);
      const ans = U.lcmList(nums);
      const sdHtml = U.renderShortDivisionHTML(nums, 'lcm');
      return {
        chapterId: '4b-ch16',
        type: 'number',
        fingerprint: `4b16-lcm3-${nums.join('-')}`,
        badge: 'L.C.M. of 3 Numbers 三個數的L.C.M.',
        prompt: `Find the <strong>L.C.M.</strong> of <strong>${nums[0]}</strong>, <strong>${nums[1]}</strong> and <strong>${nums[2]}</strong>:`,
        answer: ans,
        explainEn: `For 3-number L.C.M., keep dividing as long as <strong>at least 2 numbers</strong> share a prime factor, then multiply all left & bottom numbers:${sdHtml}`,
        explainZh: `三個數嘅 L.C.M. 短除法：只要有<strong>任何兩個數</strong>可以被同一個質數整除，就可以繼續除（除唔到嘅數照抄落去），最後乘晒「L」字形：${sdHtml}`
      };
    }

    if (subtype === 4) {
      // GHPS Timed Practice 7 Q7: Reverse L.C.M.!
      // "The L.C.M. of two numbers is 60. One number is 15. Which of the following could be the other number?"
      const bank = [
        { L: 60, a: 15, ans: 20, bad: [30, 10, 45] },
        { L: 48, a: 16, ans: 12, bad: [8, 24, 32] },
        { L: 72, a: 18, ans: 24, bad: [36, 9, 12] },
        { L: 90, a: 15, ans: 18, bad: [30, 45, 20] },
        { L: 40, a: 8, ans: 20, bad: [16, 12, 4] }
      ];
      const item = U.pick(bank);
      return {
        chapterId: '4b-ch16',
        type: 'mcq',
        fingerprint: `4b16-revlcm-${item.L}-${item.a}`,
        badge: 'GHPS TP7 必考逆向題',
        prompt: `The <strong>L.C.M.</strong> of two numbers is <strong>${item.L}</strong>. One of the numbers is <strong>${item.a}</strong>. Which of the following could be the <strong>other number</strong>?`,
        options: U.uniqueOptions(item.ans, item.bad),
        answer: String(item.ans),
        explainEn: `Check the L.C.M. of ${item.a} with each choice:<br>• L.C.M.(${item.a}, <strong>${item.ans}</strong>) = <strong>${item.L}</strong> ✓<br>• Beware of traps like ${item.bad[0]}: L.C.M.(${item.a}, ${item.bad[0]}) = ${U.lcm(item.a, item.bad[0])} ≠ ${item.L}!`,
        explainZh: `逐個選項驗算一次 L.C.M.！<br>• ${item.a} 同 <strong>${item.ans}</strong> 嘅 L.C.M. = <strong>${item.L}</strong> ✓<br>• 小心陷阱：${item.a} 同 ${item.bad[0]} 嘅 L.C.M. 係 ${U.lcm(item.a, item.bad[0])}，唔係 ${item.L} 呀！`
      };
    }

    if (subtype === 5) {
      // GHPS Timed Practice 7 Q8: Cutting a rope into pieces of X cm or Y cm with none left!
      const pairs = [[30, 45], [20, 30], [18, 24], [15, 25], [24, 36], [12, 18], [16, 24]];
      const [a, b] = U.pick(pairs);
      const ans = U.lcm(a, b);
      const sdHtml = U.renderShortDivisionHTML([a, b], 'lcm');
      return {
        chapterId: '4b-ch16',
        type: 'number',
        unit: 'cm',
        fingerprint: `4b16-rope-${a}-${b}`,
        badge: 'GHPS TP7 L.C.M. 應用題',
        prompt: `A rope can be cut into pieces of lengths <strong>${a} cm</strong> or <strong>${b} cm</strong> without any rope left. The rope is <strong>at least</strong> how many cm long?`,
        answer: ans,
        explainEn: `The rope length must be a multiple of both ${a} and ${b}, and we want the smallest ("<strong>at least</strong>") → find the <strong>L.C.M.</strong>!${sdHtml}So the rope is at least <strong>${ans} cm</strong> long.`,
        explainZh: `條繩要同時可以被 ${a} cm 同 ${b} cm 剪完無剩，即係要搵公倍數；題目問「最少 (at least)」→ 搵 <strong>L.C.M.</strong>！${sdHtml}所以條繩最少長 <strong>${ans} cm</strong>。`
      };
    }

    // Subtype 6: GHPS Timed Practice 7 Q11: Packing eggs into boxes of X or Y with none left!
    const pairs = [[15, 18], [12, 16], [10, 14], [12, 15], [14, 21], [16, 20], [18, 24]];
    const [a, b] = U.pick(pairs);
    const ans = U.lcm(a, b);
    const sdHtml = U.renderShortDivisionHTML([a, b], 'lcm');
    return {
      chapterId: '4b-ch16',
      type: 'number',
      unit: 'eggs',
      fingerprint: `4b16-eggs-${a}-${b}`,
      badge: 'GHPS TP7 L.C.M. 應用題',
      prompt: `A farm produced some eggs today. If every <strong>${a} eggs</strong> were packed into a box, no eggs were left. If every <strong>${b} eggs</strong> were packed into a box, no eggs were left too. The farm produced <strong>at least</strong> how many eggs today?`,
      answer: ans,
      explainEn: `The number of eggs is a common multiple of ${a} and ${b}. Since the question asks for "<strong>at least</strong>", find the <strong>L.C.M.</strong>!${sdHtml}So the farm produced at least <strong>${ans} eggs</strong>.`,
      explainZh: `雞蛋總數要同時係 ${a} 同 ${b} 嘅倍數，而題目問「最少 (at least)」→ 搵 <strong>L.C.M.</strong>！${sdHtml}所以農場今日最少生產咗 <strong>${ans}</strong> 隻蛋。`
    };
  };

  // --------------------------------------------------------------------------
  // 4B Chapter 17: The Eight Directions (Supports Rotated North — GHPS Exam Style!)
  // --------------------------------------------------------------------------
  window.Generators['4b-ch17'] = function (level = 1) {
    // 8 clockwise compass directions starting from North
    const COMPASS = [
      { key: 'N', en: 'North', zh: '北方', opp: 'South' },
      { key: 'NE', en: 'Northeast', zh: '東北方', opp: 'Southwest' },
      { key: 'E', en: 'East', zh: '東方', opp: 'West' },
      { key: 'SE', en: 'Southeast', zh: '東南方', opp: 'Northwest' },
      { key: 'S', en: 'South', zh: '南方', opp: 'North' },
      { key: 'SW', en: 'Southwest', zh: '西南方', opp: 'Northeast' },
      { key: 'W', en: 'West', zh: '西方', opp: 'East' },
      { key: 'NW', en: 'Northwest', zh: '西北方', opp: 'Southeast' }
    ];

    // 8 clockwise screen offsets starting from Up (0 = Up, 1 = Top-Right, 2 = Right, ...)
    const SCREEN = [
      { dr: -1, dc: 0, labelEn: 'Up (top)', labelZh: '上方' },
      { dr: -1, dc: 1, labelEn: 'Top-Right', labelZh: '右上方' },
      { dr: 0, dc: 1, labelEn: 'Right', labelZh: '右方' },
      { dr: 1, dc: 1, labelEn: 'Bottom-Right', labelZh: '右下方' },
      { dr: 1, dc: 0, labelEn: 'Down (bottom)', labelZh: '下方' },
      { dr: 1, dc: -1, labelEn: 'Bottom-Left', labelZh: '左下方' },
      { dr: 0, dc: -1, labelEn: 'Left', labelZh: '左方' },
      { dr: -1, dc: -1, labelEn: 'Top-Left', labelZh: '左上方' }
    ];

    // Level 1: Standard North-up (0°) or occasional 90°; Level 2: 90°/180°/270° rotated North; Level 3: Any 45°/90° rotated North (never 0°!)
    const northIdx = level >= 3
      ? U.pick([1, 2, 3, 4, 5, 6, 7])
      : (level === 2 ? U.pick([2, 4, 6]) : 0);
    const northDeg = northIdx * 45;
    const northScreen = SCREEN[northIdx];

    const subtype = U.pickSubtype(level, [1, 2, 3], [1, 2], [1, 2]);

    if (subtype === 1 || subtype === 2) {
      const places = U.shuffle([
        { name: 'School', emoji: '🏫' },
        { name: 'Library', emoji: '📚' },
        { name: 'Park', emoji: '🌳' },
        { name: 'Bakery', emoji: '🧁' },
        { name: 'Bookshop', emoji: '📖' },
        { name: 'MTR', emoji: '🚇' },
        { name: 'Zoo', emoji: '🐼' },
        { name: 'Hospital', emoji: '🏥' },
        { name: 'Pool', emoji: '🏊' }
      ]);
      const grid = [
        [places[0], places[1], places[2]],
        [places[3], places[4], places[5]],
        [places[6], places[7], places[8]]
      ];
      // Pick compass direction (prioritise NE, SE, NW, SW!)
      const cIdx = Math.random() < 0.7 ? U.pick([1, 3, 5, 7]) : U.pick([0, 2, 4, 6]);
      const targetCompass = COMPASS[cIdx];
      const screenIdx = (northIdx + cIdx) % 8;
      const offset = SCREEN[screenIdx];
      const naiveDir = COMPASS[screenIdx]; // What a student gets if they forgot to check rotated N!
      const centerPlace = grid[1][1];
      const targetPlace = grid[1 + offset.dr][1 + offset.dc];
      const rotNoteEn = northIdx === 0
        ? 'North (N) points straight up.'
        : `<strong>Watch the compass!</strong> North (N) points to the <strong>${northScreen.labelEn}</strong> (${northDeg}° clockwise), NOT up! Going clockwise: N → NE → E → SE → S → SW → W → NW.`;
      const rotNoteZh = northIdx === 0
        ? '呢題北方 (N) 指向上方。'
        : `<strong>小心指南針方向！</strong>呢題嘅北方 (N) 指住<strong>${northScreen.labelZh}</strong>（唔係向上呀！）。由 N 開始順時針數：N → NE → E → SE → S → SW → W → NW。`;

      if (subtype === 1) {
        const opts = U.uniqueOptions(targetCompass.en, [naiveDir.en, targetCompass.opp, ...COMPASS.map(d => d.en)], 4);
        return {
          chapterId: '4b-ch17',
          type: 'mcq',
          fingerprint: `4b17-from-r${northIdx}-${centerPlace.name}-${targetPlace.name}-${targetCompass.key}`,
          badge: northIdx === 0 ? '8 Directions Map 八個方向地圖' : 'GHPS 旋轉指南針地圖 🧭',
          prompt: `Look carefully at the <strong>N (North) arrow</strong> on the map! What direction is the <strong>${targetPlace.name}</strong> from the <strong>${centerPlace.name}</strong>?`,
          diagram: { type: 'compass-map', grid, northDeg },
          options: opts,
          answer: targetCompass.en,
          explainEn: `${rotNoteEn}<br>Stand at <strong>${centerPlace.name}</strong> and look towards <strong>${targetPlace.name}</strong> (${offset.labelEn}) → <strong>${targetCompass.en}</strong>!`,
          explainZh: `${rotNoteZh}<br>企喺 <strong>${centerPlace.name}</strong> 望向 <strong>${targetPlace.name}</strong>（畫面${offset.labelZh}）→ 答案係 <strong>${targetCompass.en}（${targetCompass.zh}）</strong>！`,
          diagnose: (u) => {
            if (northIdx !== 0 && u === naiveDir.en) return `中咗旋轉指南針陷阱呀！你當咗上面係北 (N)，但睇清楚個紅色 N 箭咀，佢係指住<strong>${northScreen.labelZh}</strong>㗎！`;
            if (u === targetCompass.opp) return `小心反轉咗方向呀！題目係「from ${centerPlace.name}」(由 ${centerPlace.name} 出發望向 ${targetPlace.name})，你揀咗相反方向 (${targetCompass.opp})！`;
            return null;
          }
        };
      } else {
        const otherPlaces = places.filter(p => p.name !== targetPlace.name && p.name !== centerPlace.name).map(p => p.name);
        const naivePlace = grid[1 + SCREEN[cIdx].dr][1 + SCREEN[cIdx].dc];
        const opts = U.uniqueOptions(targetPlace.name, [naivePlace.name, ...otherPlaces], 4);
        return {
          chapterId: '4b-ch17',
          type: 'mcq',
          fingerprint: `4b17-walk-r${northIdx}-${centerPlace.name}-${targetCompass.key}-${targetPlace.name}`,
          badge: northIdx === 0 ? 'Compass Explorer 指南針探險' : 'GHPS 旋轉指南針探險 🧭',
          prompt: `Check the <strong>N (North) arrow</strong> first! Starting from the <strong>${centerPlace.name}</strong>, walk <strong>${targetCompass.en}</strong>. Which place do you reach?`,
          diagram: { type: 'compass-map', grid, northDeg },
          options: opts,
          answer: targetPlace.name,
          explainEn: `${rotNoteEn}<br>From ${centerPlace.name}, walking <strong>${targetCompass.en}</strong> means moving towards the <strong>${offset.labelEn}</strong> → you reach the <strong>${targetPlace.name}</strong>!`,
          explainZh: `${rotNoteZh}<br>由 ${centerPlace.name} 向 <strong>${targetCompass.en}（${targetCompass.zh}）</strong>行，即係向畫面嘅<strong>${offset.labelZh}</strong>行 → 到達 <strong>${targetPlace.name}</strong>！`,
          diagnose: (u) => {
            if (northIdx !== 0 && u === naivePlace.name && naivePlace.name !== targetPlace.name) {
              return `小心指南針轉咗位呀！你用咗「北向上」嘅方向去行（行咗去 ${naivePlace.name}），但呢題個 N 箭咀指住<strong>${northScreen.labelZh}</strong>㗎！`;
            }
            return null;
          }
        };
      }
    }

    // Subtype 3: Opposite direction / Between two directions (Lv.1 fundamentals)
    const pairs = [
      { a: 'North', b: 'East', mid: 'Northeast', zh: '東北方' },
      { a: 'South', b: 'East', mid: 'Southeast', zh: '東南方' },
      { a: 'North', b: 'West', mid: 'Northwest', zh: '西北方' },
      { a: 'South', b: 'West', mid: 'Southwest', zh: '西南方' }
    ];
    const p = U.pick(pairs);
    const askOpposite = Math.random() < 0.5;
    if (!askOpposite) {
      return {
        chapterId: '4b-ch17',
        type: 'mcq',
        fingerprint: `4b17-mid-${p.mid}`,
        badge: 'Compass Directions 指南針方向',
        prompt: `Which direction is halfway between <strong>${p.a}</strong> and <strong>${p.b}</strong>?`,
        diagram: { type: 'compass-rose' },
        options: U.shuffle(['Northeast', 'Southeast', 'Northwest', 'Southwest']),
        answer: p.mid,
        explainEn: `Halfway between ${p.a} and ${p.b} is <strong>${p.mid}</strong>!`,
        explainZh: `${p.a} 同 ${p.b} 正中間嘅方向係 <strong>${p.mid} (${p.zh})</strong>！`
      };
    } else {
      const d = U.pick(COMPASS.filter(x => x.key.length === 2));
      return {
        chapterId: '4b-ch17',
        type: 'mcq',
        fingerprint: `4b17-opp-${d.key}`,
        badge: 'Opposite Directions 相反方向',
        prompt: `What is the <strong>opposite direction</strong> of <strong>${d.en}</strong>?`,
        diagram: { type: 'compass-rose' },
        options: U.shuffle(['Northeast', 'Southeast', 'Northwest', 'Southwest']),
        answer: d.opp,
        explainEn: `North ↔ South, and East ↔ West. So the opposite of <strong>${d.en}</strong> is <strong>${d.opp}</strong>!`,
        explainZh: `北對南、東對西，所以 <strong>${d.en} (${d.zh})</strong> 嘅相反方向係 <strong>${d.opp}</strong>！`
      };
    }
  };

  // --------------------------------------------------------------------------
  // 4B Chapter 18: Bar Charts of Greater Frequency Counts (Upgraded with GHPS TP9 & Revision Quiz Q21!)
  // --------------------------------------------------------------------------
  window.Generators['4b-ch18'] = function (level = 1) {
    const subtype = U.pickSubtype(level, [1, 2], [2, 3, 4, 5], [3, 4, 5, 6]);

    if (subtype <= 3) {
      const themes = [
        { title: 'Books Borrowed in a Week', yLabel: 'Number of Books', labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], unit: 'books' },
        { title: 'Visitors to Hong Kong Science Museum', yLabel: 'Number of Visitors', labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], unit: 'visitors' },
        { title: 'Raffle Tickets Sold by P4 Classes', yLabel: 'Tickets Sold', labels: ['4A', '4B', '4C', '4D', '4E'], unit: 'tickets' },
        { title: 'Steps Walked in Charity Walk', yLabel: 'Steps', labels: ['Chloe', 'Emily', 'Grace', 'Hannah', 'Sophia'], unit: 'steps' }
      ];
      const theme = U.pick(themes);
      const scaleStep = U.pick([50, 100, 200, 500, 1000]);
      const halfStep = scaleStep / 2;
      const mults = U.shuffle([3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 5);
      const values = mults.map(m => m * halfStep);
      const maxVal = Math.ceil(Math.max(...values) / scaleStep) * scaleStep + scaleStep;

      const chartData = {
        type: 'bar-chart',
        title: theme.title,
        yLabel: theme.yLabel,
        labels: theme.labels,
        values,
        step: scaleStep,
        maxVal
      };

      if (subtype === 1) {
        const idx = U.randInt(0, 4);
        const ans = values[idx];
        return {
          chapterId: '4b-ch18',
          type: 'number',
          unit: theme.unit,
          fingerprint: `4b18-read-${theme.labels[idx]}-${ans}-${scaleStep}`,
          badge: 'Read Bar Chart 閱讀棒形圖',
          prompt: `Look at the bar chart below (each grid division represents <strong>${scaleStep}</strong>). What is the value for <strong>${theme.labels[idx]}</strong>?`,
          diagram: chartData,
          answer: ans,
          explainEn: `Each main division stands for <strong>${scaleStep}</strong> (and half a division stands for ${halfStep}).<br>Reading across from the top of the <strong>${theme.labels[idx]}</strong> bar gives <strong>${ans}</strong> ${theme.unit}.`,
          explainZh: `先睇清楚縱軸每一大格代表 <strong>${scaleStep}</strong>（半格代表 ${halfStep}）。<br>對準 <strong>${theme.labels[idx]}</strong> 條棒嘅頂部，讀數係 <strong>${ans}</strong>。`
        };
      }

      if (subtype === 2) {
        const maxV = Math.max(...values);
        const minV = Math.min(...values);
        const maxName = theme.labels[values.indexOf(maxV)];
        const minName = theme.labels[values.indexOf(minV)];
        const ans = maxV - minV;
        return {
          chapterId: '4b-ch18',
          type: 'number',
          unit: theme.unit,
          fingerprint: `4b18-diff-${maxV}-${minV}-${scaleStep}`,
          badge: 'Compare Data 比較數據',
          prompt: `According to the bar chart, what is the <strong>difference</strong> between the <strong>greatest</strong> and the <strong>smallest</strong> values?`,
          diagram: chartData,
          answer: ans,
          explainEn: `Greatest: ${maxName} = <strong>${maxV}</strong><br>Smallest: ${minName} = <strong>${minV}</strong><br>Difference = ${maxV} − ${minV} = <strong>${ans}</strong> ${theme.unit}.`,
          explainZh: `最大係 ${maxName} (<strong>${maxV}</strong>)，最小係 ${minName} (<strong>${minV}</strong>)。<br>相差 (Difference) = ${maxV} − ${minV} = <strong>${ans}</strong>。`
        };
      }

      // Subtype 3: GHPS TP9 Q7: Which two bars have a combined total of EXACTLY target?
      const i1 = 0, i2 = 3;
      const targetSum = values[i1] + values[i2];
      const correctPair = `${theme.labels[i1]} and ${theme.labels[i2]}`;
      const candidatePairs = [];
      for (let a = 0; a < 5; a++) {
        for (let b = a + 1; b < 5; b++) {
          if (values[a] + values[b] !== targetSum) {
            candidatePairs.push(`${theme.labels[a]} and ${theme.labels[b]}`);
          }
        }
      }
      return {
        chapterId: '4b-ch18',
        type: 'mcq',
        fingerprint: `4b18-pair-${targetSum}-${values.join('-')}`,
        badge: 'GHPS TP9 兩日總和配對',
        prompt: `Which two items below had a <strong>combined total</strong> of exactly <strong>${targetSum.toLocaleString()}</strong> ${theme.unit}?`,
        diagram: chartData,
        options: U.uniqueOptions(correctPair, candidatePairs),
        answer: correctPair,
        explainEn: `Read each bar carefully:<br>${theme.labels[i1]} = ${values[i1]}, ${theme.labels[i2]} = ${values[i2]}.<br>${values[i1]} + ${values[i2]} = <strong>${targetSum}</strong>!`,
        explainZh: `逐條棒讀出數值再加埋驗算：<br>${theme.labels[i1]} (${values[i1]}) + ${theme.labels[i2]} (${values[i2]}) = <strong>${targetSum}</strong>！`
      };
    }

    if (subtype === 4) {
      // GHPS Revision Quiz Q21: HUGE TRAP — "Remaining food" chart vs "Most popular" / "Sold"!
      const prepared = U.pick([40, 50, 60]);
      const step = 10;
      const foods = ['Hot dog', 'Sandwich', 'Corn', 'Chicken wing', 'Fruit salad'];
      const vals = U.shuffle([4, 8, 12, 24, 32]).map(v => Math.min(prepared - 4, v));
      const chartData = {
        type: 'bar-chart',
        title: 'Amount of REMAINING food in the tuck shop today',
        yLabel: 'Quantity (sets)',
        labels: foods,
        values: vals,
        step,
        maxVal: prepared
      };
      const askPopular = Math.random() < 0.5;
      if (askPopular) {
        const minRem = Math.min(...vals);
        const maxRem = Math.max(...vals);
        const ansFood = foods[vals.indexOf(minRem)];
        const trapFood = foods[vals.indexOf(maxRem)];
        return {
          chapterId: '4b-ch18',
          type: 'mcq',
          fingerprint: `4b18-rempop-${vals.join('-')}`,
          badge: 'GHPS Quiz 必考「剩餘量」陷阱題',
          prompt: `The tuck shop owner prepared <strong>${prepared} sets</strong> of each kind of food. The bar chart shows the amount of <strong>REMAINING (剩餘)</strong> food today. Which food was the <strong>MOST POPULAR (最受歡迎)</strong>?`,
          diagram: chartData,
          options: U.uniqueOptions(ansFood, [trapFood, ...foods], 4),
          answer: ansFood,
          explainEn: `<strong>WATCH OUT!</strong> The chart shows <strong>REMAINING</strong> food, NOT food sold!<br>The <strong>most popular</strong> food has the <strong>LEAST remaining</strong>: <strong>${ansFood}</strong> only has ${minRem} left (so ${prepared} − ${minRem} = ${prepared - minRem} sets were sold)!`,
          explainZh: `<strong>超級大陷阱！</strong>張圖顯示嘅係<strong>「剩低 (REMAINING)」</strong>嘅食物，唔係賣出嘅數量！<br><strong>最受歡迎</strong>＝賣得最多＝<strong>剩得最少</strong>！<br><strong>${ansFood}</strong> 只係剩低 ${minRem} 份（即係賣出咗 ${prepared} − ${minRem} = ${prepared - minRem} 份），係最受歡迎！`,
          diagnose: (u) => {
            if (u === trapFood) return `中咗「剩餘量」陷阱啦！${trapFood} 條棒最高，代表佢<strong>剩低最多</strong>（無人買），唔係賣得最多呀！最受歡迎應該揀剩得最少嗰個（${ansFood}）！`;
            return null;
          }
        };
      } else {
        const idx = U.randInt(0, 4);
        const rem = vals[idx];
        const sold = prepared - rem;
        return {
          chapterId: '4b-ch18',
          type: 'number',
          unit: 'sets sold',
          fingerprint: `4b18-remsold-${idx}-${rem}-${prepared}`,
          badge: 'GHPS Quiz 必考「剩餘量」陷阱題',
          prompt: `The tuck shop owner prepared <strong>${prepared} sets</strong> of each kind of food. The bar chart shows the amount of <strong>REMAINING</strong> food today. How many sets of <strong>${foods[idx]}</strong> were <strong>SOLD</strong> today?`,
          diagram: chartData,
          answer: sold,
          explainEn: `From the chart, <strong>${rem} sets</strong> of ${foods[idx]} are REMAINING.<br>Sold = Prepared − Remaining = ${prepared} − ${rem} = <strong>${sold} sets</strong>!`,
          explainZh: `小心審題！圖入面睇到 ${foods[idx]} <strong>剩低 ${rem} 份</strong>。<br>題目問<strong>賣出 (SOLD)</strong> 幾多份：${prepared} − ${rem} = <strong>${sold} 份</strong>！`,
          diagnose: (u) => {
            if (Number(u) === rem) return `${rem} 係圖上顯示嘅「剩餘數量 (remaining)」，題目問「賣出幾多 (sold)」呀！要用 ${prepared} − ${rem} = ${sold}！`;
            return null;
          }
        };
      }
    }

    if (subtype === 5) {
      // GHPS TP9 Q3: Paid $50 for breakfast (from chart) + newspaper $9 -> How much change?
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
      const fees = U.shuffle([14, 16, 18, 20, 22, 24]).slice(0, 5);
      const chartData = {
        type: 'bar-chart',
        title: "Renee's Breakfast Fee (Mon to Fri)",
        yLabel: 'Fee ($)',
        labels: days,
        values: fees,
        step: 4,
        maxVal: 28
      };
      const idx = U.randInt(0, 4);
      const bFee = fees[idx];
      const extraItem = U.randInt(7, 13);
      const paid = 50;
      const ans = paid - bFee - extraItem;
      return {
        chapterId: '4b-ch18',
        type: 'number',
        unit: 'dollars ($)',
        fingerprint: `4b18-change-${days[idx]}-${bFee}-${extraItem}`,
        badge: 'GHPS TP9 棒形圖找續題',
        prompt: `On <strong>${days[idx]}</strong>, Renee paid with a <strong>$${paid} banknote</strong> for her breakfast (shown in the bar chart) and also bought a newspaper for <strong>$${extraItem}</strong>. How much <strong>change</strong> did she receive?`,
        diagram: chartData,
        answer: ans,
        explainEn: `Step 1: From the bar chart, ${days[idx]}'s breakfast cost <strong>$${bFee}</strong>.<br>Step 2: Total spent = $${bFee} + $${extraItem} = $${bFee + extraItem}.<br>Step 3: Change = $${paid} − $${bFee + extraItem} = <strong>$${ans}</strong>!`,
        explainZh: `步驟 1：從棒形圖讀出 ${days[idx]} 早餐費係 <strong>$${bFee}</strong>。<br>步驟 2：總共使咗 = $${bFee} + $${extraItem} = $${bFee + extraItem}。<br>步驟 3：找續 = $${paid} − $${bFee + extraItem} = <strong>$${ans}</strong>！`,
        diagnose: (u) => {
          if (Number(u) === paid - bFee) return `唔好漏咗減埋份報紙 ($${extraItem}) 呀！$${paid} − $${bFee} − $${extraItem} = $${ans}！`;
          return null;
        }
      };
    }

    // Subtype 6: GHPS TP9 Q2: Average daily spending across 7 days (5 from chart + Sat + Sun)
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const targetAvg = U.pick([18, 20, 22, 24]);
    const total7 = targetAvg * 7;
    const fees = [targetAvg + 2, targetAvg, targetAvg - 2, targetAvg - 4, targetAvg + 4];
    const sum5 = fees.reduce((a, b) => a + b, 0);
    const sat = targetAvg - 1;
    const sun = total7 - sum5 - sat;
    const chartData = {
      type: 'bar-chart',
      title: "Renee's Breakfast Fee (Mon to Fri)",
      yLabel: 'Fee ($)',
      labels: days,
      values: fees,
      step: 4,
      maxVal: targetAvg + 8
    };
    return {
      chapterId: '4b-ch18',
      type: 'number',
      unit: 'dollars ($)',
      fingerprint: `4b18-avg7-${targetAvg}`,
      badge: 'GHPS TP9 平均數棒形圖',
      prompt: `Renee spent <strong>$${sat}</strong> on breakfast on Saturday and <strong>$${sun}</strong> on Sunday. Using the bar chart for Monday to Friday, what was her <strong>average daily</strong> breakfast fee from Monday to Sunday?`,
      diagram: chartData,
      answer: targetAvg,
      explainEn: `Step 1: Add all 5 days from the chart: ${fees.join(' + ')} = $${sum5}.<br>Step 2: Add Saturday & Sunday: $${sum5} + $${sat} + $${sun} = <strong>$${total7}</strong>.<br>Step 3: Divide by 7 days: $${total7} ÷ 7 = <strong>$${targetAvg}</strong>!`,
      explainZh: `步驟 1：先加晒星期一至五：${fees.join(' + ')} = $${sum5}。<br>步驟 2：再加星期六、日：$${sum5} + $${sat} + $${sun} = <strong>$${total7}</strong>。<br>步驟 3：除以 7 日：$${total7} ÷ 7 = <strong>$${targetAvg}</strong>！`
    };
  };

  // --------------------------------------------------------------------------
  // 4B Chapter 19: Making Bar Charts & Rounding (Upgraded with GHPS TP9 Q8 Grouping & Rounding!)
  // --------------------------------------------------------------------------
  window.Generators['4b-ch19'] = function (level = 1) {
    const subtype = U.pickSubtype(level, [1, 2], [1, 2, 3, 4], [2, 3, 4]);

    if (subtype === 1) {
      // Round off to nearest ten / hundred / thousand
      const places = [
        { name: 'nearest ten', zh: '十位', unit: 10, min: 120, max: 9890 },
        { name: 'nearest hundred', zh: '百位', unit: 100, min: 1120, max: 9890 },
        { name: 'nearest thousand', zh: '千位', unit: 1000, min: 11200, max: 89800 }
      ];
      const p = U.pick(places);
      let n = U.randInt(p.min, p.max);
      // Avoid already-exact multiples so rounding is meaningful
      if (n % p.unit === 0) n += U.randInt(1, p.unit - 1);
      const ans = Math.round(n / p.unit) * p.unit;
      const decidingDigit = Math.floor((n % p.unit) / (p.unit / 10));
      const roundUp = decidingDigit >= 5;
      return {
        chapterId: '4b-ch19',
        type: 'number',
        fingerprint: `4b19-round-${n}-${p.unit}`,
        badge: 'Rounding 四捨五入',
        prompt: `Round off <strong>${n.toLocaleString()}</strong> to the <strong>${p.name}</strong>:`,
        answer: ans,
        explainEn: `To round to the ${p.name}, look at the digit immediately to its right: <strong>${decidingDigit}</strong>.<br>Since ${decidingDigit} is ${roundUp ? '<strong>5 or greater</strong>, we round UP (+1)' : '<strong>less than 5</strong>, we keep the digit the same'} and change the digits to the right to 0.<br>Answer: <strong>${ans}</strong>.`,
        explainZh: `取近似值至<strong>${p.zh}</strong>，睇佢右邊嗰位數字：係 <strong>${decidingDigit}</strong>。<br>因為 ${decidingDigit} ${roundUp ? '<strong>大過或等於 5</strong>，要「五入」(進一)' : '<strong>細過 5</strong>，要「四捨」(捨去)'}，後面補 0。<br>答案：<strong>${ans}</strong>。`,
        diagnose: (u) => {
          const wrongDir = roundUp ? ans - p.unit : ans + p.unit;
          if (Number(u) === wrongDir) {
            return roundUp
              ? `睇右邊嗰位係 ${decidingDigit} (≥ 5)，記住「五入」要進一呀！所以係 ${ans}！`
              : `睇右邊嗰位係 ${decidingDigit} (< 5)，記住「四捨」唔使進一呀！所以係 ${ans}！`;
          }
          return null;
        }
      };
    }

    if (subtype === 2) {
      // Bar chart construction: Rounding table data before drawing a bar chart
      const scale = U.pick([100, 1000]);
      const placeName = scale === 100 ? 'nearest hundred' : 'nearest thousand';
      const placeZh = scale === 100 ? '百位' : '千位';
      const raw = scale === 100 ? U.randInt(125, 885) : U.randInt(1250, 8850);
      const rounded = Math.round(raw / scale) * scale;
      const units = rounded / scale;
      return {
        chapterId: '4b-ch19',
        type: 'number',
        unit: 'units (grid squares)',
        fingerprint: `4b19-draw-${raw}-${scale}`,
        badge: 'Making Bar Charts 製作棒形圖',
        prompt: `A school collected <strong>${raw.toLocaleString()}</strong> recycled bottles. To draw a bar chart where <strong>1 unit represents ${scale.toLocaleString()} bottles</strong>, we first round the data to the <strong>${placeName}</strong>. How many units tall should the bar be?`,
        answer: units,
        explainEn: `Step 1: Round ${raw.toLocaleString()} to the ${placeName} → <strong>${rounded.toLocaleString()}</strong>.<br>Step 2: Divide by the scale (${scale.toLocaleString()} per unit): ${rounded.toLocaleString()} ÷ ${scale.toLocaleString()} = <strong>${units} units</strong>.`,
        explainZh: `步驟 1：先將 ${raw.toLocaleString()} 四捨五入至${placeZh} → <strong>${rounded.toLocaleString()}</strong>。<br>步驟 2：每 1 格代表 ${scale.toLocaleString()}，所以要畫 ${rounded.toLocaleString()} ÷ ${scale.toLocaleString()} = <strong>${units} 格</strong>！`,
        diagnose: (u) => {
          if (Number(u) === rounded) return `你填咗近似值 (${rounded})！題目問嘅係棒形圖要畫「幾多格 (how many units)」呀：${rounded} ÷ ${scale} = ${units} 格！`;
          return null;
        }
      };
    }

    if (subtype === 3) {
      // Reverse rounding — which number rounds to X?
      const target = U.pick([300, 500, 700, 2000, 4000, 6000]);
      const isHundred = target < 1000;
      const step = isHundred ? 100 : 1000;
      const placeName = isHundred ? 'nearest hundred' : 'nearest thousand';
      const half = step / 2;
      const good = target + U.randInt(-half + 1, half - 1);
      const distractors = [
        target + half + U.randInt(1, Math.floor(half / 2)),
        target - half - U.randInt(1, Math.floor(half / 2)),
        target + step + U.randInt(1, 20)
      ];
      const opts = U.uniqueOptions(good, distractors);
      return {
        chapterId: '4b-ch19',
        type: 'mcq',
        fingerprint: `4b19-rev-${target}-${good}`,
        badge: 'Approximate Values 近似值推理',
        prompt: `Which of the following numbers becomes <strong>${target.toLocaleString()}</strong> when rounded off to the <strong>${placeName}</strong>?`,
        options: opts,
        answer: String(good),
        explainEn: `Numbers from <strong>${target - half}</strong> to <strong>${target + half - 1}</strong> round off to ${target.toLocaleString()} (nearest ${isHundred ? 'hundred' : 'thousand'}).<br>Only <strong>${good}</strong> falls in this range!`,
        explainZh: `由 <strong>${target - half}</strong> 到 <strong>${target + half - 1}</strong> 之間嘅數，四捨五入先會等於 ${target.toLocaleString()}，所以答案係 <strong>${good}</strong>！`
      };
    }

    // Subtype 4: GHPS TP9 Q8: Group items into category (Meat / Seafood / Vegetable), sum, and round to nearest ten!
    const cats = [
      { name: 'Meat', zh: '肉類', items: ['Beef', 'Lamb', 'Pork'] },
      { name: 'Seafood', zh: '海鮮', items: ['Shrimps', 'Squids', 'Shellfish'] },
      { name: 'Vegetable', zh: '蔬菜', items: ['Tomatoes', 'Lettuce', 'Corn'] }
    ];
    const counts = {};
    cats.forEach(c => c.items.forEach(it => { counts[it] = U.randInt(18, 46); }));
    const targetCat = U.pick(cats);
    const exactSum = targetCat.items.reduce((acc, it) => acc + counts[it], 0);
    const roundedSum = Math.round(exactSum / 10) * 10;
    const allList = U.shuffle(cats.flatMap(c => c.items)).map(it => `${it}: ${counts[it]}`).join(' • ');
    return {
      chapterId: '4b-ch19',
      type: 'number',
      unit: 'plates (rounded)',
      fingerprint: `4b19-cat-${targetCat.name}-${exactSum}`,
      badge: 'GHPS TP9 分類統計與四捨五入',
      prompt: `A barbecue restaurant sold these plates yesterday:<div class="quote-box" style="font-size:0.95rem;">${allList}</div>Find the total plates of <strong>${targetCat.name}</strong> sold, and <strong>round off to the nearest ten</strong> to prepare a bar chart:`,
      answer: roundedSum,
      explainEn: `Step 1: Pick ONLY <strong>${targetCat.name}</strong> items: ${targetCat.items.map(it => `${it} (${counts[it]})`).join(' + ')} = <strong>${exactSum}</strong>.<br>Step 2: Round ${exactSum} to the nearest ten → <strong>${roundedSum}</strong>!`,
      explainZh: `步驟 1：小心分類，只揀 <strong>${targetCat.name}（${targetCat.zh}）</strong>：${targetCat.items.map(it => `${it} (${counts[it]})`).join(' + ')} = <strong>${exactSum}</strong>。<br>步驟 2：將 ${exactSum} 四捨五入至十位 → <strong>${roundedSum}</strong>！`,
      diagnose: (u) => {
        if (Number(u) === exactSum && exactSum !== roundedSum) return `你計啱咗總數 (${exactSum})，但唔記得將佢<strong>四捨五入至十位 (round to nearest ten)</strong> → ${roundedSum}！`;
        return null;
      }
    };
  };
})();
