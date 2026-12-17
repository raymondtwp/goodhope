// ============================================================================
// GHPS P4 Maths — Core Utilities & Book 4A Generators (Chapters 1 - 10)
// ============================================================================

window.MathsUtils = (function () {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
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

  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      [a, b] = [b, a % b];
    }
    return a;
  }

  function gcdList(nums) {
    return nums.reduce((acc, n) => gcd(acc, n));
  }

  function lcm(a, b) {
    return Math.abs(a * b) / gcd(a, b);
  }

  function lcmList(nums) {
    return nums.reduce((acc, n) => lcm(acc, n));
  }

  function isPrime(n) {
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    for (let i = 3; i * i <= n; i += 2) {
      if (n % i === 0) return false;
    }
    return true;
  }

  function getFactors(n) {
    const f = [];
    for (let i = 1; i * i <= n; i++) {
      if (n % i === 0) {
        f.push(i);
        if (i !== n / i) f.push(n / i);
      }
    }
    return f.sort((a, b) => a - b);
  }

  function uniqueOptions(correct, candidates, count = 4) {
    const set = new Set([String(correct)]);
    const opts = [String(correct)];
    for (const c of shuffle(candidates)) {
      const s = String(c);
      if (!set.has(s) && s !== 'NaN' && s !== 'undefined') {
        set.add(s);
        opts.push(s);
        if (opts.length >= count) break;
      }
    }
    let fallback = 1;
    while (opts.length < count) {
      const num = Number(correct);
      const val = isNaN(num) ? `Option ${fallback}` : String(num + fallback * 3);
      if (!set.has(val)) {
        set.add(val);
        opts.push(val);
      }
      fallback++;
    }
    return shuffle(opts);
  }

  // Generate short division HTML table for HCF or LCM of 2 or 3 numbers
  function renderShortDivisionHTML(nums, mode = 'hcf') {
    let cur = nums.slice();
    const steps = [];
    const primes = [2, 3, 5, 7, 11, 13, 17, 19];

    if (mode === 'hcf') {
      let changed = true;
      while (changed) {
        changed = false;
        for (const p of primes) {
          if (cur.every(n => n % p === 0)) {
            steps.push({ divisor: p, row: cur.slice() });
            cur = cur.map(n => n / p);
            changed = true;
            break;
          }
        }
      }
    } else {
      // LCM short division: divide while at least 2 numbers are divisible by a prime
      let changed = true;
      while (changed) {
        changed = false;
        for (const p of primes) {
          const countDiv = cur.filter(n => n % p === 0).length;
          if (countDiv >= 2) {
            steps.push({ divisor: p, row: cur.slice() });
            cur = cur.map(n => (n % p === 0 ? n / p : n));
            changed = true;
            break;
          }
        }
      }
    }

    if (steps.length === 0) {
      return `<div class="short-div-note">No common prime factor greater than 1. (除了 1 之外沒有其他公因數)</div>`;
    }

    let html = `<div class="short-div-box"><table class="short-div-table">`;
    for (const s of steps) {
      html += `<tr><td class="sd-div">${s.divisor}</td>`;
      s.row.forEach((v, idx) => {
        const cls = idx === 0 ? 'sd-cell sd-first' : 'sd-cell';
        html += `<td class="${cls}">${v}</td>`;
      });
      html += `</tr>`;
    }
    html += `<tr><td class="sd-div-empty"></td>`;
    cur.forEach(v => {
      html += `<td class="sd-last">${v}</td>`;
    });
    html += `</tr></table>`;

    const divisors = steps.map(s => s.divisor);
    if (mode === 'hcf') {
      const ans = divisors.reduce((a, b) => a * b, 1);
      html += `<div class="sd-formula">H.C.F. = ${divisors.join(' × ')} = <strong>${ans}</strong></div>`;
    } else {
      const allFactors = divisors.concat(cur.filter(v => v > 1));
      const ans = allFactors.reduce((a, b) => a * b, 1);
      html += `<div class="sd-formula">L.C.M. = ${divisors.join(' × ')} × ${cur.join(' × ')} = <strong>${ans}</strong></div>`;
    }
    html += `</div>`;
    return html;
  }

  const NAMES = [
    'Chloe', 'Emily', 'Sophia', 'Grace', 'Hannah', 'Natalie',
    'Audrey', 'Claire', 'Charlotte', 'Rachel', 'Phoebe', 'Valerie',
    'Isabella', 'Joyce', 'Bernice', 'Kylie', 'Tiffany', 'Megan'
  ];

  const ITEMS_PACK = [
    { item: 'stickers', container: 'packs', zh: '貼紙' },
    { item: 'coloured pencils', container: 'boxes', zh: '顏色筆' },
    { item: 'cookies', container: 'tins', zh: '曲奇餅' },
    { item: 'origami papers', container: 'packets', zh: '摺紙' },
    { item: 'storybooks', container: 'shelves', zh: '故事書' },
    { item: 'beads', container: 'bags', zh: '珠仔' },
    { item: 'marbles', container: 'jars', zh: '波子' },
    { item: 'chocolates', container: 'boxes', zh: '朱古力' },
    { item: 'hair clips', container: 'cards', zh: '髮夾' },
    { item: 'postcards', container: 'sets', zh: '明信片' }
  ];

  function pickSubtype(level, lv1, lv2, lv3) {
    const lv = Number(level) || 1;
    if (lv >= 3) return pick(lv3);
    if (lv === 2) return pick(lv2);
    return pick(lv1);
  }

  return {
    randInt,
    pick,
    pickSubtype,
    shuffle,
    gcd,
    gcdList,
    lcm,
    lcmList,
    isPrime,
    getFactors,
    uniqueOptions,
    renderShortDivisionHTML,
    NAMES,
    ITEMS_PACK
  };
})();

// ============================================================================
// Syllabus Metadata (All 18 Chapters from GHPS Book 4A & 4B)
// ============================================================================
window.SYLLABUS = [
  // Book 4A
  { id: '4a-ch1', book: '4A', ch: 1, titleEn: 'Properties of Multiplication', titleZh: '乘法的性質（分配性質）', icon: '✨', color: '#8b5cf6' },
  { id: '4a-ch2', book: '4A', ch: 2, titleEn: 'Multiplication', titleZh: '兩位數乘兩／三位數及估算', icon: '✖️', color: '#ec4899' },
  { id: '4a-ch3', book: '4A', ch: 3, titleEn: 'Word Problems (Multiplication)', titleZh: '乘法及混合運算應用題', icon: '📖', color: '#f59e0b' },
  { id: '4a-ch4', book: '4A', ch: 4, titleEn: 'Division', titleZh: '兩位數除兩／三位數及估算', icon: '➗', color: '#10b981' },
  { id: '4a-ch5', book: '4A', ch: 5, titleEn: 'Word Problems (Division)', titleZh: '除法應用題', icon: '🧩', color: '#06b6d4' },
  { id: '4a-ch6', book: '4A', ch: 6, titleEn: 'Divisibility', titleZh: '整除性 (2, 3, 5, 10)', icon: '🔍', color: '#6366f1' },
  { id: '4a-ch7', book: '4A', ch: 7, titleEn: 'Rhombus', titleZh: '菱形的認識', icon: '💠', color: '#e11d48' },
  { id: '4a-ch8', book: '4A', ch: 8, titleEn: 'Relations among Quadrilaterals', titleZh: '四邊形之間的關係', icon: '🔷', color: '#7c3aed' },
  { id: '4a-ch9', book: '4A', ch: 9, titleEn: 'Dissecting Shapes', titleZh: '分割圖形', icon: '✂️', color: '#f97316' },
  { id: '4a-ch10', book: '4A', ch: 10, titleEn: 'Forming Shapes', titleZh: '拼砌圖形', icon: '🧱', color: '#14b8a6' },
  // Book 4B
  { id: '4b-ch12', book: '4B', ch: 12, titleEn: 'Multiples', titleZh: '倍數', icon: '🚀', color: '#3b82f6' },
  { id: '4b-ch13', book: '4B', ch: 13, titleEn: 'Factors', titleZh: '因數', icon: '🔑', color: '#a855f7' },
  { id: '4b-ch14', book: '4B', ch: 14, titleEn: 'Prime & Composite Numbers', titleZh: '質數與合成數 (1-100)', icon: '🌟', color: '#eab308' },
  { id: '4b-ch15', book: '4B', ch: 15, titleEn: 'Common Factors & H.C.F.', titleZh: '公因數與最大公因數', icon: '🏆', color: '#ef4444' },
  { id: '4b-ch16', book: '4B', ch: 16, titleEn: 'Common Multiples & L.C.M.', titleZh: '公倍數與最小公倍數', icon: '🎯', color: '#0ea5e9' },
  { id: '4b-ch17', book: '4B', ch: 17, titleEn: 'The Eight Directions', titleZh: '八個方向與指南針', icon: '🧭', color: '#22c55e' },
  { id: '4b-ch18', book: '4B', ch: 18, titleEn: 'Bar Charts (Greater Counts)', titleZh: '較大數據的棒形圖（閱讀）', icon: '📊', color: '#f43f5e' },
  { id: '4b-ch19', book: '4B', ch: 19, titleEn: 'Making Bar Charts & Rounding', titleZh: '近似值（四捨五入）與製作棒形圖', icon: '📏', color: '#8b5cf6' }
];

// ============================================================================
// Book 4A Question Generators
// ============================================================================
window.Generators = window.Generators || {};

