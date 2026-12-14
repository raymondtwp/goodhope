// ============================================================================
// GHPS P4 Maths — Book 4B Generators (Chapters 12 - 19)
// ============================================================================
window.Generators = window.Generators || {};

(function () {
  const U = window.MathsUtils;

  // --------------------------------------------------------------------------
  // 4B Chapter 12: Multiples
  // --------------------------------------------------------------------------
  window.Generators['4b-ch12'] = function () {
    const subtype = U.randInt(1, 3);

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

    // Subtype 3: Largest multiple of X smaller than Y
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
  };

  // --------------------------------------------------------------------------
  // 4B Chapter 13: Factors
  // --------------------------------------------------------------------------
  window.Generators['4b-ch13'] = function () {
    const subtype = U.randInt(1, 3);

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

    // Subtype 3: Relation between factors and multiples
    const f = U.randInt(3, 12);
    const k = U.randInt(3, 9);
    const m = f * k;
    const askFactor = Math.random() < 0.5;
    if (askFactor) {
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
    } else {
      return {
        chapterId: '4b-ch13',
        type: 'number',
        fingerprint: `4b13-both-${m}`,
        badge: 'Special Property 特別性質',
        prompt: `What number is <strong>BOTH</strong> a factor of <strong>${m}</strong> AND a multiple of <strong>${m}</strong>?`,
        answer: m,
        explainEn: `The largest factor of ${m} is <strong>${m}</strong>, and the smallest multiple of ${m} is also <strong>${m}</strong>!`,
        explainZh: `${m} 最大嘅因數係佢自己 (${m})，最小嘅倍數都係佢自己 (${m})，所以同時係因數又係倍數嘅數就係 <strong>${m}</strong>！`
      };
    }
  };

  // --------------------------------------------------------------------------
  // 4B Chapter 14: Prime Numbers & Composite Numbers (up to 100)
  // --------------------------------------------------------------------------
  window.Generators['4b-ch14'] = function () {
    const subtype = U.randInt(1, 3);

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

    // Subtype 3: Conceptual facts about prime/composite numbers
    const facts = [
      { q: 'What is the <strong>smallest prime number</strong>?', ans: 2, en: '2 is the smallest prime number (and the only even prime number). Remember: 1 is NOT prime!', zh: '最小嘅質數係 <strong>2</strong>（而且係唯一嘅雙數質數）。記住 1 唔係質數呀！' },
      { q: 'What is the <strong>smallest composite number</strong>?', ans: 4, en: '1 is neither, 2 and 3 are prime, so <strong>4</strong> (factors: 1, 2, 4) is the smallest composite number!', zh: '1 既非質數亦非合成數，2 同 3 係質數，所以最小嘅合成數係 <strong>4</strong>！' },
      { q: 'What is the <strong>largest 2-digit prime number</strong>?', ans: 97, en: '99 (÷3), 98 (÷2), and <strong>97</strong> has only factors 1 and 97. So 97 is the largest 2-digit prime number!', zh: '99 可以被 3 整除，98 可以被 2 整除，<strong>97</strong> 係最大嘅兩位質數！' },
      { q: 'What is the <strong>only even prime number</strong>?', ans: 2, en: 'Every other even number is divisible by 2, so <strong>2</strong> is the only even prime number.', zh: '其他所有雙數都可以被 2 整除，所以 <strong>2</strong> 係唯一一個雙數質數！' }
    ];
    const f = U.pick(facts);
    return {
      chapterId: '4b-ch14',
      type: 'number',
      fingerprint: `4b14-fact-${f.ans}-${f.q.length}`,
      badge: 'Prime Facts 質數小知識',
      prompt: f.q,
      answer: f.ans,
      explainEn: f.en,
      explainZh: f.zh
    };
  };

  // --------------------------------------------------------------------------
  // 4B Chapter 15: Common Factors & H.C.F.
  // --------------------------------------------------------------------------
  window.Generators['4b-ch15'] = function () {
    const subtype = U.randInt(1, 3);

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
      // Find H.C.F. of 3 numbers
      const h = U.pick([3, 4, 5, 6, 8, 12]);
      const mults = U.pick([[2, 3, 4], [2, 3, 5], [3, 4, 5], [2, 4, 5], [1, 2, 3]]);
      const nums = mults.map(m => h * m);
      const sdHtml = U.renderShortDivisionHTML(nums, 'hcf');
      return {
        chapterId: '4b-ch15',
        type: 'number',
        fingerprint: `4b15-hcf3-${nums.join('-')}`,
        badge: 'H.C.F. of 3 Numbers 三個數的H.C.F.',
        prompt: `Find the <strong>H.C.F.</strong> of <strong>${nums[0]}</strong>, <strong>${nums[1]}</strong> and <strong>${nums[2]}</strong>:`,
        answer: h,
        explainEn: `Divide ALL 3 numbers by their common prime factors:${sdHtml}`,
        explainZh: `搵三個數嘅 H.C.F. 時，一定要<strong>三個數同時整除</strong>先可以除落去：${sdHtml}`
      };
    }

    // Subtype 3: Common factors of 2 numbers (multi-select)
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
  };

  // --------------------------------------------------------------------------
  // 4B Chapter 16: Common Multiples & L.C.M.
  // --------------------------------------------------------------------------
  window.Generators['4b-ch16'] = function () {
    const subtype = U.randInt(1, 3);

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

    // Subtype 3: L.C.M. of 3 numbers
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
  };

  // --------------------------------------------------------------------------
  // 4B Chapter 17: The Eight Directions
  // --------------------------------------------------------------------------
  window.Generators['4b-ch17'] = function () {
    const DIRS = [
      { key: 'N', en: 'North', zh: '北方', dr: -1, dc: 0, opp: 'South' },
      { key: 'NE', en: 'Northeast', zh: '東北方', dr: -1, dc: 1, opp: 'Southwest' },
      { key: 'E', en: 'East', zh: '東方', dr: 0, dc: 1, opp: 'West' },
      { key: 'SE', en: 'Southeast', zh: '東南方', dr: 1, dc: 1, opp: 'Northwest' },
      { key: 'S', en: 'South', zh: '南方', dr: 1, dc: 0, opp: 'North' },
      { key: 'SW', en: 'Southwest', zh: '西南方', dr: 1, dc: -1, opp: 'Northeast' },
      { key: 'W', en: 'West', zh: '西方', dr: 0, dc: -1, opp: 'East' },
      { key: 'NW', en: 'Northwest', zh: '西北方', dr: -1, dc: -1, opp: 'Southeast' }
    ];

    const subtype = U.randInt(1, 3);

    if (subtype === 1 || subtype === 2) {
      // 3x3 Neighborhood Map Grid!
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
      // Center is index 4 (row 1, col 1)
      const grid = [
        [places[0], places[1], places[2]],
        [places[3], places[4], places[5]],
        [places[6], places[7], places[8]]
      ];
      // Pick a direction from center (emphasize the 4 intermediate directions NE, SE, NW, SW!)
      const targetDir = U.pick(DIRS.filter(d => ['NE', 'SE', 'NW', 'SW'].includes(d.key) || Math.random() < 0.35));
      const centerPlace = grid[1][1];
      const targetPlace = grid[1 + targetDir.dr][1 + targetDir.dc];

      if (subtype === 1) {
        // "What direction is X from Center?"
        const opts = U.uniqueOptions(targetDir.en, DIRS.map(d => d.en));
        return {
          chapterId: '4b-ch17',
          type: 'mcq',
          fingerprint: `4b17-from-${centerPlace.name}-${targetPlace.name}-${targetDir.key}`,
          badge: '8 Directions Map 八個方向地圖',
          prompt: `Look at the map below (North is at the top). What direction is the <strong>${targetPlace.name}</strong> from the <strong>${centerPlace.name}</strong>?`,
          diagram: { type: 'compass-map', grid },
          options: opts,
          answer: targetDir.en,
          explainEn: `Stand at the <strong>${centerPlace.name}</strong> ("from ${centerPlace.name}") and look towards the <strong>${targetPlace.name}</strong>.<br>It is in the <strong>${targetDir.en}</strong> direction!`,
          explainZh: `秘訣：題目寫「<strong>from ${centerPlace.name}</strong>」，即係企喺 <strong>${centerPlace.name}</strong> 望去 <strong>${targetPlace.name}</strong>！<br>方向係 <strong>${targetDir.en} (${targetDir.zh})</strong>。`,
          diagnose: (u) => {
            if (u === targetDir.opp) return `小心反轉咗方向呀！題目係「from ${centerPlace.name}」(由 ${centerPlace.name} 出發望向 ${targetPlace.name})，你揀咗相反方向 (${targetDir.opp})！`;
            return null;
          }
        };
      } else {
        // "Start at Center, walk [Direction]. Where do you arrive?"
        const otherPlaces = places.filter(p => p.name !== targetPlace.name && p.name !== centerPlace.name).map(p => p.name);
        const opts = U.uniqueOptions(targetPlace.name, otherPlaces);
        return {
          chapterId: '4b-ch17',
          type: 'mcq',
          fingerprint: `4b17-walk-${centerPlace.name}-${targetDir.key}-${targetPlace.name}`,
          badge: 'Compass Explorer 指南針探險',
          prompt: `Starting from the <strong>${centerPlace.name}</strong>, walk <strong>${targetDir.en}</strong>. Which place do you reach?`,
          diagram: { type: 'compass-map', grid },
          options: opts,
          answer: targetPlace.name,
          explainEn: `From the centre (${centerPlace.name}), moving <strong>${targetDir.en}</strong> leads directly to the <strong>${targetPlace.name}</strong>!`,
          explainZh: `由中間嘅 ${centerPlace.name} 向 <strong>${targetDir.en} (${targetDir.zh})</strong> 行，就會到達 <strong>${targetPlace.name}</strong>！`
        };
      }
    }

    // Subtype 3: Opposite direction / Between two directions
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
      const d = U.pick(DIRS.filter(x => x.key.length === 2));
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
  // 4B Chapter 18: Bar Charts of Greater Frequency Counts (Interpret)
  // --------------------------------------------------------------------------
  window.Generators['4b-ch18'] = function () {
    const themes = [
      { title: 'Books Borrowed in a Week', yLabel: 'Number of Books', labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], unit: 'books' },
      { title: 'Visitors to Hong Kong Science Museum', yLabel: 'Number of Visitors', labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], unit: 'visitors' },
      { title: 'Raffle Tickets Sold by P4 Classes', yLabel: 'Tickets Sold', labels: ['4A', '4B', '4C', '4D', '4E'], unit: 'tickets' },
      { title: 'Steps Walked in Charity Walk', yLabel: 'Steps', labels: ['Chloe', 'Emily', 'Grace', 'Hannah', 'Sophia'], unit: 'steps' }
    ];
    const theme = U.pick(themes);
    const scaleStep = U.pick([50, 100, 200, 500, 1000]);
    const halfStep = scaleStep / 2;
    // Generate 5 distinct values as multiples of halfStep (between 2 and 9 half-steps)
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

    const subtype = U.randInt(1, 3);

    if (subtype === 1) {
      // Read a specific bar value (including half-unit!)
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
      // Difference between the highest and lowest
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

    // Subtype 3: Total of 2 specific bars
    const i1 = U.randInt(0, 2);
    const i2 = U.randInt(3, 4);
    const ans = values[i1] + values[i2];
    return {
      chapterId: '4b-ch18',
      type: 'number',
      unit: theme.unit,
      fingerprint: `4b18-sum-${values[i1]}-${values[i2]}-${scaleStep}`,
      badge: 'Sum from Bar Chart 數據總和',
      prompt: `What is the <strong>total</strong> of <strong>${theme.labels[i1]}</strong> and <strong>${theme.labels[i2]}</strong>?`,
      diagram: chartData,
      answer: ans,
      explainEn: `${theme.labels[i1]} = ${values[i1]}, and ${theme.labels[i2]} = ${values[i2]}.<br>Total = ${values[i1]} + ${values[i2]} = <strong>${ans}</strong> ${theme.unit}.`,
      explainZh: `${theme.labels[i1]} 係 ${values[i1]}，${theme.labels[i2]} 係 ${values[i2]}。<br>總數 = ${values[i1]} + ${values[i2]} = <strong>${ans}</strong>。`
    };
  };

  // --------------------------------------------------------------------------
  // 4B Chapter 19: Making Bar Charts & Rounding (Approximate Values)
  // --------------------------------------------------------------------------
  window.Generators['4b-ch19'] = function () {
    const subtype = U.randInt(1, 3);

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

    // Subtype 3: Reverse rounding — which number rounds to X?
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
  };
})();