(function () {
  const U = window.MathsUtils;

  // --------------------------------------------------------------------------
  // 4A Chapter 1: Properties of Multiplication (Distributive, Scaling & Factor Balancing)
  // --------------------------------------------------------------------------
  window.Generators['4a-ch1'] = function (level = 1) {
    const subtype = U.pickSubtype(level, [1, 2, 4, 6], [2, 3, 5, 7, 9, 10], [3, 5, 7, 8, 9, 10]);

    if (subtype === 1) {
      // Factoring out common multiplier: a × b + a × c = a × (b + c)
      const a = U.randInt(12, 48);
      const targetSum = U.pick([10, 20, 30, 50, 100]);
      const b = U.randInt(Math.floor(targetSum * 0.2), Math.floor(targetSum * 0.7));
      const c = targetSum - b;
      const ans = a * targetSum;
      return {
        chapterId: '4a-ch1',
        type: 'number',
        fingerprint: `4a1-add-${a}-${b}-${c}`,
        badge: 'Distributive Property 分配性質',
        prompt: `Use the distributive property of multiplication to calculate quickly:`,
        mathDisplay: `${a} × ${b} + ${a} × ${c} = ?`,
        answer: ans,
        explainEn: `Both terms share the common factor <strong>${a}</strong>.<br>Step 1: Group them: ${a} × (${b} + ${c})<br>Step 2: Add inside the brackets: ${b} + ${c} = ${targetSum}<br>Step 3: Multiply: ${a} × ${targetSum} = <strong>${ans}</strong>.`,
        explainZh: `兩組數都有共同嘅「${a}」，可以用<strong>乘法分配性質</strong>抽出來計快好多！<br>步驟 1：抽出 ${a} → ${a} × (${b} + ${c})<br>步驟 2：先計括號入面：${b} + ${c} = ${targetSum}<br>步驟 3：再乘：${a} × ${targetSum} = <strong>${ans}</strong>。`,
        diagnose: (userVal) => {
          if (Number(userVal) === a + b + c) return '你係咪唔小心將啲數加晒埋一齊？記住要「乘」唔係「加」呀！ (Remember to multiply, not add all the numbers!)';
          if (Number(userVal) === a * b + c) return `小心！${a} 係要乘以 (${b} + ${c})，唔係只乘 ${b} 呀！`;
          return null;
        }
      };
    }

    if (subtype === 2) {
      // Subtraction distributive property: a × b - a × c = a × (b - c)
      const a = U.randInt(11, 45);
      const diff = U.pick([10, 20, 30, 50, 100]);
      const c = U.randInt(6, 35);
      const b = c + diff;
      const ans = a * diff;
      return {
        chapterId: '4a-ch1',
        type: 'number',
        fingerprint: `4a1-sub-${a}-${b}-${c}`,
        badge: 'Distributive Property 分配性質',
        prompt: `Calculate using the distributive property of multiplication:`,
        mathDisplay: `${a} × ${b} − ${a} × ${c} = ?`,
        answer: ans,
        explainEn: `Both parts are multiplied by <strong>${a}</strong>.<br>Step 1: ${a} × (${b} − ${c})<br>Step 2: ${b} − ${c} = ${diff}<br>Step 3: ${a} × ${diff} = <strong>${ans}</strong>.`,
        explainZh: `兩邊都有乘 <strong>${a}</strong>，先抽出 ${a}，將 ${b} 減 ${c}！<br>步驟 1：${a} × (${b} − ${c})<br>步驟 2：${b} − ${c} = ${diff}<br>步驟 3：${a} × ${diff} = <strong>${ans}</strong>。`
      };
    }

    if (subtype === 3) {
      // Smart mental math: e.g. 24 × 101 or 35 × 99
      const a = U.randInt(13, 68);
      const isPlus = Math.random() < 0.5;
      const b = isPlus ? U.pick([101, 102, 51, 21]) : U.pick([99, 98, 49, 19]);
      const base = isPlus ? (b > 100 ? 100 : (b > 50 ? 50 : 20)) : (b > 90 ? 100 : (b > 40 ? 50 : 20));
      const delta = Math.abs(b - base);
      const ans = a * b;
      const sign = isPlus ? '+' : '−';
      return {
        chapterId: '4a-ch1',
        type: 'number',
        fingerprint: `4a1-split-${a}-${b}`,
        badge: 'Smart Computation 巧算',
        prompt: `Split ${b} as (${base} ${sign} ${delta}) and use the distributive property to calculate:`,
        mathDisplay: `${a} × ${b} = ?`,
        answer: ans,
        explainEn: `Rewrite ${b} as (${base} ${sign} ${delta}):<br>Step 1: ${a} × (${base} ${sign} ${delta})<br>Step 2: = ${a} × ${base} ${sign} ${a} × ${delta}<br>Step 3: = ${a * base} ${sign} ${a * delta} = <strong>${ans}</strong>.`,
        explainZh: `將 ${b} 拆開做 (${base} ${sign} ${delta}) 會易計好多：<br>步驟 1：${a} × (${base} ${sign} ${delta})<br>步驟 2：= ${a} × ${base} ${sign} ${a} × ${delta}<br>步驟 3：= ${a * base} ${sign} ${a * delta} = <strong>${ans}</strong>。`,
        diagnose: (userVal) => {
          if (Number(userVal) === a * base + (isPlus ? delta : -delta)) {
            return `記住 ${a} 要分別乘以 ${base} 同埋 ${delta}，唔好漏咗乘 ${delta} 呀！(Remember to multiply ${a} by ${delta} too!)`;
          }
          return null;
        }
      };
    }

    if (subtype === 4) {
      // Fill in the missing number in a distributive equation (MCQ)
      const a = U.randInt(6, 19);
      const b = U.randInt(11, 29);
      const c = U.randInt(4, 18);
      const isPlus = Math.random() < 0.6;
      const sign = isPlus ? '+' : '−';
      const bigB = isPlus ? b : b + c;
      const ans = a;
      const opts = U.uniqueOptions(ans, [bigB, c, bigB + c, a + 1, a * 2]);
      return {
        chapterId: '4a-ch1',
        type: 'mcq',
        fingerprint: `4a1-fill-${a}-${bigB}-${c}-${sign}`,
        badge: 'Equation Match 等式配對',
        prompt: `Which number should be put in the box [ ? ] so that both sides are equal?`,
        mathDisplay: `${a} × (${bigB} ${sign} ${c}) = [ ? ] × ${bigB} ${sign} ${a} × ${c}`,
        options: opts,
        answer: String(ans),
        explainEn: `By the distributive property: <strong>a × (b ${sign} c) = a × b ${sign} a × c</strong>.<br>Here, ${a} is multiplied by both ${bigB} and ${c}, so [ ? ] = <strong>${ans}</strong>.`,
        explainZh: `根據乘法分配性質：<strong>a × (b ${sign} c) = a × b ${sign} a × c</strong>。<br>括號外面嘅 ${a} 要分別乘入去 ${bigB} 同 ${c}，所以 [ ? ] = <strong>${ans}</strong>。`
      };
    }

    if (subtype === 5) {
      // GHPS Timed Practice 1 style: Algebraic letters! If (28 + 61) × A = 61 × A + A × B, then B = ?
      const x = U.randInt(14, 49);
      let y = U.randInt(51, 89);
      while (y === x) y = U.randInt(51, 89);
      const isPlus = Math.random() < 0.7;
      const sign = isPlus ? '+' : '−';
      const bigX = isPlus ? x : y;
      const smallY = isPlus ? y : x;
      return {
        chapterId: '4a-ch1',
        type: 'number',
        fingerprint: `4a1-alg-${bigX}-${smallY}-${sign}`,
        badge: 'GHPS Style 德望校本題',
        prompt: `Find the value of <strong>B</strong> using the distributive property of multiplication:`,
        mathDisplay: isPlus
          ? `If (${bigX} + ${smallY}) × A = ${smallY} × A + A × B, then B = ?`
          : `If (${bigX} − ${smallY}) × A = ${bigX} × A − A × B, then B = ?`,
        answer: isPlus ? bigX : smallY,
        explainEn: `By the distributive property:<br>(${bigX} ${sign} ${smallY}) × A = ${bigX} × A ${sign} ${smallY} × A.<br>Comparing both sides, <strong>B = ${isPlus ? bigX : smallY}</strong>!`,
        explainZh: `用乘法分配性質展開左邊：<br>(${bigX} ${sign} ${smallY}) × A = ${bigX} × A ${sign} ${smallY} × A。<br>對比左右兩邊（記住 A × B = B × A），所以 <strong>B = ${isPlus ? bigX : smallY}</strong>！`
      };
    }

    if (subtype === 6) {
      // GHPS Timed Practice 1 Q1 style: 1015 × 20 = 20 × (1000 + ?)
      const base = U.pick([1000, 2000, 500, 100]);
      const extra = U.randInt(6, 48);
      const total = base + extra;
      const mult = U.pick([15, 20, 25, 30, 40]);
      return {
        chapterId: '4a-ch1',
        type: 'number',
        fingerprint: `4a1-decomp-${total}-${mult}`,
        badge: 'GHPS Style 德望校本題',
        prompt: `Fill in the missing number so both sides are equal:`,
        mathDisplay: `${total} × ${mult} = ${mult} × (${base} + [ ? ])`,
        answer: extra,
        explainEn: `Split ${total} into ${base} + <strong>${extra}</strong>:<br>${total} × ${mult} = ${mult} × (${base} + ${extra}). So [ ? ] = <strong>${extra}</strong>.`,
        explainZh: `將 ${total} 拆開成 ${base} + <strong>${extra}</strong>，再利用乘法交換性質調位，所以 [ ? ] = <strong>${extra}</strong>。`
      };
    }

    if (subtype === 7) {
      // GHPS Revision Quiz Q9: Which expression equals 89 × 71? -> 90 × 71 − 71
      const tens = U.pick([40, 50, 60, 70, 80, 90]);
      const a = tens - 1; // e.g. 89
      let b = U.randInt(23, 87);
      if (b % 10 === 0) b += 1;
      const correct = `${tens} × ${b} − ${b}`;
      const d1 = `${tens - 10} × 9 × ${b}`;
      const d2 = `${tens} − 1 × ${b}`;
      const d3 = `${Math.floor(b / 10) * 10} + ${b % 10} × ${a}`;
      return {
        chapterId: '4a-ch1',
        type: 'mcq',
        fingerprint: `4a1-revq9-${a}-${b}`,
        badge: 'GHPS Quiz 分配性質辨識',
        prompt: `Which of the following gives the exact same result as <strong>${a} × ${b}</strong>?`,
        options: U.shuffle([correct, d1, d2, d3]),
        answer: correct,
        explainEn: `Rewrite ${a} as (${tens} − 1):<br>${a} × ${b} = (${tens} − 1) × ${b} = <strong>${tens} × ${b} − 1 × ${b} = ${correct}</strong>.<br>Beware: "${d2}" has no brackets, so multiplication happens before subtraction!`,
        explainZh: `將 ${a} 睇成 (${tens} − 1)：<br>${a} × ${b} = (${tens} − 1) × ${b} = <strong>${tens} × ${b} − ${b}</strong>！<br>小心陷阱：「${d2}」同「${d3}」無括號，會變咗先乘後加減，所以係錯嘅！`
      };
    }

    if (subtype === 8) {
      // GHPS Revision Quiz Q11: If 16 × 15 = ▲, then 48 × 3 × 5 = ? -> ▲ × 3
      const baseA = U.pick([12, 14, 16, 18, 24]);
      const [f1, f2] = U.pick([[3, 5], [2, 7], [3, 4], [4, 5], [2, 9]]);
      const baseB = f1 * f2;
      const scale = U.pick([2, 3, 4, 5]);
      const bigA = baseA * scale;
      const ans = `▲ × ${scale}`;
      const opts = U.uniqueOptions(ans, ['▲ × 2', '▲ × 3', '▲ × 4', '▲ × 5', '▲ × 6'], 4);
      return {
        chapterId: '4a-ch1',
        type: 'mcq',
        fingerprint: `4a1-revq11-${baseA}-${baseB}-${scale}`,
        badge: 'GHPS Quiz 必考倍數代換',
        prompt: `Given that <strong>${baseA} × ${baseB} = ▲</strong>, express <strong>${bigA} × ${f1} × ${f2}</strong> using <strong>▲</strong>:`,
        mathDisplay: `${bigA} × ${f1} × ${f2} = ?`,
        options: opts,
        answer: ans,
        explainEn: `We do NOT need to calculate ▲ as a number!<br>Step 1: Group ${f1} × ${f2} = <strong>${baseB}</strong>.<br>Step 2: Notice ${bigA} = ${baseA} × <strong>${scale}</strong>.<br>Step 3: ${bigA} × ${f1} × ${f2} = (${baseA} × ${scale}) × ${baseB} = (${baseA} × ${baseB}) × ${scale} = <strong>${ans}</strong>!`,
        explainZh: `呢題係德望 Revision Quiz 必考「符號代換題」（唔使計出 ▲ 係幾多！）：<br>步驟 1：先將後面兩個數乘埋：${f1} × ${f2} = <strong>${baseB}</strong>。<br>步驟 2：睇前面：${bigA} 係 ${baseA} 嘅 <strong>${scale} 倍</strong>（${baseA} × ${scale} = ${bigA}）。<br>步驟 3：所以 ${bigA} × ${baseB} = (${baseA} × ${baseB}) × ${scale} = <strong>${ans}</strong>！`
      };
    }

    if (subtype === 9) {
      // GHPS Revision WS Q11: Factor balancing e.g. 23 × 45 = [ ? ] × 15
      const a = U.randInt(13, 39);
      const smallB = U.pick([12, 15, 16, 18, 20, 25]);
      const k = U.pick([2, 3, 4]);
      const bigB = smallB * k;
      const ans = a * k;
      return {
        chapterId: '4a-ch1',
        type: 'number',
        fingerprint: `4a1-bal-${a}-${bigB}-${smallB}`,
        badge: 'GHPS WS 乘法等式平衡',
        prompt: `Find the missing number so both sides are equal:`,
        mathDisplay: `${a} × ${bigB} = [ ? ] × ${smallB}`,
        answer: ans,
        explainEn: `Compare ${bigB} and ${smallB}: ${bigB} ÷ ${smallB} = <strong>${k}</strong> (divided by ${k}).<br>To keep the product equal, multiply ${a} by ${k}: ${a} × ${k} = <strong>${ans}</strong>!`,
        explainZh: `唔使乘晒出嚟！睇右邊：${bigB} 變成 ${smallB}（除咗 <strong>${k}</strong>），所以左邊個 ${a} 要<strong>乘返 ${k}</strong> 先會相等：<br>${a} × ${k} = <strong>${ans}</strong>！`
      };
    }

    // Subtype 10: GHPS Revision WS Q31 & Q33: Faster method (125 × 64 OR 996 × 38)
    if (Math.random() < 0.5) {
      const k = U.pick([3, 4, 5, 6, 7, 8, 9]);
      const b = 8 * k;
      const ans = 125 * b;
      return {
        chapterId: '4a-ch1',
        type: 'number',
        fingerprint: `4a1-125x-${b}`,
        badge: 'GHPS WS 巧算 (125 × 8)',
        prompt: `Use a faster method (splitting ${b} = 8 × ${k}) to calculate:`,
        mathDisplay: `125 × ${b} = ?`,
        answer: ans,
        explainEn: `Split ${b} into 8 × ${k}, because 125 × 8 = <strong>1000</strong>!<br>125 × ${b} = (125 × 8) × ${k} = 1000 × ${k} = <strong>${ans}</strong>.`,
        explainZh: `見到 125 就搵好朋友「8」（125 × 8 = 1000）！<br>125 × ${b} = 125 × 8 × ${k} = 1000 × ${k} = <strong>${ans}</strong>！`
      };
    } else {
      const delta = U.pick([2, 3, 4, 5]);
      const near1000 = 1000 - delta;
      const b = U.randInt(18, 48);
      const ans = near1000 * b;
      return {
        chapterId: '4a-ch1',
        type: 'number',
        fingerprint: `4a1-99x-${near1000}-${b}`,
        badge: 'GHPS WS 巧算 (接近1000)',
        prompt: `Use a faster method (rewrite ${near1000} as 1000 − ${delta}) to calculate:`,
        mathDisplay: `${near1000} × ${b} = ?`,
        answer: ans,
        explainEn: `Rewrite ${near1000} as (1000 − ${delta}):<br>(1000 − ${delta}) × ${b} = 1000 × ${b} − ${delta} × ${b} = ${1000 * b} − ${delta * b} = <strong>${ans}</strong>.`,
        explainZh: `將 ${near1000} 寫成 (1000 − ${delta}) 用分配律計快好多：<br>= 1000 × ${b} − ${delta} × ${b} = ${1000 * b} − ${delta * b} = <strong>${ans}</strong>！`
      };
    }
  };

  // --------------------------------------------------------------------------
  // 4A Chapter 2: Multiplication (2x2, 3x2, Commutative/Associative, Estimation, Challenge)
  // --------------------------------------------------------------------------
  window.Generators['4a-ch2'] = function (level = 1) {
    const subtype = U.pickSubtype(level, [1, 3, 5], [2, 3, 4, 5, 8], [2, 6, 7, 8, 9]);

    if (subtype === 1) {
      // 2-digit x 2-digit
      const a = U.randInt(14, 96);
      const b = U.randInt(13, 89);
      const ans = a * b;
      const ones = b % 10;
      const tens = Math.floor(b / 10) * 10;
      return {
        chapterId: '4a-ch2',
        type: 'number',
        fingerprint: `4a2-2x2-${a}-${b}`,
        badge: '2-Digit × 2-Digit 兩位乘兩位',
        prompt: `Calculate:`,
        mathDisplay: `${a} × ${b} = ?`,
        answer: ans,
        explainEn: `Break ${b} into ${tens} + ${ones}:<br>Step 1: ${a} × ${ones} = ${a * ones}<br>Step 2: ${a} × ${tens} = ${a * tens}<br>Step 3: ${a * ones} + ${a * tens} = <strong>${ans}</strong>.`,
        explainZh: `用直式分兩步計：<br>步驟 1：先乘個位 → ${a} × ${ones} = ${a * ones}<br>步驟 2：再乘十位（記得補個 0！）→ ${a} × ${tens} = ${a * tens}<br>步驟 3：加埋一齊 → ${a * ones} + ${a * tens} = <strong>${ans}</strong>。`,
        diagnose: (u) => {
          if (Number(u) === a * ones + a * Math.floor(b / 10)) {
            return '哎呀！乘十位嗰行唔記得補「0」呀！(You forgot to put a 0 in the units place when multiplying by the tens digit!)';
          }
          return null;
        }
      };
    }

    if (subtype === 2) {
      // 3-digit x 2-digit
      const a = U.randInt(112, 689);
      const b = U.randInt(12, 78);
      const ans = a * b;
      const ones = b % 10;
      const tens = Math.floor(b / 10) * 10;
      return {
        chapterId: '4a-ch2',
        type: 'number',
        fingerprint: `4a2-3x2-${a}-${b}`,
        badge: '3-Digit × 2-Digit 三位乘兩位',
        prompt: `Calculate:`,
        mathDisplay: `${a} × ${b} = ?`,
        answer: ans,
        explainEn: `Break ${b} into ${tens} + ${ones}:<br>Step 1: ${a} × ${ones} = ${a * ones}<br>Step 2: ${a} × ${tens} = ${a * tens}<br>Step 3: ${a * ones} + ${a * tens} = <strong>${ans}</strong>.`,
        explainZh: `三位數乘兩位數，一樣分兩步：<br>步驟 1：${a} × ${ones} = ${a * ones}<br>步驟 2：${a} × ${tens} = ${a * tens}<br>步驟 3：${a * ones} + ${a * tens} = <strong>${ans}</strong>。`
      };
    }

    if (subtype === 3) {
      // Commutative & Associative Property (Smart pairing: 25x4=100, 125x8=1000, 50x2=100, 20x5=100)
      const pairs = [
        { x: 4, y: 25, prod: 100 },
        { x: 25, y: 4, prod: 100 },
        { x: 8, y: 125, prod: 1000 },
        { x: 2, y: 50, prod: 100 },
        { x: 5, y: 20, prod: 100 }
      ];
      const p = U.pick(pairs);
      const mid = U.randInt(13, 67);
      const ans = p.prod * mid;
      return {
        chapterId: '4a-ch2',
        type: 'number',
        fingerprint: `4a2-assoc-${p.x}-${mid}-${p.y}`,
        badge: 'Commutative & Associative 交換與結合性質',
        prompt: `Use the commutative and associative properties of multiplication to calculate quickly:`,
        mathDisplay: `${p.x} × ${mid} × ${p.y} = ?`,
        answer: ans,
        explainEn: `Pair up the "friendly numbers" <strong>${p.x}</strong> and <strong>${p.y}</strong> first!<br>Step 1: (${p.x} × ${p.y}) × ${mid}<br>Step 2: = ${p.prod} × ${mid}<br>Step 3: = <strong>${ans}</strong>.`,
        explainZh: `搵出「好朋友數字」<strong>${p.x} × ${p.y} = ${p.prod}</strong> 先乘！<br>步驟 1：用乘法交換同結合性質調位 → (${p.x} × ${p.y}) × ${mid}<br>步驟 2：= ${p.prod} × ${mid} = <strong>${ans}</strong>。`
      };
    }

    if (subtype === 4) {
      // Estimation
      const a = U.randInt(18, 88);
      const b = U.randInt(112, 489);
      const ra = Math.round(a / 10) * 10;
      const rb = Math.round(b / 100) * 100;
      const est = ra * rb;
      const opts = U.uniqueOptions(est, [est + 1000, Math.max(1000, est - 1000), est * 10, Math.round(est / 10), (ra + 10) * rb]);
      return {
        chapterId: '4a-ch2',
        type: 'mcq',
        fingerprint: `4a2-est-${a}-${b}`,
        badge: 'Estimation 估算',
        prompt: `Which of the following is the BEST estimate for the product below?`,
        mathDisplay: `${b} × ${a} ≈ ?`,
        options: opts,
        answer: String(est),
        explainEn: `Round each number to its largest place value first:<br>Step 1: ${b} ≈ <strong>${rb}</strong> (nearest hundred)<br>Step 2: ${a} ≈ <strong>${ra}</strong> (nearest ten)<br>Step 3: ${rb} × ${ra} = <strong>${est}</strong>.`,
        explainZh: `估算乘法時，先把每個數四捨五入到最高位：<br>步驟 1：${b} ≈ <strong>${rb}</strong><br>步驟 2：${a} ≈ <strong>${ra}</strong><br>步驟 3：${rb} × ${ra} = <strong>${est}</strong>。`
      };
    }

    if (subtype === 5) {
      // GHPS Timed Practice 1 Q5/Q6 style: Trailing zeros multiplication (e.g. 20 × 320 or 120 × 99)
      const a = U.randInt(2, 9) * 10;
      const b = U.randInt(12, 85) * 10;
      const ans = a * b;
      return {
        chapterId: '4a-ch2',
        type: 'number',
        fingerprint: `4a2-zeros-${a}-${b}`,
        badge: 'GHPS Style 尾數有零乘法',
        prompt: `Calculate quickly:`,
        mathDisplay: `${a} × ${b} = ?`,
        answer: ans,
        explainEn: `Step 1: Ignore the trailing zeros first: ${a / 10} × ${b / 10} = ${(a / 10) * (b / 10)}.<br>Step 2: Put back the <strong>2 zeros</strong> → <strong>${ans}</strong>.`,
        explainZh: `先唔理後面嘅 0：${a / 10} × ${b / 10} = ${(a / 10) * (b / 10)}，再補返總共 <strong>2 個 0</strong>，所以係 <strong>${ans}</strong>！`,
        diagnose: (u) => {
          if (Number(u) === ans / 10) return '小心！兩個數加埋總共有 2 個「0」，你少補咗一個 0 呀！';
          return null;
        }
      };
    }

    if (subtype === 6) {
      // GHPS Timed Practice 1 Q11 Challenge — 4 digit cards -> Largest possible product!
      const digits = U.shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4).sort((a, b) => b - a);
      const n1 = digits[0] * 10 + digits[3];
      const n2 = digits[1] * 10 + digits[2];
      const ans = n1 * n2;
      const alt1 = (digits[0] * 10 + digits[2]) * (digits[1] * 10 + digits[3]);
      const displayCards = U.shuffle(digits).map(d => `[ ${d} ]`).join('  ');
      return {
        chapterId: '4a-ch2',
        type: 'number',
        fingerprint: `4a2-cards-${digits.join('')}`,
        badge: 'GHPS Challenge 德望挑戰題',
        prompt: `Use the 4 number cards below to form <strong>two 2-digit numbers</strong> (without repeating any card). What is the <strong>LARGEST possible product</strong>?`,
        mathDisplay: displayCards,
        answer: ans,
        explainEn: `To get the <strong>largest product</strong>:<br>Step 1: Put the 2 largest digits (${digits[0]} and ${digits[1]}) in the <strong>tens places</strong>.<br>Step 2: Pair the smaller tens digit (${digits[1]}) with the larger remaining ones digit (${digits[2]}) so the two numbers are closer together!<br>Compare: ${n1} × ${n2} = <strong>${ans}</strong> vs ${digits[0]}${digits[2]} × ${digits[1]}${digits[3]} = ${alt1}.<br>So the largest product is <strong>${ans}</strong>!`,
        explainZh: `求<strong>最大積</strong>嘅必勝口訣：<br>步驟 1：最大兩個數字（${digits[0]}、${digits[1]}）放十位。<br>步驟 2：要令兩個兩位數盡量接近，所以將較細嘅十位 (${digits[1]}) 配較大嘅個位 (${digits[2]})！<br>比較：${n1} × ${n2} = <strong>${ans}</strong>（大過 ${digits[0]}${digits[2]} × ${digits[1]}${digits[3]} = ${alt1}）。<br>答案：<strong>${ans}</strong>。`,
        diagnose: (u) => {
          if (Number(u) === alt1) return `好接近啦！你計咗 ${digits[0]}${digits[2]} × ${digits[1]}${digits[3]} = ${alt1}，但將兩個個位調轉變做 ${n1} × ${n2} = ${ans} 會更加大呀！(兩個數越接近，乘積越大！)`;
          return null;
        }
      };
    }

    if (subtype === 7) {
      // GHPS Revision Quiz Q10: 2-digit odd × 2-digit odd -> possible product!
      const o1 = U.randInt(11, 49) * 2 - 1;
      const o2 = U.randInt(6, 45) * 2 - 1;
      const ans = o1 * o2;
      const tooSmall = U.randInt(61, 119) | 1;
      const tooBig = U.pick([9851, 9913, 9999, 10201]);
      const evenTrap = U.randInt(1200, 4800) * 2;
      return {
        chapterId: '4a-ch2',
        type: 'mcq',
        fingerprint: `4a2-oddodd-${ans}`,
        badge: 'GHPS Quiz 單雙數與範圍推理',
        prompt: `If a <strong>2-digit odd number</strong> multiplies another <strong>2-digit odd number</strong>, which of the following CAN be the product?`,
        options: U.shuffle([String(ans), String(tooSmall), String(tooBig), String(evenTrap)]),
        answer: String(ans),
        explainEn: `Check 2 rules:<br>1️⃣ Odd × Odd = <strong>Odd</strong> (so ${evenTrap} is impossible!).<br>2️⃣ Range: smallest = 11 × 11 = <strong>121</strong>; largest = 99 × 99 = <strong>9801</strong>.<br>${tooSmall} is too small (< 121), ${tooBig} is too big (> 9801). Only <strong>${ans}</strong> works!`,
        explainZh: `檢查兩個條件：<br>1️⃣ 單數 × 單數 = <strong>單數</strong>（排除雙數 ${evenTrap}）。<br>2️⃣ 範圍：最小 11 × 11 = <strong>121</strong>，最大 99 × 99 = <strong>9801</strong>（排除太細嘅 ${tooSmall} 同太大嘅 ${tooBig}）。<br>所以只有 <strong>${ans}</strong> 啱！`
      };
    }

    if (subtype === 8) {
      // GHPS Revision WS Q42: Greatest 2-digit × Smallest 2-digit from 4 nonzero cards!
      const cards = U.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4).sort((a, b) => a - b);
      // cards = [c0 < c1 < c2 < c3]; greatest 2-digit = c3*10 + c2, smallest 2-digit = c0*10 + c1
      const big = cards[3] * 10 + cards[2];
      const small = cards[0] * 10 + cards[1];
      const ans = big * small;
      const display = U.shuffle(cards).join(', ');
      return {
        chapterId: '4a-ch2',
        type: 'number',
        fingerprint: `4a2-bigsmall-${cards.join('')}`,
        badge: 'GHPS WS 最大兩位×最小兩位',
        prompt: `Use the four numbers <strong>${display}</strong> (each once only) to form the <strong>greatest 2-digit number</strong> and the <strong>smallest 2-digit number</strong>. What is their product?`,
        answer: ans,
        explainEn: `Greatest 2-digit number = <strong>${big}</strong>.<br>Smallest 2-digit number = <strong>${small}</strong>.<br>Product = ${big} × ${small} = <strong>${ans}</strong>.`,
        explainZh: `最大兩位數 = <strong>${big}</strong>，最小兩位數 = <strong>${small}</strong>。<br>乘積 = ${big} × ${small} = <strong>${ans}</strong>！`
      };
    }

    // Subtype 9: GHPS Revision WS Q43: Smallest ODD product puzzle (●3 × 2▲)!
    const u1 = U.pick([3, 5, 7]);
    const t2 = U.pick([2, 3, 4]);
    const correctOpt = `● = 1, ▲ = 1`;
    const trapEven = `● = 1, ▲ = 0`;
    const d2 = `● = 1, ▲ = 2`;
    const d3 = `● = 2, ▲ = 1`;
    const prodAns = (10 + u1) * (t2 * 10 + 1);
    const prodTrap = (10 + u1) * (t2 * 10);
    return {
      chapterId: '4a-ch2',
      type: 'mcq',
      fingerprint: `4a2-smallodd-${u1}-${t2}`,
      badge: 'GHPS WS 最小單數積陷阱題',
      prompt: `Which values of <strong>●</strong> and <strong>▲</strong> make the product of <strong>(●${u1}) × (${t2}▲)</strong> the <strong>SMALLEST ODD</strong> number?`,
      options: U.shuffle([correctOpt, trapEven, d2, d3]),
      answer: correctOpt,
      explainEn: `Watch out for the word <strong>ODD</strong>!<br>If ▲ = 0, then (1${u1}) × (${t2}0) = ${prodTrap} is <strong>EVEN</strong> ✗.<br>To be ODD and smallest, choose ● = 1 and ▲ = 1 → 1${u1} × ${t2}1 = <strong>${prodAns}</strong> (odd ✓)!`,
      explainZh: `小心題目要<strong>「最小單數 (smallest ODD)」</strong>！<br>如果揀 ▲ = 0，乘出嚟係 ${prodTrap}（雙數 ✗）！<br>要單數又要最細，揀 ● = 1, ▲ = 1 → 1${u1} × ${t2}1 = <strong>${prodAns}</strong>（單數 ✓）！`,
      diagnose: (u) => {
        if (u === trapEven) return `中咗「單數 (odd)」陷阱啦！如果 ▲ = 0，乘出嚟尾數係 0（雙數 ${prodTrap}），唔係單數呀！`;
        return null;
      }
    };
  };

  // --------------------------------------------------------------------------
  // 4A Chapter 3: Word Problems (Multiplication, Buy-5-Get-1-Free, Car Park, Red Herring)
  // --------------------------------------------------------------------------
  window.Generators['4a-ch3'] = function (level = 1) {
    const name = U.pick(U.NAMES);
    const subtype = U.pickSubtype(level, [1, 2], [2, 3, 5, 8, 9], [4, 6, 7, 8, 9, 10]);

    if (subtype === 1) {
      // Pure multiplication word problem (2-digit x 2-digit or 3-digit x 2-digit)
      const pack = U.pick(U.ITEMS_PACK);
      const perPack = U.randInt(16, 48);
      const numPacks = U.randInt(12, 35);
      const ans = perPack * numPacks;
      return {
        chapterId: '4a-ch3',
        type: 'number',
        unit: pack.item,
        fingerprint: `4a3-pure-${perPack}-${numPacks}-${pack.item}`,
        badge: 'Multiplication Word Problem 乘法應用題',
        prompt: `${name} bought <strong>${numPacks} ${pack.container}</strong> of ${pack.item}. Each ${pack.container.slice(0, -1)} has <strong>${perPack}</strong> ${pack.item}. How many ${pack.item} did ${name} buy in total?`,
        answer: ans,
        explainEn: `There are ${numPacks} groups of ${perPack} ${pack.item}.<br>Expression: ${perPack} × ${numPacks} = <strong>${ans}</strong> ${pack.item}.`,
        explainZh: `每盒／包有 ${perPack} 件，共有 ${numPacks} 盒／包，用乘法計算：<br>算式：${perPack} × ${numPacks} = <strong>${ans}</strong>。`,
        diagnose: (u) => {
          if (Number(u) === perPack + numPacks) return '題目係「每份有幾多，共有幾多份」，應該用乘法 (×)，唔係加法 (+) 呀！';
          return null;
        }
      };
    }

    if (subtype === 2) {
      // Mixed: Multiplication + Addition (shopping total)
      const priceA = U.randInt(18, 65);
      const qtyA = U.randInt(12, 24);
      const extra = U.randInt(35, 180);
      const ans = priceA * qtyA + extra;
      return {
        chapterId: '4a-ch3',
        type: 'number',
        unit: 'dollars ($)',
        fingerprint: `4a3-mixadd-${priceA}-${qtyA}-${extra}`,
        badge: 'Mixed Operations 乘加混合應用題',
        prompt: `A storybook costs <strong>$${priceA}</strong>. ${name} buys <strong>${qtyA}</strong> storybooks and a schoolbag that costs <strong>$${extra}</strong>. How much does she pay altogether?`,
        answer: ans,
        explainEn: `Step 1: Find the cost of ${qtyA} storybooks: $${priceA} × ${qtyA} = $${priceA * qtyA}<br>Step 2: Add the schoolbag: $${priceA * qtyA} + $${extra} = <strong>$${ans}</strong>.`,
        explainZh: `先乘後加！<br>步驟 1：${qtyA} 本故事書嘅價錢：$${priceA} × ${qtyA} = $${priceA * qtyA}<br>步驟 2：再加埋書包：$${priceA * qtyA} + $${extra} = <strong>$${ans}</strong>。`,
        diagnose: (u) => {
          if (Number(u) === (priceA + extra) * qtyA) return '小心！書包只係買咗 1 個，唔使乘以 ' + qtyA + ' 呀！(She only bought ONE schoolbag!)';
          return null;
        }
      };
    }

    if (subtype === 3) {
      // Mixed: Multiplication & Subtraction (change / remaining)
      const price = U.randInt(14, 38);
      const qty = U.randInt(11, 22);
      const cost = price * qty;
      const paid = Math.ceil((cost + 50) / 100) * 100;
      const ans = paid - cost;
      return {
        chapterId: '4a-ch3',
        type: 'number',
        unit: 'dollars ($)',
        fingerprint: `4a3-mixsub-${price}-${qty}-${paid}`,
        badge: 'Mixed Operations 乘減混合應用題',
        prompt: `Each art set costs <strong>$${price}</strong>. ${name}'s mum buys <strong>${qty}</strong> art sets for a class party and pays with <strong>$${paid}</strong>. How much change should she get back?`,
        answer: ans,
        explainEn: `Step 1: Total cost = $${price} × ${qty} = $${cost}<br>Step 2: Change = $${paid} − $${cost} = <strong>$${ans}</strong>.`,
        explainZh: `計找續要先乘後減：<br>步驟 1：先計總共幾錢：$${price} × ${qty} = $${cost}<br>步驟 2：用付出嘅錢減去總價：$${paid} − $${cost} = <strong>$${ans}</strong>。`,
        diagnose: (u) => {
          if (Number(u) === cost) return `你計出嚟嘅 ${cost} 係「總價錢」，題目問嘅係「找返幾多錢 (change)」呀！要用 ${paid} − ${cost}！`;
          return null;
        }
      };
    }

    if (subtype === 4) {
      // GHPS Timed Practice 1 Q9 style: Leap year vs Common year savings!
      const yearObj = U.pick([
        { year: 2024, days: 366, isLeap: true },
        { year: 2028, days: 366, isLeap: true },
        { year: 2025, days: 365, isLeap: false },
        { year: 2026, days: 365, isLeap: false }
      ]);
      const daily = U.randInt(14, 35);
      const ans = daily * yearObj.days;
      const wrongAns = daily * (yearObj.isLeap ? 365 : 366);
      return {
        chapterId: '4a-ch3',
        type: 'number',
        unit: 'dollars ($)',
        fingerprint: `4a3-year-${yearObj.year}-${daily}`,
        badge: 'GHPS Style 閏年／平年陷阱題',
        prompt: `${name} saves <strong>$${daily}</strong> every day. How much does she save in the whole year <strong>${yearObj.year}</strong>?`,
        answer: ans,
        explainEn: `Step 1: Check whether ${yearObj.year} is a leap year! ${yearObj.year} ÷ 4 ${yearObj.isLeap ? 'has NO remainder → Leap year = <strong>366 days</strong>' : 'has a remainder → Common year = <strong>365 days</strong>'}.<br>Step 2: $${daily} × ${yearObj.days} = <strong>$${ans}</strong>.`,
        explainZh: `小心年份陷阱！<br>步驟 1：檢查 ${yearObj.year} 係咪閏年：${yearObj.year} ${yearObj.isLeap ? '可以被 4 整除，係<strong>閏年（366 日）</strong>' : '唔可以被 4 整除，係<strong>平年（365 日）</strong>'}！<br>步驟 2：$${daily} × ${yearObj.days} = <strong>$${ans}</strong>。`,
        diagnose: (u) => {
          if (Number(u) === wrongAns) return yearObj.isLeap
            ? `中咗閏年陷阱呀！${yearObj.year} 年可以被 4 整除，係閏年，有 <strong>366 日</strong>（唔係 365 日）！`
            : `小心！${yearObj.year} 年唔係閏年，只係平年，有 <strong>365 日</strong>（唔係 366 日）！`;
          return null;
        }
      };
    }

    if (subtype === 5) {
      // GHPS Timed Practice 1 Q7 style: Extra info (Red Herring) distractor!
      const pieces = U.randInt(16, 36);
      const price = U.randInt(14, 32);
      const boxes = U.randInt(15, 35);
      const askPieces = Math.random() < 0.6;
      const ans = askPieces ? pieces * boxes : price * boxes;
      const wrongAns = askPieces ? price * boxes : pieces * boxes;
      return {
        chapterId: '4a-ch3',
        type: 'number',
        unit: askPieces ? 'pieces' : 'dollars ($)',
        fingerprint: `4a3-herring-${pieces}-${price}-${boxes}-${askPieces}`,
        badge: 'GHPS Style 多餘資料應用題',
        prompt: `A box of Fruit Sweets contains <strong>${pieces} pieces</strong> and costs <strong>$${price} per box</strong>. ${name}'s mum bought <strong>${boxes} boxes</strong>. ${askPieces ? 'How many <strong>pieces</strong> of fruit sweets did she buy?' : 'How much did she <strong>pay</strong> altogether?'}`,
        answer: ans,
        explainEn: `Read carefully what the question asks for (${askPieces ? 'pieces of sweets, NOT the price' : 'total cost in dollars, NOT the number of pieces'})!<br>${askPieces ? `${pieces} × ${boxes} = <strong>${ans} pieces</strong>.` : `$${price} × ${boxes} = <strong>$${ans}</strong>.`}`,
        explainZh: `小心審題，唔好用到多餘資料！題目問嘅係「${askPieces ? '總共有幾多粒糖（pieces）' : '總共幾多錢（$）'}」，所以用 <strong>${askPieces ? `${pieces} × ${boxes}` : `$${price} × ${boxes}`} = ${ans}</strong>。`,
        diagnose: (u) => {
          if (Number(u) === wrongAns) return `你用錯咗多餘資料呀！題目問嘅係「${askPieces ? '幾多粒糖' : '幾多錢'}」，唔係「${askPieces ? '幾多錢' : '幾多粒糖'}」！`;
          return null;
        }
      };
    }

    if (subtype === 6) {
      // GHPS Revision Quiz Q12: Hourly wage × hours/day × weeks! (3-factor multiplication)
      const wage = U.randInt(55, 95);
      const hrs = U.randInt(4, 8);
      const weeks = U.pick([2, 3]);
      const days = weeks * 7;
      const ans = wage * hrs * days;
      return {
        chapterId: '4a-ch3',
        type: 'number',
        unit: 'dollars ($)',
        fingerprint: `4a3-wage-${wage}-${hrs}-${weeks}`,
        badge: 'GHPS Quiz 連乘應用題',
        prompt: `Mr. Lee's hourly wage was <strong>$${wage}</strong>. He worked <strong>${hrs} hours a day</strong> for <strong>${weeks} weeks</strong>. How much did he earn in total?`,
        answer: ans,
        explainEn: `Step 1: ${weeks} weeks = ${weeks} × 7 = <strong>${days} days</strong>.<br>Step 2: Earnings per day = $${wage} × ${hrs} = $${wage * hrs}.<br>Step 3: Total = $${wage} × ${hrs} × ${days} = <strong>$${ans}</strong>.<br>(Tip: Do NOT convert hours to minutes — the wage is per HOUR!)`,
        explainZh: `呢題係「連乘」應用題！<br>步驟 1：${weeks} 星期 = ${weeks} × 7 = <strong>${days} 日</strong>。<br>步驟 2：每日賺到 = $${wage} × ${hrs} = $${wage * hrs}。<br>步驟 3：總共賺到 = $${wage} × ${hrs} × ${days} = <strong>$${ans}</strong>。（記住時薪係按「小時」計，唔使將小時變成分鐘呀！）`
      };
    }

    if (subtype === 7) {
      // GHPS Revision Quiz Q13: Rooms × Tables × Seats vs People ("Were there enough seats?")
      const rooms = U.randInt(3, 5);
      const tables = U.randInt(14, 24);
      const seatsPerTable = U.randInt(12, 18);
      const totalSeats = rooms * tables * seatsPerTable;
      const isEnough = Math.random() < 0.5;
      const people = isEnough ? totalSeats - U.randInt(40, 220) : totalSeats + U.randInt(40, 220);
      return {
        chapterId: '4a-ch3',
        type: 'mcq',
        fingerprint: `4a3-seats-${rooms}-${tables}-${seatsPerTable}-${people}`,
        badge: 'GHPS Quiz 夠唔夠位比較題',
        prompt: `<strong>${people} workers</strong> had lunch in a restaurant. There were <strong>${rooms} rooms</strong> in the restaurant. Each room had <strong>${tables} tables</strong>, and each table could seat <strong>${seatsPerTable} people</strong>. Were there enough seats for all of them?`,
        options: ['Yes, there were enough seats', 'No, there were not enough seats'],
        answer: isEnough ? 'Yes, there were enough seats' : 'No, there were not enough seats',
        explainEn: `Step 1: Find the total number of seats by multiplying all three:<br>Total seats = ${rooms} × ${tables} × ${seatsPerTable} = <strong>${totalSeats} seats</strong>.<br>Step 2: Compare: ${totalSeats} ${isEnough ? '≥' : '<'} ${people}.<br>So there <strong>${isEnough ? 'were' : 'were not'}</strong> enough seats!`,
        explainZh: `先用連乘計出總座位數，再同人數比較！<br>步驟 1：總座位數 = ${rooms} × ${tables} × ${seatsPerTable} = <strong>${totalSeats} 個位</strong>。<br>步驟 2：比較 ${totalSeats} ${isEnough ? '≥' : '<'} ${people}，所以<strong>${isEnough ? '夠位 (were enough)' : '唔夠位 (were not enough)'}</strong>！`
      };
    }

    if (subtype === 8) {
      // GHPS Revision WS Q35 & Q56: Buy 5 get 1 free!
      const price = U.pick([38, 42, 48, 65, 120, 130]);
      const qty = U.pick([12, 16, 18, 20]);
      const free = Math.floor(qty / 6);
      const paidQty = qty - free;
      const ans = paidQty * price;
      return {
        chapterId: '4a-ch3',
        type: 'number',
        unit: 'dollars ($)',
        fingerprint: `4a3-b5g1-${price}-${qty}`,
        badge: 'GHPS WS 買5送1優惠題',
        prompt: `Each gift box costs <strong>$${price}</strong> with a special offer: <strong>"Buy 5 and get 1 for free"</strong>. Mrs Li bought <strong>${qty} gift boxes</strong> in total. How much did she pay at least?`,
        answer: ans,
        explainEn: `"Buy 5 get 1 free" means every group of <strong>6 boxes</strong> has 1 free box!<br>Step 1: Free boxes = ${qty} ÷ 6 = <strong>${free} free boxes</strong>.<br>Step 2: Boxes paid = ${qty} − ${free} = <strong>${paidQty} boxes</strong>.<br>Step 3: Total = $${price} × ${paidQty} = <strong>$${ans}</strong>!`,
        explainZh: `「買 5 送 1」即係每 <strong>6 盒</strong>入面有 1 盒免費！<br>步驟 1：免費盒數 = ${qty} ÷ 6 = <strong>${free} 盒免費</strong>。<br>步驟 2：實際要俾錢嘅盒數 = ${qty} − ${free} = <strong>${paidQty} 盒</strong>。<br>步驟 3：總價 = $${price} × ${paidQty} = <strong>$${ans}</strong>！`,
        diagnose: (u) => {
          if (Number(u) === qty * price) return `你無用到「買 5 送 1」優惠呀！${qty} 盒入面有 ${free} 盒係免費嘅，只需俾 ${paidQty} 盒錢！`;
          return null;
        }
      };
    }

    if (subtype === 9) {
      // GHPS Revision WS Q54: Car park fee (less than 1 hour charged as 1 full hour!)
      const startHr = U.pick([9, 10, 11]);
      const durationFullHrs = U.randInt(4, 11);
      const extraMins = U.pick([15, 25, 40, 50]);
      const endHr24 = startHr + durationFullHrs;
      const endHr12 = endHr24 > 12 ? endHr24 - 12 : endHr24;
      const chargedHrs = durationFullHrs + 1;
      const rate = U.pick([18, 22, 23, 25, 28]);
      const ans = chargedHrs * rate;
      return {
        chapterId: '4a-ch3',
        type: 'number',
        unit: 'dollars ($)',
        fingerprint: `4a3-park-${startHr}-${endHr24}-${extraMins}-${rate}`,
        badge: 'GHPS WS 停車場不足一小時陷阱',
        prompt: `Mr Ma parked his car from <strong>${startHr}:00 a.m.</strong> to <strong>${endHr12}:${extraMins} p.m.</strong>. The car park charges <strong>$${rate} each hour</strong> (hourly fee is charged for parking time less than an hour). How much should he pay in total?`,
        answer: ans,
        explainEn: `Step 1: Convert ${endHr12}:${extraMins} p.m. to 24-hour time = <strong>${endHr24}:${extraMins}</strong>.<br>Step 2: Parking duration = ${endHr24}:${extraMins} − ${startHr}:00 = <strong>${durationFullHrs} hours ${extraMins} minutes</strong>.<br>Step 3: Since less than an hour counts as 1 full hour → <strong>${chargedHrs} hours</strong>!<br>Step 4: $${rate} × ${chargedHrs} = <strong>$${ans}</strong>!`,
        explainZh: `步驟 1：轉做 24 小時制：${endHr12}:${extraMins} p.m. = <strong>${endHr24}:${extraMins}</strong>。<br>步驟 2：泊車時間 = ${endHr24}:${extraMins} − ${startHr}:00 = <strong>${durationFullHrs} 小時 ${extraMins} 分鐘</strong>。<br>步驟 3：不足一小時當一小時收費 → 共計 <strong>${chargedHrs} 小時</strong>！<br>步驟 4：$${rate} × ${chargedHrs} = <strong>$${ans}</strong>！`,
        diagnose: (u) => {
          if (Number(u) === durationFullHrs * rate) return `小心！剩低嘅 ${extraMins} 分鐘「不足一小時當一小時收費」，所以要計 ${chargedHrs} 小時（唔係 ${durationFullHrs} 小時）！`;
          return null;
        }
      };
    }

    // Subtype 10: GHPS Revision WS Q53: Red Herring Beads Trap (ignore green beads!)
    const red = U.randInt(125, 285);
    const diff = U.randInt(32, 78);
    const times = U.randInt(12, 22);
    const ans = red * times;
    const trapAdd = (red + diff) * times;
    const trapSub = (red - diff) * times;
    return {
      chapterId: '4a-ch3',
      type: 'number',
      unit: 'yellow beads',
      fingerprint: `4a3-beads-${red}-${diff}-${times}`,
      badge: 'GHPS WS 必考多餘條件陷阱',
      prompt: `There are <strong>${red} red beads</strong> in a handicraft shop. There are <strong>${diff} more red beads than green beads</strong>. The number of <strong>yellow beads</strong> is <strong>${times} times that of RED beads</strong>. How many yellow beads are there?`,
      answer: ans,
      explainEn: `Read carefully! Yellow beads are ${times} times that of <strong>RED</strong> beads (NOT green beads — the green beads sentence is extra information!).<br>Yellow beads = ${red} × ${times} = <strong>${ans}</strong>!`,
      explainZh: `超級審題陷阱！題目話黃珠係<strong>紅珠（RED beads）</strong>嘅 ${times} 倍，所以「紅珠比綠珠多 ${diff} 粒」係<strong>多餘資料</strong>，完全唔使用！<br>黃珠 = ${red} × ${times} = <strong>${ans}</strong>！`,
      diagnose: (u) => {
        if (Number(u) === trapAdd || Number(u) === trapSub) return `中咗多餘資料陷阱呀！黃珠係「紅珠 (${red})」嘅 ${times} 倍，唔關綠珠事，直接計 ${red} × ${times} = ${ans} 就得！`;
        return null;
      }
    };
  };

  // --------------------------------------------------------------------------
  // 4A Chapter 4: Division (2-digit divisor, estimation, reverse dividend/divisor, consecutive, mystery)
  // --------------------------------------------------------------------------
  window.Generators['4a-ch4'] = function (level = 1) {
    const subtype = U.pickSubtype(level, [1, 3], [2, 3, 4, 6, 7], [2, 5, 6, 7, 8]);

    if (subtype === 1) {
      // Exact division: 3-digit ÷ 2-digit (no remainder)
      const divisor = U.randInt(12, 38);
      const quotient = U.randInt(11, Math.min(35, Math.floor(980 / divisor)));
      const dividend = divisor * quotient;
      return {
        chapterId: '4a-ch4',
        type: 'number',
        fingerprint: `4a4-exact-${dividend}-${divisor}`,
        badge: 'Exact Division 整除除法',
        prompt: `Calculate:`,
        mathDisplay: `${dividend} ÷ ${divisor} = ?`,
        answer: quotient,
        explainEn: `Let's use long division:<br>Step 1: Estimate how many ${divisor}s fit into the first two digits (${Math.floor(dividend / 10)}).<br>Step 2: ${divisor} × ${Math.floor(quotient / 10) * 10} = ${divisor * Math.floor(quotient / 10) * 10}, remainder ${dividend - divisor * Math.floor(quotient / 10) * 10}.<br>Step 3: ${divisor} × ${quotient % 10} = ${divisor * (quotient % 10)}.<br>Check: ${divisor} × ${quotient} = ${dividend}. So the answer is <strong>${quotient}</strong>.`,
        explainZh: `用長除法逐步計，計完記得用乘法驗算！<br>驗算：${divisor} × ${quotient} = ${dividend}，完全整除，所以商係 <strong>${quotient}</strong>。`
      };
    }

    if (subtype === 2) {
      // Division with remainder: 3-digit ÷ 2-digit (Quotient ... Remainder input!)
      const divisor = U.randInt(13, 45);
      const quotient = U.randInt(6, Math.min(28, Math.floor(950 / divisor)));
      const rem = U.randInt(1, divisor - 1);
      const dividend = divisor * quotient + rem;
      return {
        chapterId: '4a-ch4',
        type: 'division-qr',
        fingerprint: `4a4-rem-${dividend}-${divisor}`,
        badge: 'Division with Remainder 有餘數除法',
        prompt: `Calculate the quotient (商) and remainder (餘數):`,
        mathDisplay: `${dividend} ÷ ${divisor} = ? ... ?`,
        answer: { q: quotient, r: rem },
        explainEn: `Step 1: Find the largest multiple of ${divisor} not greater than ${dividend}: ${divisor} × ${quotient} = ${divisor * quotient}.<br>Step 2: Subtract to find the remainder: ${dividend} − ${divisor * quotient} = ${rem}.<br>Check: Remainder (${rem}) < Divisor (${divisor}) ✓<br>Answer: <strong>${quotient} ... ${rem}</strong>.`,
        explainZh: `有餘數除法要記住：<strong>餘數一定要細過除數</strong>！<br>步驟 1：${divisor} × ${quotient} = ${divisor * quotient}<br>步驟 2：${dividend} − ${divisor * quotient} = ${rem}<br>驗算：${rem} < ${divisor} ✓，所以答案係 <strong>${quotient} ... ${rem}</strong>。`,
        diagnose: (u) => {
          if (u && Number(u.r) >= divisor) return `餘數 (${u.r}) 唔可以大過或者等於除數 (${divisor}) 呀！代表商仲可以再大啲！ (The remainder must be smaller than the divisor ${divisor}!)`;
          if (u && Number(u.q) === quotient && Number(u.r) !== rem) return `商 (${quotient}) 計啱咗！不過減數計餘數嗰步唔小心計錯咗：${dividend} − ${divisor * quotient} = ${rem}。`;
          return null;
        }
      };
    }

    if (subtype === 3) {
      // 2-digit ÷ 2-digit with remainder
      const divisor = U.randInt(12, 29);
      const quotient = U.randInt(2, Math.floor(98 / divisor));
      const rem = U.randInt(1, divisor - 1);
      const dividend = divisor * quotient + rem;
      return {
        chapterId: '4a-ch4',
        type: 'division-qr',
        fingerprint: `4a4-2d-${dividend}-${divisor}`,
        badge: '2-Digit ÷ 2-Digit 兩位除兩位',
        prompt: `Calculate the quotient (商) and remainder (餘數):`,
        mathDisplay: `${dividend} ÷ ${divisor} = ? ... ?`,
        answer: { q: quotient, r: rem },
        explainEn: `${divisor} × ${quotient} = ${divisor * quotient}.<br>Remainder = ${dividend} − ${divisor * quotient} = ${rem}.<br>Answer: <strong>${quotient} ... ${rem}</strong>.`,
        explainZh: `試商：${divisor} × ${quotient} = ${divisor * quotient}，最接近 ${dividend} 又唔會超過。<br>餘數：${dividend} − ${divisor * quotient} = ${rem}。<br>答案：<strong>${quotient} ... ${rem}</strong>。`
      };
    }

    if (subtype === 4) {
      // Division Estimation
      const rDivisor = U.pick([20, 30, 40, 50, 60, 70, 80]);
      const estQ = U.randInt(4, 15);
      const rDividend = rDivisor * estQ;
      const divisor = rDivisor + U.pick([-3, -2, -1, 1, 2, 3]);
      const dividend = rDividend + U.randInt(-18, 18);
      const opts = U.uniqueOptions(estQ, [estQ + 10, estQ + 2, Math.max(1, estQ - 2), estQ * 10, estQ + 5]);
      return {
        chapterId: '4a-ch4',
        type: 'mcq',
        fingerprint: `4a4-est-${dividend}-${divisor}`,
        badge: 'Division Estimation 除法估算',
        prompt: `Which of the following is the BEST estimate for the quotient?`,
        mathDisplay: `${dividend} ÷ ${divisor} ≈ ?`,
        options: opts,
        answer: String(estQ),
        explainEn: `Round the divisor and dividend to compatible numbers:<br>${divisor} ≈ <strong>${rDivisor}</strong>, and ${dividend} ≈ <strong>${rDividend}</strong>.<br>${rDividend} ÷ ${rDivisor} = <strong>${estQ}</strong>.`,
        explainZh: `將除數同被除數估算成容易整除嘅數：<br>${divisor} ≈ <strong>${rDivisor}</strong>，${dividend} ≈ <strong>${rDividend}</strong>。<br>${rDividend} ÷ ${rDivisor} = <strong>${estQ}</strong>。`
      };
    }

    if (subtype === 5) {
      // GHPS Revision Quiz Q3: Reverse division [ ? ] ÷ d = q ... r
      const d = U.randInt(12, 29);
      const q = U.randInt(12, 34);
      const r = U.randInt(2, d - 1);
      const ans = d * q + r;
      return {
        chapterId: '4a-ch4',
        type: 'number',
        fingerprint: `4a4-rev-${d}-${q}-${r}`,
        badge: 'GHPS Quiz 逆推被除數',
        prompt: `Find the missing dividend (被除數):`,
        mathDisplay: `[ ? ] ÷ ${d} = ${q} ... ${r}`,
        answer: ans,
        explainEn: `Formula: <strong>Dividend = Divisor × Quotient + Remainder</strong><br>= ${d} × ${q} + ${r} = ${d * q} + ${r} = <strong>${ans}</strong>.`,
        explainZh: `逆推公式：<strong>被除數 = 除數 × 商 + 餘數</strong><br>= ${d} × ${q} + ${r} = ${d * q} + ${r} = <strong>${ans}</strong>！`
      };
    }

    if (subtype === 6) {
      // GHPS Revision WS Q15 & Q17: Find missing DIVISOR! 89 ÷ [ ? ] = 5 ... 4
      const d = U.randInt(12, 24);
      const q = U.randInt(5, 25);
      const r = U.randInt(2, d - 2);
      const dividend = d * q + r;
      return {
        chapterId: '4a-ch4',
        type: 'number',
        fingerprint: `4a4-revdiv-${dividend}-${q}-${r}`,
        badge: 'GHPS WS 逆推除數',
        prompt: `Find the missing divisor (除數):`,
        mathDisplay: `${dividend} ÷ [ ? ] = ${q} ... ${r}`,
        answer: d,
        explainEn: `Step 1: Subtract the remainder first: ${dividend} − ${r} = ${dividend - r}.<br>Step 2: Divide by the quotient: ${dividend - r} ÷ ${q} = <strong>${d}</strong>!`,
        explainZh: `逆推除數口訣：<strong>先減餘數，再除以商</strong>！<br>(${dividend} − ${r}) ÷ ${q} = ${dividend - r} ÷ ${q} = <strong>${d}</strong>！`
      };
    }

    if (subtype === 7) {
      // GHPS Revision WS Q18 & Q19: Consecutive division (500 ÷ 25 ÷ 4 = 5)
      const q = U.randInt(3, 12);
      const [d1, d2] = U.pick([[25, 4], [16, 4], [15, 4], [12, 5], [18, 5], [20, 3]]);
      const total = q * d1 * d2;
      return {
        chapterId: '4a-ch4',
        type: 'number',
        fingerprint: `4a4-consec-${total}-${d1}-${d2}`,
        badge: 'GHPS WS 連除法',
        prompt: `Calculate:`,
        mathDisplay: `${total} ÷ ${d1} ÷ ${d2} = ?`,
        answer: q,
        explainEn: `Divide from left to right (or divide by ${d1} × ${d2} = ${d1 * d2}):<br>${total} ÷ ${d1} = ${total / d1}, then ${total / d1} ÷ ${d2} = <strong>${q}</strong>!`,
        explainZh: `由左至右順次序除（或者直接除以 ${d1} × ${d2} = ${d1 * d2}）：<br>${total} ÷ ${d1} = ${total / d1}，再 ${total / d1} ÷ ${d2} = <strong>${q}</strong>！`
      };
    }

    // Subtype 8: GHPS Revision WS Q50: Mystery 2-digit repeated-digit dividend ★ ÷ d = q ... ▲ (▲ > threshold)
    const bank = [
      { d: 30, q: 2, minR: 25, star: 88, rem: 28 },
      { d: 20, q: 3, minR: 15, star: 77, rem: 17 },
      { d: 25, q: 3, minR: 20, star: 99, rem: 24 },
      { d: 30, q: 2, minR: 15, star: 77, rem: 17 }
    ];
    const item = U.pick(bank);
    return {
      chapterId: '4a-ch4',
      type: 'number',
      fingerprint: `4a4-mystery-${item.d}-${item.q}-${item.star}`,
      badge: 'GHPS WS 神秘數字挑戰題',
      prompt: `In <strong>★ ÷ ${item.d} = ${item.q} ... ▲</strong>, ★ is a <strong>2-digit number</strong> whose <strong>tens digit and units digit are the SAME</strong> (e.g. 66, 77, 88), and the remainder <strong>▲ is greater than ${item.minR}</strong>. What number does <strong>★</strong> represent?`,
      answer: item.star,
      explainEn: `Step 1: ${item.d} × ${item.q} = ${item.d * item.q}.<br>Step 2: Since ▲ > ${item.minR} and ▲ < ${item.d}, ★ must be between <strong>${item.d * item.q + item.minR + 1}</strong> and <strong>${item.d * item.q + item.d - 1}</strong>.<br>Step 3: The only 2-digit number with identical digits in this range is <strong>${item.star}</strong> (${item.star} ÷ ${item.d} = ${item.q} ... ${item.rem})!`,
      explainZh: `步驟 1：${item.d} × ${item.q} = ${item.d * item.q}。<br>步驟 2：餘數 ▲ 大過 ${item.minR} 又要細過除數 ${item.d}，所以 ★ 介乎 <strong>${item.d * item.q + item.minR + 1} 至 ${item.d * item.q + item.d - 1}</strong>。<br>步驟 3：呢個範圍入面十位同個位一樣嘅數只有 <strong>${item.star}</strong>（${item.star} ÷ ${item.d} = ${item.q} ... ${item.rem}）！`
    };
  };

  // --------------------------------------------------------------------------
  // 4A Chapter 5: Word Problems (Division — exact, round-up, round-down, sum-multiple, how many more, two-step, remainder added)
  // --------------------------------------------------------------------------
  window.Generators['4a-ch5'] = function (level = 1) {
    const name = U.pick(U.NAMES);
    const subtype = U.pickSubtype(level, [1, 2], [2, 3, 4, 6], [3, 4, 5, 6, 7]);

    if (subtype === 1) {
      // Exact division word problem
      const divisor = U.randInt(12, 32);
      const quotient = U.randInt(11, 28);
      const total = divisor * quotient;
      const pack = U.pick(U.ITEMS_PACK);
      return {
        chapterId: '4a-ch5',
        type: 'number',
        unit: pack.item,
        fingerprint: `4a5-exact-${total}-${divisor}`,
        badge: 'Division Word Problem 除法應用題',
        prompt: `${name} has <strong>${total}</strong> ${pack.item}. She shares them equally among <strong>${divisor}</strong> classmates. How many ${pack.item} does each classmate get?`,
        answer: quotient,
        explainEn: `Sharing equally means division:<br>${total} ÷ ${divisor} = <strong>${quotient}</strong> ${pack.item} each.`,
        explainZh: `「平均分 (shares equally)」係用除法：<br>${total} ÷ ${divisor} = <strong>${quotient}</strong>。`
      };
    }

    if (subtype === 2) {
      // Round-up remainder problem (buses / boxes needed — "at least how many?")
      const cap = U.randInt(16, 42);
      const full = U.randInt(5, 16);
      const rem = U.randInt(2, cap - 1);
      const total = cap * full + rem;
      const ans = full + 1;
      return {
        chapterId: '4a-ch5',
        type: 'number',
        unit: 'coaches',
        fingerprint: `4a5-up-${total}-${cap}`,
        badge: 'Smart Remainder 餘數進一題',
        prompt: `<strong>${total}</strong> students from Good Hope Primary School are going on a picnic. Each school coach can carry at most <strong>${cap}</strong> students. At least how many coaches are needed for all the students?`,
        answer: ans,
        explainEn: `Step 1: ${total} ÷ ${cap} = ${full} ... ${rem}.<br>Step 2: ${full} coaches carry ${cap * full} students, leaving <strong>${rem}</strong> students who still need a seat!<br>Step 3: So we need ${full} + 1 = <strong>${ans}</strong> coaches.`,
        explainZh: `呢題係「進一法」應用題！<br>步驟 1：${total} ÷ ${cap} = ${full} ... ${rem}<br>步驟 2：剩低嗰 <strong>${rem}</strong> 位同學都要坐車，唔可以唔理佢哋！<br>步驟 3：所以最少需要 ${full} + 1 = <strong>${ans}</strong> 架旅遊巴。`,
        diagnose: (u) => {
          if (Number(u) === full) return `小心呀！如果只租 ${full} 架車，仲有 ${rem} 位同學無車坐喎！所以要加多 1 架 = ${ans} 架！(The remaining ${rem} students also need a coach!)`;
          return null;
        }
      };
    }

    if (subtype === 3) {
      // Round-down remainder problem ("at most how many can be bought?")
      const price = U.randInt(18, 48);
      const qty = U.randInt(6, 18);
      const rem = U.randInt(3, price - 1);
      const money = price * qty + rem;
      return {
        chapterId: '4a-ch5',
        type: 'number',
        unit: 'notebooks',
        fingerprint: `4a5-down-${money}-${price}`,
        badge: 'Smart Remainder 去尾法應用題',
        prompt: `Each fancy notebook costs <strong>$${price}</strong>. ${name} has <strong>$${money}</strong>. At most how many notebooks can she buy?`,
        answer: qty,
        explainEn: `Step 1: $${money} ÷ $${price} = ${qty} ... $${rem}.<br>Step 2: The remaining $${rem} is not enough to buy another notebook ($${price}).<br>So she can buy at most <strong>${qty}</strong> notebooks.`,
        explainZh: `呢題係「去尾法」應用題！<br>步驟 1：$${money} ÷ $${price} = ${qty} ... $${rem}<br>步驟 2：剩低嘅 $${rem} 唔夠買多一本（要 $${price}），所以最多只可以買 <strong>${qty}</strong> 本。`,
        diagnose: (u) => {
          if (Number(u) === qty + 1) return `剩低嘅 $${rem} 唔夠買多一本 ($${price}) 呀！所以唔可以進一，最多買 ${qty} 本。`;
          return null;
        }
      };
    }

    if (subtype === 4) {
      // GHPS WS 6.4 style — Sum & Multiple (和倍問題: total ÷ (1 + k))
      const name2 = U.pick(U.NAMES.filter(n => n !== name));
      const k = U.randInt(3, 9);
      const unitVal = U.randInt(5, 28);
      const total = unitVal * (1 + k);
      const askLarger = Math.random() < 0.35;
      const ans = askLarger ? unitVal * k : unitVal;
      return {
        chapterId: '4a-ch5',
        type: 'number',
        unit: 'sweets',
        fingerprint: `4a5-summult-${total}-${k}-${askLarger}`,
        badge: 'GHPS WS 6.4 和倍問題',
        prompt: `<strong>${total}</strong> sweets are divided between <strong>${name}</strong> and <strong>${name2}</strong>. The number of sweets that ${name} gets is <strong>${k} times</strong> that of ${name2}. How many sweets does <strong>${askLarger ? name : name2}</strong> get?`,
        answer: ans,
        explainEn: `Think in equal portions (bar model):<br>${name2} gets <strong>1 portion</strong>, and ${name} gets <strong>${k} portions</strong>.<br>Total portions = 1 + ${k} = <strong>${1 + k} portions</strong>.<br>Step 1: 1 portion (${name2}) = ${total} ÷ (1 + ${k}) = ${total} ÷ ${1 + k} = <strong>${unitVal}</strong>.${askLarger ? `<br>Step 2: ${name} gets ${unitVal} × ${k} = <strong>${ans}</strong> sweets.` : ''}`,
        explainZh: `用「份數／線段圖」去諗（和倍問題）：<br>${name2} 有 <strong>1 份</strong>，${name} 係佢嘅 ${k} 倍，即係有 <strong>${k} 份</strong>，加埋總共有 <strong>(1 + ${k}) = ${1 + k} 份</strong>！<br>步驟 1：1 份（${name2}）= ${total} ÷ (1 + ${k}) = <strong>${unitVal}</strong> 粒。${askLarger ? `<br>步驟 2：題目問 ${name}（${k} 份）= ${unitVal} × ${k} = <strong>${ans}</strong> 粒。` : ''}`,
        diagnose: (u) => {
          if (Number(u) === Math.floor(total / k)) return `小心唔好直接除以 ${k} 呀！${name2} 自己都有 1 份，所以總共係 (1 + ${k}) = ${1 + k} 份！`;
          return null;
        }
      };
    }

    if (subtype === 5) {
      // GHPS Revision Quiz Q6: "How many MORE mangoes needed to make the last cake with none left?"
      const perCake = U.randInt(12, 24);
      const fullCakes = U.randInt(14, 28);
      const rem = U.randInt(2, perCake - 2);
      const total = perCake * fullCakes + rem;
      const needed = perCake - rem;
      return {
        chapterId: '4a-ch5',
        type: 'number',
        unit: 'more mangoes',
        fingerprint: `4a5-more-${total}-${perCake}`,
        badge: 'GHPS Quiz 仲差幾多餘數題',
        prompt: `Each cake requires <strong>${perCake} mangoes</strong>. If a baker has <strong>${total} mangoes</strong> in total, how many <strong>more</strong> mangoes does she need to make the last cake with no mangoes left?`,
        answer: needed,
        explainEn: `Step 1: ${total} ÷ ${perCake} = ${fullCakes} ... <strong>${rem}</strong> (leftover mangoes).<br>Step 2: To complete 1 more cake (${perCake} mangoes), she needs ${perCake} − ${rem} = <strong>${needed}</strong> more mangoes!`,
        explainZh: `步驟 1：${total} ÷ ${perCake} = ${fullCakes} 個蛋糕 ... 剩低 <strong>${rem}</strong> 個芒果。<br>步驟 2：每個蛋糕要 ${perCake} 個，所以仲差 ${perCake} − ${rem} = <strong>${needed}</strong> 個芒果！`,
        diagnose: (u) => {
          if (Number(u) === rem) return `${rem} 係「剩低嘅芒果數」，題目問「仲差幾多個 (how many more)」先湊夠 ${perCake} 個：${perCake} − ${rem} = ${needed}！`;
          return null;
        }
      };
    }

    if (subtype === 6) {
      // GHPS Revision WS Q38: Two-step division (strawberries -> boxes -> containers)
      const containers = U.randInt(4, 12);
      const boxesPerCont = U.randInt(6, 10);
      const perBox = U.randInt(12, 24);
      const total = containers * boxesPerCont * perBox;
      return {
        chapterId: '4a-ch5',
        type: 'number',
        unit: 'containers',
        fingerprint: `4a5-twostep-${total}-${perBox}-${boxesPerCont}`,
        badge: 'GHPS WS 連除應用題',
        prompt: `A farmer packed <strong>${total} strawberries</strong> into boxes of <strong>${perBox}</strong>, and then packed <strong>${boxesPerCont} boxes</strong> into each container. How many containers were packed?`,
        answer: containers,
        explainEn: `Step 1: Number of boxes = ${total} ÷ ${perBox} = ${containers * boxesPerCont} boxes.<br>Step 2: Number of containers = ${containers * boxesPerCont} ÷ ${boxesPerCont} = <strong>${containers} containers</strong>.`,
        explainZh: `要除兩次！<br>步驟 1：裝成幾多盒 = ${total} ÷ ${perBox} = ${containers * boxesPerCont} 盒。<br>步驟 2：裝成幾多箱 = ${containers * boxesPerCont} ÷ ${boxesPerCont} = <strong>${containers} 箱</strong>！`
      };
    }

    // Subtype 7: GHPS Revision WS Q39: Remaining erasers put into ONE of the boxes -> how many in THAT box?
    const boxes = U.randInt(12, 22);
    const each = U.randInt(8, 16);
    const rem = U.randInt(2, boxes - 2);
    const total = boxes * each + rem;
    const ans = each + rem;
    return {
      chapterId: '4a-ch5',
      type: 'number',
      unit: 'erasers',
      fingerprint: `4a5-addrem-${total}-${boxes}`,
      badge: 'GHPS WS 餘數放埋入一盒',
      prompt: `A shop assistant puts <strong>${total} erasers</strong> into <strong>${boxes} boxes</strong> equally. He puts all the <strong>remaining erasers into one of the boxes</strong>. How many erasers are in THAT box?`,
      answer: ans,
      explainEn: `Step 1: ${total} ÷ ${boxes} = <strong>${each}</strong> ... <strong>${rem}</strong>.<br>Step 2: Putting the ${rem} remaining erasers into a box that already has ${each} gives ${each} + ${rem} = <strong>${ans} erasers</strong>!`,
      explainZh: `步驟 1：每盒先分到：${total} ÷ ${boxes} = <strong>${each}</strong> ... 餘 <strong>${rem}</strong>。<br>步驟 2：將剩低嘅 ${rem} 粒放埋入其中一盒：${each} + ${rem} = <strong>${ans} 粒</strong>！`
    };
  };

  // --------------------------------------------------------------------------
  // 4A Chapter 6: Divisibility (2, 3, 5, 10 + GHPS Revision Quiz Q4, Q5, Q7, Q8)
  // --------------------------------------------------------------------------
  window.Generators['4a-ch6'] = function (level = 1) {
    const subtype = U.pickSubtype(level, [1, 2], [2, 3, 4, 5], [4, 5, 6, 7]);

    if (subtype === 1) {
      // Multi-select: Select ALL numbers divisible by 3 (or 2, 5, 10)
      const div = U.pick([2, 3, 5, 10]);
      const pool = [];
      const correct = [];
      const wrong = [];
      let safety = 0;
      while ((correct.length < 3 || wrong.length < 3) && safety < 200) {
        safety++;
        const n = U.randInt(42, 680);
        if (pool.includes(n)) continue;
        if (n % div === 0 && correct.length < 3) {
          correct.push(n);
          pool.push(n);
        } else if (n % div !== 0 && wrong.length < 3) {
          wrong.push(n);
          pool.push(n);
        }
      }
      const choices = U.shuffle(pool).map(String);
      const rules = {
        2: ['Ends in an even digit (0, 2, 4, 6, 8).', '個位數字係雙數 (0, 2, 4, 6, 8)。'],
        3: ['The sum of all its digits is divisible by 3.', '所有數位嘅數字加埋可以被 3 整除。'],
        5: ['Ends in 0 or 5.', '個位數字係 0 或者 5。'],
        10: ['Ends in 0.', '個位數字係 0。']
      };
      return {
        chapterId: '4a-ch6',
        type: 'multiselect',
        fingerprint: `4a6-ms-${div}-${choices.join('-')}`,
        badge: `Divisibility by ${div} (${div}的整除性)`,
        prompt: `Select <strong>ALL</strong> numbers below that are divisible by <strong>${div}</strong>:`,
        options: choices,
        answer: correct.map(String),
        explainEn: `<strong>Rule for ${div}:</strong> ${rules[div][0]}<br>Numbers divisible by ${div}: <strong>${correct.sort((a, b) => a - b).join(', ')}</strong>.`,
        explainZh: `<strong>${div} 嘅整除法則：</strong>${rules[div][1]}<br>所以答案係：<strong>${correct.sort((a, b) => a - b).join(', ')}</strong>。`
      };
    }

    if (subtype === 2) {
      // Missing digit to be divisible by 3: e.g. 4[?]2
      const d1 = U.randInt(1, 9);
      const d3 = U.randInt(0, 9);
      const validDigits = [];
      for (let d = 0; d <= 9; d++) {
        if ((d1 + d + d3) % 3 === 0) validDigits.push(d);
      }
      const ans = U.pick(validDigits);
      const invalidDigits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(d => !validDigits.includes(d));
      const opts = U.uniqueOptions(ans, invalidDigits);
      return {
        chapterId: '4a-ch6',
        type: 'mcq',
        fingerprint: `4a6-dig3-${d1}-${d3}-${ans}`,
        badge: 'Divisibility by 3 (3的整除性)',
        prompt: `The 3-digit number below is divisible by <strong>3</strong>. Which digit can be placed in the box?`,
        mathDisplay: `${d1} [ ? ] ${d3}`,
        options: opts,
        answer: String(ans),
        explainEn: `A number is divisible by 3 when the <strong>sum of its digits</strong> is divisible by 3.<br>Check: ${d1} + <strong>${ans}</strong> + ${d3} = ${d1 + ans + d3}, which is divisible by 3!`,
        explainZh: `要被 3 整除，所有數字加埋必須係 3 嘅倍數：<br>${d1} + <strong>${ans}</strong> + ${d3} = ${d1 + ans + d3}，可以被 3 整除！`
      };
    }

    if (subtype === 3) {
      // Combined divisibility: divisible by both 2 and 5 (= 10), or 3 and 5, or 2 and 3
      const combos = [
        { a: 2, b: 5, l: 10, en: 'Divisible by both 2 and 5 means the last digit must be 0.', zh: '同時被 2 同 5 整除，個位數字一定係 0。' },
        { a: 2, b: 3, l: 6, en: 'Must be an even number AND the sum of digits is divisible by 3.', zh: '必須係雙數，而且數字之和可以被 3 整除。' },
        { a: 3, b: 5, l: 15, en: 'Must end in 0 or 5 AND the sum of digits is divisible by 3.', zh: '個位必須係 0 或 5，而且數字之和可以被 3 整除。' }
      ];
      const c = U.pick(combos);
      const correct = c.l * U.randInt(7, 30);
      const distractors = [];
      for (let k = 0; k < 40; k++) {
        const d = U.randInt(70, 320);
        if ((d % c.a === 0 && d % c.b !== 0) || (d % c.b === 0 && d % c.a !== 0)) {
          distractors.push(d);
        }
      }
      const opts = U.uniqueOptions(correct, distractors);
      return {
        chapterId: '4a-ch6',
        type: 'mcq',
        fingerprint: `4a6-combo-${c.a}-${c.b}-${correct}`,
        badge: 'Combined Divisibility 綜合整除性',
        prompt: `Which of the following numbers is divisible by <strong>BOTH ${c.a} and ${c.b}</strong>?`,
        options: opts,
        answer: String(correct),
        explainEn: `${c.en}<br>Checking ${correct}: ${correct} ÷ ${c.a} = ${correct / c.a} and ${correct} ÷ ${c.b} = ${correct / c.b}.`,
        explainZh: `${c.zh}<br>檢查 ${correct}：${correct} ÷ ${c.a} = ${correct / c.a}，${correct} ÷ ${c.b} = ${correct / c.b}，兩個都整除！`
      };
    }

    if (subtype === 4) {
      // Largest/smallest 2-, 3-, or 4-digit number divisible by 2, 3, 5, 10 (includes GHPS Quiz Q5!)
      const scenarios = [
        { q: 'What is the <strong>largest 4-digit number</strong> divisible by <strong>BOTH 3 and 2</strong>?', ans: 9996, en: 'Start from 9999 and go down: 9999 (odd ✗), 9998 (sum=35 ✗), 9997 (odd ✗), <strong>9996</strong> (even ✓, sum=9+9+9+6=33 ÷ 3 ✓)!', zh: '由最大四位數 9999 向下搵：9998 (9+9+9+8=35 唔得)，<strong>9996</strong> 係雙數而且 9+9+9+6=33 可以被 3 整除！' },
        { q: 'What is the <strong>largest 3-digit number</strong> divisible by <strong>BOTH 3 and 2</strong>?', ans: 996, en: '999 (odd), 998 (sum=26), <strong>996</strong> (even ✓, sum=24 ÷ 3 ✓)!', zh: '由 999 向下試：<strong>996</strong> 係雙數而且 9+9+6=24 可以被 3 整除！' },
        { q: 'What is the <strong>largest 4-digit number</strong> divisible by <strong>BOTH 3 and 5</strong>?', ans: 9990, en: 'Must end in 0 or 5: 9995 (sum=32 ✗), <strong>9990</strong> (ends in 0 ✓, sum=27 ÷ 3 ✓)!', zh: '個位必須係 0 或 5：9995 (和=32 ✗)，<strong>9990</strong> (和=27 ÷ 3 ✓)！' },
        { q: 'What is the <strong>smallest 3-digit number</strong> divisible by <strong>BOTH 2 and 3</strong>?', ans: 102, en: '100 (sum=1), 101 (odd), <strong>102</strong> (even ✓, sum=3 ÷ 3 ✓)!', zh: '由 100 向上試：<strong>102</strong> 係雙數而且 1+0+2=3 可以被 3 整除！' },
        { q: 'What is the <strong>largest 3-digit number</strong> divisible by <strong>BOTH 3 and 10</strong>?', ans: 990, en: 'Ends in 0 and sum of digits 9+9+0=18 ÷ 3 ✓ → <strong>990</strong>!', zh: '個位係 0 而且 9+9+0=18 可以被 3 整除 → <strong>990</strong>！' }
      ];
      const s = U.pick(scenarios);
      return {
        chapterId: '4a-ch6',
        type: 'number',
        fingerprint: `4a6-ext-${s.ans}-${s.q.length}`,
        badge: 'GHPS Quiz 最大／最小整除數',
        prompt: s.q,
        answer: s.ans,
        explainEn: s.en,
        explainZh: s.zh
      };
    }

    if (subtype === 5) {
      // GHPS Revision Quiz Q4: How many numbers between A and B are divisible by both 3 and 10 (i.e. 30)?
      const start = U.randInt(11, 25) * 30 - U.randInt(1, 25);
      const count = U.randInt(2, 5);
      const firstHit = Math.ceil((start + 1) / 30) * 30;
      const lastHit = firstHit + (count - 1) * 30;
      const end = lastHit + U.randInt(5, 28);
      const hits = [];
      for (let v = firstHit; v <= lastHit; v += 30) hits.push(v);
      return {
        chapterId: '4a-ch6',
        type: 'number',
        unit: 'numbers',
        fingerprint: `4a6-between-${start}-${end}`,
        badge: 'GHPS Quiz 區間整除數',
        prompt: `How many numbers between <strong>${start}</strong> and <strong>${end}</strong> are divisible by <strong>BOTH 3 and 10</strong>?`,
        answer: count,
        explainEn: `Numbers divisible by BOTH 3 and 10 must end in 0 AND have digit sum divisible by 3 (multiples of 30):<br><strong>${hits.join(', ')}</strong> → <strong>${count}</strong> numbers!`,
        explainZh: `同時被 3 同 10 整除即係 <strong>30 嘅倍數</strong>（個位係 0、數字和被 3 整除）：<br>有 <strong>${hits.join(', ')}</strong>，總共 <strong>${count}</strong> 個！`
      };
    }

    if (subtype === 6) {
      // GHPS Revision Quiz Q7: Least number to ADD to N to make it divisible by both 2 and 3 (i.e. 6)!
      const n = U.randInt(101, 299);
      const rem = n % 6;
      const add = rem === 0 ? 6 : 6 - rem;
      const target = n + add;
      return {
        chapterId: '4a-ch6',
        type: 'number',
        fingerprint: `4a6-add6-${n}`,
        badge: 'GHPS Quiz 最少加幾多整除',
        prompt: `What is the <strong>least number</strong> that needs to be <strong>added to ${n}</strong> to make it divisible by <strong>BOTH 2 and 3</strong>?`,
        answer: add,
        explainEn: `A number divisible by BOTH 2 and 3 must be divisible by 6.<br>Next multiple of 6 after ${n} is <strong>${target}</strong> (even ✓, digit sum divisible by 3 ✓).<br>Least number to add = ${target} − ${n} = <strong>${add}</strong>.`,
        explainZh: `同時被 2 同 3 整除即係要係 6 嘅倍數！<br>${n} 之後第一個雙數又被 3 整除嘅數係 <strong>${target}</strong>。<br>最少要加：${target} − ${n} = <strong>${add}</strong>。`
      };
    }

    // Subtype 7: GHPS Revision Quiz Q8: 3-digit even/odd number divided by 5 with remainder r -> find last digit ▲!
    const prefix = U.randInt(11, 49);
    const rem = U.pick([1, 2, 3, 4]);
    const isEven = Math.random() < 0.5;
    const cand1 = rem;
    const cand2 = rem + 5;
    const ans = (cand1 % 2 === 0) === isEven ? cand1 : cand2;
    return {
      chapterId: '4a-ch6',
      type: 'number',
      fingerprint: `4a6-rem5-${prefix}-${rem}-${isEven}`,
      badge: 'GHPS Quiz 整除推理題',
      prompt: `There is a box of <strong>${prefix}▲</strong> marbles, which is a 3-digit <strong>${isEven ? 'even' : 'odd'}</strong> number. When divided into boxes of <strong>5</strong> each, there are <strong>${rem} marbles left</strong>. What can the digit <strong>▲</strong> only be?`,
      answer: ans,
      explainEn: `Step 1: A remainder of ${rem} when dividing by 5 means the last digit ▲ must be <strong>${cand1}</strong> or <strong>${cand2}</strong>.<br>Step 2: Since ${prefix}▲ is an <strong>${isEven ? 'even' : 'odd'}</strong> number, ▲ can only be <strong>${ans}</strong>!`,
      explainZh: `步驟 1：除以 5 餘 ${rem}，個位數字 ▲ 只可以係 <strong>${cand1}</strong> 或者 <strong>${cand2}</strong>。<br>步驟 2：題目話佢係<strong>${isEven ? '雙數 (even)' : '單數 (odd)'}</strong>，所以 ▲ 只可以係 <strong>${ans}</strong>！`
    };
  };

  // --------------------------------------------------------------------------
  // 4A Chapter 7: Rhombus (Upgraded with GHPS Revision Quiz Q16 wire re-bending!)
  // --------------------------------------------------------------------------
  window.Generators['4a-ch7'] = function (level = 1) {
    const subtype = U.pickSubtype(level, [1, 2, 4], [2, 3, 4, 5], [3, 5]);

    if (subtype === 1) {
      // Visual: Identify which shape is a rhombus
      const correctIdx = U.randInt(0, 3);
      const nonRhombusTypes = U.shuffle(['rectangle', 'trapezium', 'kite', 'parallelogram']).slice(0, 3);
      const shapes = [];
      let ni = 0;
      for (let i = 0; i < 4; i++) {
        shapes.push(i === correctIdx ? 'rhombus' : nonRhombusTypes[ni++]);
      }
      const labels = ['A', 'B', 'C', 'D'];
      return {
        chapterId: '4a-ch7',
        type: 'mcq',
        fingerprint: `4a7-id-${shapes.join('-')}`,
        badge: 'Identify Rhombus 認識菱形',
        prompt: `Look at the shapes below (same tick marks mean equal sides). Which shape is a <strong>rhombus</strong>?`,
        diagram: { type: 'shape-grid', shapes, labels },
        options: labels,
        answer: labels[correctIdx],
        explainEn: `A <strong>rhombus</strong> has <strong>4 equal sides</strong> and 2 pairs of parallel opposite sides. Shape <strong>${labels[correctIdx]}</strong> has all 4 sides equal!`,
        explainZh: `<strong>菱形 (Rhombus)</strong> 嘅特徵係<strong>四條邊都相等</strong>，而且兩組對邊平行。圖 <strong>${labels[correctIdx]}</strong> 四條邊都一樣長，所以佢係菱形！`
      };
    }

    if (subtype === 2) {
      // Perimeter / side length of a rhombus
      const side = U.randInt(5, 24);
      const askPerimeter = Math.random() < 0.5;
      if (askPerimeter) {
        return {
          chapterId: '4a-ch7',
          type: 'number',
          unit: 'cm',
          fingerprint: `4a7-perim-${side}`,
          badge: 'Properties of Rhombus 菱形性質',
          prompt: `Each side of a rhombus is <strong>${side} cm</strong> long. What is the total length of all 4 sides (its perimeter)?`,
          diagram: { type: 'single-rhombus', sideLabel: `${side} cm` },
          answer: side * 4,
          explainEn: `All 4 sides of a rhombus are equal in length.<br>Total length = ${side} × 4 = <strong>${side * 4} cm</strong>.`,
          explainZh: `菱形四條邊長度相等！<br>四條邊總長度（周界）= ${side} × 4 = <strong>${side * 4} cm</strong>。`
        };
      } else {
        const perim = side * 4;
        return {
          chapterId: '4a-ch7',
          type: 'number',
          unit: 'cm',
          fingerprint: `4a7-side-${perim}`,
          badge: 'Properties of Rhombus 菱形性質',
          prompt: `A piece of wire <strong>${perim} cm</strong> long is bent to form a <strong>rhombus</strong>. How long is each side of the rhombus?`,
          diagram: { type: 'single-rhombus', sideLabel: `? cm` },
          answer: side,
          explainEn: `A rhombus has 4 equal sides.<br>Length of each side = ${perim} ÷ 4 = <strong>${side} cm</strong>.`,
          explainZh: `菱形四條邊一樣長，所以用總長度除以 4：<br>${perim} ÷ 4 = <strong>${side} cm</strong>。`
        };
      }
    }

    if (subtype === 3) {
      // Properties True/False
      const statements = [
        { s: 'A rhombus has 4 sides of equal length.', ans: 'True', en: 'Yes! By definition, all 4 sides of a rhombus are equal.', zh: '啱！菱形嘅四條邊長度一定相等。' },
        { s: 'A rhombus has 2 pairs of parallel opposite sides.', ans: 'True', en: 'Yes! Opposite sides of a rhombus are always parallel.', zh: '啱！菱形有兩組平行的對邊。' },
        { s: 'A rhombus MUST have 4 right angles.', ans: 'False', en: 'No! A rhombus does NOT need to have right angles (if it does, it is a special rhombus called a square).', zh: '錯！菱形唔一定要有直角（如果有四個直角，佢就係正方形啦）。' },
        { s: 'Opposite angles of a rhombus are equal in size.', ans: 'True', en: 'Yes! The two pairs of opposite angles in a rhombus are equal.', zh: '啱！菱形嘅對角係相等嘅。' },
        { s: 'A rhombus only has 1 pair of parallel sides.', ans: 'False', en: 'No! A shape with only 1 pair of parallel sides is a trapezium, not a rhombus. A rhombus has 2 pairs.', zh: '錯！只有一組對邊平行嘅係梯形，菱形有兩組對邊平行。' }
      ];
      const item = U.pick(statements);
      return {
        chapterId: '4a-ch7',
        type: 'truefalse',
        fingerprint: `4a7-tf-${item.s.slice(0, 20)}`,
        badge: 'Rhombus True or False 菱形是非題',
        prompt: `Is the following statement True or False?<br><div class="quote-box">"${item.s}"</div>`,
        options: ['True', 'False'],
        answer: item.ans,
        explainEn: item.en,
        explainZh: item.zh
      };
    }

    if (subtype === 4) {
      // Making a rhombus with sticks
      const len = U.randInt(6, 15);
      const other = len + U.randInt(2, 6);
      return {
        chapterId: '4a-ch7',
        type: 'mcq',
        fingerprint: `4a7-sticks-${len}-${other}`,
        badge: 'Making a Rhombus 拼砌菱形',
        prompt: `Which set of 4 sticks can be used to make a <strong>rhombus</strong>?`,
        options: U.shuffle([
          `${len} cm, ${len} cm, ${len} cm, ${len} cm`,
          `${len} cm, ${len} cm, ${other} cm, ${other} cm`,
          `${len} cm, ${len} cm, ${len} cm, ${other} cm`,
          `${len} cm, ${other} cm, ${other + 2} cm, ${other + 4} cm`
        ]),
        answer: `${len} cm, ${len} cm, ${len} cm, ${len} cm`,
        explainEn: `To make a rhombus, all 4 sticks must have the <strong>exact same length</strong> (${len} cm each).`,
        explainZh: `因為菱形四條邊一定要一樣長，所以必須揀四支都係 <strong>${len} cm</strong> 嘅小棒！`
      };
    }

    // Subtype 5: GHPS Revision Quiz Q16: Rectangle iron wire straightened and re-bent into a Rhombus!
    const side = U.randInt(6, 18); // rhombus side
    const delta = U.randInt(2, Math.min(5, side - 2));
    const rectL = side + delta;
    const rectW = side - delta;
    const perim = (rectL + rectW) * 2;
    return {
      chapterId: '4a-ch7',
      type: 'number',
      unit: 'cm',
      fingerprint: `4a7-wire-${rectL}-${rectW}`,
      badge: 'GHPS Quiz 鐵線改摺菱形題',
      prompt: `A rectangle of length <strong>${rectL} cm</strong> and width <strong>${rectW} cm</strong> is made of an iron wire. If the wire is straightened and then re-bent into a <strong>rhombus</strong>, how long is each side of the rhombus?`,
      answer: side,
      explainEn: `The total length of the wire stays the same (perimeter)!<br>Step 1: Wire length = (${rectL} + ${rectW}) × 2 = <strong>${perim} cm</strong>.<br>Step 2: A rhombus has 4 equal sides: ${perim} ÷ 4 = <strong>${side} cm</strong>!`,
      explainZh: `鐵線拉直再摺，總長度（周界）唔會變！<br>步驟 1：長方形周界 = (${rectL} + ${rectW}) × 2 = <strong>${perim} cm</strong>。<br>步驟 2：菱形四條邊相等，每條邊 = ${perim} ÷ 4 = <strong>${side} cm</strong>！`
    };
  };

  // --------------------------------------------------------------------------
  // 4A Chapter 8: Relations among Quadrilaterals
  // --------------------------------------------------------------------------
  window.Generators['4a-ch8'] = function (level = 1) {
    const subtype = U.pickSubtype(level, [1, 2], [1, 2, 3], [1, 2, 3]);

    if (subtype === 1) {
      // Classic GHPS True/False statements on quadrilateral hierarchy
      const bank = [
        { s: 'All squares are rectangles.', ans: 'True', en: 'True! A rectangle needs 4 right angles and 2 pairs of parallel sides. Every square has these properties.', zh: '啱！長方形嘅條件係有4個直角同對邊相等，正方形完全符合，所以「所有正方形都係長方形」。' },
        { s: 'All rectangles are squares.', ans: 'False', en: 'False! A rectangle does not always have 4 equal sides, so not all rectangles are squares.', zh: '錯！長方形嘅四條邊唔一定一樣長，所以唔係所有長方形都係正方形。' },
        { s: 'All squares are rhombuses.', ans: 'True', en: 'True! A rhombus needs 4 equal sides. Every square has 4 equal sides!', zh: '啱！菱形嘅條件係四條邊相等，正方形四條邊都相等，所以「所有正方形都係菱形」。' },
        { s: 'All rhombuses are squares.', ans: 'False', en: 'False! A square needs 4 right angles, but a rhombus does not always have right angles.', zh: '錯！菱形唔一定有4個直角，所以唔係所有菱形都係正方形。' },
        { s: 'All rectangles are parallelograms.', ans: 'True', en: 'True! Every rectangle has 2 pairs of parallel opposite sides, so it is a parallelogram.', zh: '啱！長方形有兩組對邊平行，所以所有長方形都係平行四邊形。' },
        { s: 'All rhombuses are parallelograms.', ans: 'True', en: 'True! Every rhombus has 2 pairs of parallel opposite sides, so it is a parallelogram.', zh: '啱！菱形有兩組對邊平行，所以所有菱形都係平行四邊形。' },
        { s: 'All parallelograms are rectangles.', ans: 'False', en: 'False! A parallelogram does not necessarily have 4 right angles.', zh: '錯！平行四邊形唔一定有4個直角，所以唔一定係長方形。' },
        { s: 'All squares are parallelograms.', ans: 'True', en: 'True! Squares have 2 pairs of parallel opposite sides, so they belong to the parallelogram family.', zh: '啱！正方形有兩組對邊平行，所以所有正方形都係平行四邊形。' },
        { s: 'All trapeziums are parallelograms.', ans: 'False', en: 'False! A trapezium only has ONE pair of parallel sides, while a parallelogram needs TWO pairs.', zh: '錯！梯形只有一組對邊平行，而平行四邊形需要兩組對邊平行。' }
      ];
      const item = U.pick(bank);
      return {
        chapterId: '4a-ch8',
        type: 'truefalse',
        fingerprint: `4a8-tf-${item.s}`,
        badge: 'Quadrilateral Relations 四邊形關係',
        prompt: `Decide whether this statement is <strong>True</strong> or <strong>False</strong>:<div class="quote-box">"${item.s}"</div>`,
        diagram: { type: 'quad-tree' },
        options: ['True', 'False'],
        answer: item.ans,
        explainEn: item.en,
        explainZh: item.zh
      };
    }

    if (subtype === 2) {
      // Multi-select: "A SQUARE is also a..."
      const targets = [
        {
          shape: 'Square (正方形)',
          correct: ['Rectangle', 'Rhombus', 'Parallelogram'],
          wrong: ['Trapezium'],
          en: 'A square has 4 right angles (so it is a Rectangle), 4 equal sides (so it is a Rhombus), and 2 pairs of parallel sides (so it is a Parallelogram).',
          zh: '正方形係最全能嘅四邊形！佢同時係長方形 (Rectangle)、菱形 (Rhombus) 同平行四邊形 (Parallelogram)，但唔係梯形 (Trapezium)。'
        },
        {
          shape: 'Rectangle (長方形)',
          correct: ['Parallelogram'],
          wrong: ['Square', 'Rhombus', 'Trapezium'],
          en: 'Every rectangle has 2 pairs of parallel sides, so it is always a Parallelogram (but not necessarily a square or rhombus).',
          zh: '所有長方形都有兩組對邊平行，所以一定係平行四邊形 (Parallelogram)。'
        },
        {
          shape: 'Rhombus (菱形)',
          correct: ['Parallelogram'],
          wrong: ['Square', 'Rectangle', 'Trapezium'],
          en: 'Every rhombus has 2 pairs of parallel sides, so it is always a Parallelogram (but not necessarily a square or rectangle).',
          zh: '所有菱形都有兩組對邊平行，所以一定係平行四邊形 (Parallelogram)。'
        }
      ];
      const t = U.pick(targets);
      return {
        chapterId: '4a-ch8',
        type: 'multiselect',
        fingerprint: `4a8-ms-${t.shape}`,
        badge: 'Family of Quadrilaterals 四邊形家族',
        prompt: `Every <strong>${t.shape}</strong> is ALSO which of the following shapes? (Select ALL that apply)`,
        options: U.shuffle(t.correct.concat(t.wrong)),
        answer: t.correct,
        explainEn: t.en,
        explainZh: t.zh
      };
    }

    // Subtype 3: Riddle — identify the shape from properties
    const riddles = [
      {
        clue: 'Which of the following shapes has <strong>ALL of the properties of BOTH a rectangle AND a rhombus</strong>?',
        ans: 'Square',
        en: 'A <strong>Square</strong> has 4 right angles (rectangle property) AND 4 equal sides (rhombus property). Note: A parallelogram does NOT have all properties of a rectangle or rhombus!',
        zh: '同時擁有長方形（4個直角）同菱形（4條邊相等）<strong>全部性質</strong>嘅圖形係<strong>正方形 (Square)</strong>！（唔好揀 Parallelogram 平行四邊形呀，佢無直角又唔一定四邊相等！）'
      },
      {
        clue: 'Fill in the blank: The <strong>[ ? ]</strong> sides of some parallelograms may NOT be equal in length.',
        ans: 'Adjacent',
        en: 'Opposite sides of a parallelogram are ALWAYS equal in length, while <strong>adjacent</strong> (neighbouring) sides may not be equal!',
        zh: '平行四邊形嘅「對邊 (opposite sides)」一定相等，但<strong>「鄰邊 (adjacent sides)」</strong>就唔一定相等！'
      },
      {
        clue: 'I have <strong>2 pairs of parallel sides</strong> and <strong>4 equal sides</strong>, and my angles are NOT right angles. What shape am I?',
        ans: 'Rhombus',
        en: '4 equal sides with no right angles describes a <strong>Rhombus</strong>.',
        zh: '四條邊相等但冇直角，就係<strong>菱形 (Rhombus)</strong>。'
      },
      {
        clue: 'I have <strong>only 1 pair of parallel sides</strong>. What shape am I?',
        ans: 'Trapezium',
        en: 'A quadrilateral with only 1 pair of parallel sides is a <strong>Trapezium</strong>.',
        zh: '只有一組對邊平行嘅四邊形係<strong>梯形 (Trapezium)</strong>。'
      }
    ];
    const r = U.pick(riddles);
    return {
      chapterId: '4a-ch8',
      type: 'mcq',
      fingerprint: `4a8-riddle-${r.ans}-${r.clue.length}`,
      badge: 'GHPS Quiz 四邊形性質',
      prompt: r.clue,
      options: r.ans === 'Adjacent'
        ? U.shuffle(['Adjacent', 'Opposite', 'Parallel', 'Equal'])
        : U.uniqueOptions(r.ans, ['Square', 'Rectangle', 'Rhombus', 'Parallelogram', 'Trapezium'], 4),
      answer: r.ans,
      explainEn: r.en,
      explainZh: r.zh
    };
  };

  // --------------------------------------------------------------------------
  // 4A Chapter 9: Dissecting Shapes
  // --------------------------------------------------------------------------
  window.Generators['4a-ch9'] = function () {
    const cases = [
      {
        id: 'rect-diag',
        prompt: `A <strong>rectangle</strong> is dissected along the dashed diagonal line. What two shapes are obtained?`,
        ans: '2 right-angled triangles',
        distractors: ['2 squares', '2 trapeziums', '1 triangle and 1 rectangle'],
        en: 'Cutting a rectangle along its diagonal splits it into <strong>2 identical right-angled triangles</strong>.',
        zh: '沿住長方形嘅對角線剪開，會得到 <strong>2 個直角三角形</strong>。'
      },
      {
        id: 'rect-mid',
        prompt: `A <strong>rectangle</strong> is dissected along the dashed vertical line in the middle. What two shapes are obtained?`,
        ans: '2 smaller rectangles',
        distractors: ['2 triangles', '2 rhombuses', '1 triangle and 1 pentagon'],
        en: 'Cutting a rectangle straight across parallel to its side gives <strong>2 smaller rectangles</strong> (or squares if the proportions match).',
        zh: '沿住中間垂直剪開長方形，會得到 <strong>2 個較細嘅長方形</strong>。'
      },
      {
        id: 'trap-cut',
        prompt: `A <strong>trapezium</strong> is dissected along the dashed line parallel to its slanted side. What two shapes are obtained?`,
        ans: '1 parallelogram and 1 triangle',
        distractors: ['2 rectangles', '2 rhombuses', '1 square and 1 pentagon'],
        en: 'The left part has 2 pairs of parallel sides (a <strong>parallelogram</strong>), and the right part has 3 sides (a <strong>triangle</strong>).',
        zh: '左邊有兩組對邊平行，係<strong>平行四邊形</strong>；右邊有三條邊，係<strong>三角形</strong>！'
      },
      {
        id: 'sq-corner',
        prompt: `A <strong>square</strong> has ONE corner cut off along the dashed line. What two shapes are obtained?`,
        ans: '1 triangle and 1 pentagon',
        distractors: ['1 triangle and 1 square', '2 triangles', '1 triangle and 1 rectangle'],
        en: 'The corner piece is a <strong>triangle</strong> (3 sides). Count the sides of the remaining piece: 3 original sides + 1 cut edge + 1 shortened edge = <strong>5 sides (a pentagon)</strong>!',
        zh: '切出來嘅角係<strong>三角形</strong>；數一數剩低嗰塊有幾多條邊：共有 <strong>5 條邊（五邊形 Pentagon）</strong>！'
      },
      {
        id: 'hex-mid',
        prompt: `A <strong>regular hexagon</strong> is dissected into two equal halves along the dashed line. What two shapes are obtained?`,
        ans: '2 trapeziums',
        distractors: ['2 rectangles', '2 triangles', '2 pentagons'],
        en: 'Each half has 4 sides with 1 pair of parallel sides, so we get <strong>2 trapeziums</strong>!',
        zh: '正六邊形沿中間對稱線切開，每一半都有 4 條邊同一組平行對邊，所以係 <strong>2 個梯形 (trapeziums)</strong>！'
      },
      {
        id: 'para-diag',
        prompt: `A <strong>parallelogram</strong> is dissected along the dashed diagonal line. What two shapes are obtained?`,
        ans: '2 triangles',
        distractors: ['2 rectangles', '2 trapeziums', '1 square and 1 triangle'],
        en: 'Cutting any quadrilateral along a diagonal from vertex to opposite vertex produces <strong>2 triangles</strong>.',
        zh: '沿住平行四邊形嘅對角線剪開，會得到 <strong>2 個三角形</strong>。'
      }
    ];
    const c = U.pick(cases);
    return {
      chapterId: '4a-ch9',
      type: 'mcq',
      fingerprint: `4a9-${c.id}`,
      badge: 'Dissecting Shapes 分割圖形',
      prompt: c.prompt,
      diagram: { type: 'dissect', variant: c.id },
      options: U.shuffle([c.ans, ...c.distractors]),
      answer: c.ans,
      explainEn: c.en,
      explainZh: c.zh
    };
  };

  // --------------------------------------------------------------------------
  // 4A Chapter 10: Forming Shapes
  // --------------------------------------------------------------------------
  window.Generators['4a-ch10'] = function () {
    const cases = [
      {
        id: 'two-eq-tri',
        prompt: `Put these <strong>2 identical equilateral triangles</strong> together along one side. What shape is formed?`,
        ans: 'Rhombus',
        distractors: ['Square', 'Rectangle', 'Pentagon'],
        en: 'All 4 outer sides are equal in length (from the equilateral triangles), forming a <strong>Rhombus</strong>!',
        zh: '兩個一樣嘅等邊三角形拼埋一齊，外面 4 條邊長度全部相等，所以拼成一個<strong>菱形 (Rhombus)</strong>！'
      },
      {
        id: 'two-right-tri-rect',
        prompt: `Put these <strong>2 identical right-angled triangles</strong> together along their longest sides (hypotenuse). What shape is formed?`,
        ans: 'Rectangle',
        distractors: ['Trapezium', 'Pentagon', 'Hexagon'],
        en: 'Joining 2 identical right-angled triangles along their longest side forms a <strong>Rectangle</strong> (with 4 right angles).',
        zh: '兩個相同嘅直角三角形沿最長嘅邊（斜邊）拼埋一齊，會形成一個有 4 個直角嘅<strong>長方形 (Rectangle)</strong>！'
      },
      {
        id: 'two-isos-right-sq',
        prompt: `Put these <strong>2 identical isosceles right-angled triangles</strong> together along their longest sides. What shape is formed?`,
        ans: 'Square',
        distractors: ['Trapezium', 'Pentagon', 'Hexagon'],
        en: 'Since the two shorter sides are equal and meet at right angles, joining them forms a <strong>Square</strong>!',
        zh: '兩個等腰直角三角形拼埋一齊，四條邊相等又有四個直角，會拼成一個<strong>正方形 (Square)</strong>！'
      },
      {
        id: 'rect-plus-tri',
        prompt: `Join a <strong>rectangle</strong> and a <strong>right-angled triangle</strong> of the same height side by side. What shape is formed?`,
        ans: 'Trapezium',
        distractors: ['Parallelogram', 'Rhombus', 'Square'],
        en: 'The top and bottom sides are parallel, while the other two sides are NOT parallel (one straight, one slanted). That makes a <strong>Trapezium</strong>!',
        zh: '上下兩條邊平行，但左右兩條邊唔平行（一邊直、一邊斜），所以拼成一個<strong>梯形 (Trapezium)</strong>！'
      },
      {
        id: 'two-trap-hex',
        prompt: `Join these <strong>2 identical trapeziums</strong> along their longest parallel sides. What polygon is formed?`,
        ans: 'Hexagon',
        distractors: ['Rectangle', 'Pentagon', 'Rhombus'],
        en: 'Count the outer sides after joining: 3 outer sides on top + 3 outer sides on bottom = <strong>6 sides (a Hexagon)</strong>!',
        zh: '數一數拼完之後外面嘅邊：上面 3 條 + 下面 3 條 = <strong>6 條邊（六邊形 Hexagon）</strong>！'
      }
    ];
    const c = U.pick(cases);
    return {
      chapterId: '4a-ch10',
      type: 'mcq',
      fingerprint: `4a10-${c.id}`,
      badge: 'Forming Shapes 拼砌圖形',
      prompt: c.prompt,
      diagram: { type: 'form', variant: c.id },
      options: U.shuffle([c.ans, ...c.distractors]),
      answer: c.ans,
      explainEn: c.en,
      explainZh: c.zh
    };
  };
})();
