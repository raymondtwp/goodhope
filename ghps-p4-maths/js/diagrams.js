// ============================================================================
// GHPS P4 Maths — Crisp SVG Diagram Renderers
// ============================================================================

window.DiagramRenderer = (function () {
  function drawTick(x1, y1, x2, y2, count = 1) {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const ux = dx / len;
    const uy = dy / len;
    let out = '';
    const offsets = count === 1 ? [0] : [-3.5, 3.5];
    for (const off of offsets) {
      const cx = mx + ux * off;
      const cy = my + uy * off;
      out += `<line x1="${cx - nx * 5}" y1="${cy - ny * 5}" x2="${cx + nx * 5}" y2="${cy + ny * 5}" stroke="#be123c" stroke-width="2" stroke-linecap="round"/>`;
    }
    return out;
  }

  function renderShapeSVG(type) {
    if (type === 'rhombus') {
      const pts = [[60, 14], [104, 52], [60, 90], [16, 52]];
      const poly = pts.map(p => p.join(',')).join(' ');
      return `<svg viewBox="0 0 120 104" class="mini-shape-svg">
        <polygon points="${poly}" fill="#fce7f3" stroke="#db2777" stroke-width="2.5" stroke-linejoin="round"/>
        ${drawTick(60, 14, 104, 52, 1)}
        ${drawTick(104, 52, 60, 90, 1)}
        ${drawTick(60, 90, 16, 52, 1)}
        ${drawTick(16, 52, 60, 14, 1)}
      </svg>`;
    }
    if (type === 'rectangle') {
      return `<svg viewBox="0 0 120 104" class="mini-shape-svg">
        <rect x="14" y="24" width="92" height="56" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.5" rx="1"/>
        ${drawTick(14, 24, 106, 24, 2)}
        ${drawTick(14, 80, 106, 80, 2)}
        ${drawTick(14, 24, 14, 80, 1)}
        ${drawTick(106, 24, 106, 80, 1)}
      </svg>`;
    }
    if (type === 'trapezium') {
      return `<svg viewBox="0 0 120 104" class="mini-shape-svg">
        <polygon points="34,24 86,24 106,80 14,80" fill="#fef3c7" stroke="#d97706" stroke-width="2.5" stroke-linejoin="round"/>
        ${drawTick(34, 24, 14, 80, 1)}
        ${drawTick(86, 24, 106, 80, 1)}
      </svg>`;
    }
    if (type === 'kite') {
      return `<svg viewBox="0 0 120 104" class="mini-shape-svg">
        <polygon points="60,10 96,42 60,94 24,42" fill="#d1fae5" stroke="#059669" stroke-width="2.5" stroke-linejoin="round"/>
        ${drawTick(60, 10, 96, 42, 1)}
        ${drawTick(60, 10, 24, 42, 1)}
        ${drawTick(96, 42, 60, 94, 2)}
        ${drawTick(24, 42, 60, 94, 2)}
      </svg>`;
    }
    // parallelogram
    return `<svg viewBox="0 0 120 104" class="mini-shape-svg">
      <polygon points="30,24 106,24 90,80 14,80" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5" stroke-linejoin="round"/>
      ${drawTick(30, 24, 106, 24, 2)}
      ${drawTick(14, 80, 90, 80, 2)}
      ${drawTick(30, 24, 14, 80, 1)}
      ${drawTick(106, 24, 90, 80, 1)}
    </svg>`;
  }

  function renderShapeGrid(cfg) {
    return `<div class="diagram-shape-grid">
      ${cfg.shapes.map((s, i) => `
        <div class="shape-card">
          <div class="shape-badge">${cfg.labels[i]}</div>
          ${renderShapeSVG(s)}
        </div>
      `).join('')}
    </div>`;
  }

  function renderSingleRhombus(cfg) {
    return `<div class="diagram-center">
      <svg viewBox="0 0 220 150" class="single-diagram-svg">
        <polygon points="110,16 184,75 110,134 36,75" fill="#fce7f3" stroke="#db2777" stroke-width="3" stroke-linejoin="round"/>
        ${drawTick(110, 16, 184, 75, 1)}
        ${drawTick(184, 75, 110, 134, 1)}
        ${drawTick(110, 134, 36, 75, 1)}
        ${drawTick(36, 75, 110, 16, 1)}
        <text x="158" y="38" fill="#9d174d" font-size="14" font-weight="700">${cfg.sideLabel}</text>
      </svg>
    </div>`;
  }

  function renderQuadTree() {
    return `<div class="diagram-center">
      <svg viewBox="0 0 380 155" class="quad-tree-svg">
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
          </marker>
        </defs>
        <!-- Lines -->
        <line x1="190" y1="34" x2="115" y2="62" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr)"/>
        <line x1="190" y1="34" x2="265" y2="62" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr)"/>
        <line x1="115" y1="92" x2="178" y2="118" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr)"/>
        <line x1="265" y1="92" x2="202" y2="118" stroke="#94a3b8" stroke-width="2" marker-end="url(#arr)"/>
        <!-- Nodes -->
        <rect x="115" y="6" width="150" height="28" rx="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
        <text x="190" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">Parallelogram 平行四邊形</text>

        <rect x="40" y="64" width="142" height="28" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <text x="111" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">Rectangle 長方形</text>

        <rect x="198" y="64" width="142" height="28" rx="14" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
        <text x="269" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#9d174d">Rhombus 菱形</text>

        <rect x="128" y="120" width="124" height="28" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="190" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">Square 正方形</text>
      </svg>
    </div>`;
  }

  function renderDissect(cfg) {
    let body = '';
    const cutStyle = `stroke="#e11d48" stroke-width="3" stroke-dasharray="7,5" stroke-linecap="round"`;
    if (cfg.variant === 'rect-diag') {
      body = `<rect x="40" y="30" width="180" height="100" fill="#e0e7ff" stroke="#4338ca" stroke-width="3"/>
              <line x1="40" y1="30" x2="220" y2="130" ${cutStyle}/>`;
    } else if (cfg.variant === 'rect-mid') {
      body = `<rect x="40" y="30" width="180" height="100" fill="#e0e7ff" stroke="#4338ca" stroke-width="3"/>
              <line x1="130" y1="24" x2="130" y2="136" ${cutStyle}/>`;
    } else if (cfg.variant === 'trap-cut') {
      body = `<polygon points="50,30 165,30 220,130 50,130" fill="#fef3c7" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>
              <line x1="165" y1="30" x2="165" y2="130" ${cutStyle}/>`;
    } else if (cfg.variant === 'sq-corner') {
      body = `<rect x="70" y="20" width="120" height="120" fill="#d1fae5" stroke="#047857" stroke-width="3"/>
              <line x1="135" y1="20" x2="190" y2="75" ${cutStyle}/>`;
    } else if (cfg.variant === 'hex-mid') {
      body = `<polygon points="85,22 175,22 218,80 175,138 85,138 42,80" fill="#fce7f3" stroke="#be185d" stroke-width="3" stroke-linejoin="round"/>
              <line x1="36" y1="80" x2="224" y2="80" ${cutStyle}/>`;
    } else {
      // para-diag
      body = `<polygon points="72,30 224,30 188,130 36,130" fill="#ede9fe" stroke="#6d28d9" stroke-width="3" stroke-linejoin="round"/>
              <line x1="72" y1="30" x2="188" y2="130" ${cutStyle}/>`;
    }
    return `<div class="diagram-center">
      <svg viewBox="0 0 260 160" class="single-diagram-svg">
        ${body}
        <text x="232" y="24" font-size="18">✂️</text>
      </svg>
    </div>`;
  }

  function renderForm(cfg) {
    let body = '';
    if (cfg.variant === 'two-eq-tri') {
      body = `<polygon points="65,28 112,110 18,110" fill="#fce7f3" stroke="#db2777" stroke-width="2.5" stroke-linejoin="round"/>
              <text x="130" y="80" text-anchor="middle" font-size="24" font-weight="700" fill="#7c3aed">+</text>
              <polygon points="195,110 242,28 148,28" fill="#fbcfe8" stroke="#db2777" stroke-width="2.5" stroke-linejoin="round"/>`;
    } else if (cfg.variant === 'two-right-tri-rect') {
      body = `<polygon points="24,32 24,112 114,112" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.5" stroke-linejoin="round"/>
              <rect x="24" y="98" width="14" height="14" fill="none" stroke="#4f46e5" stroke-width="2"/>
              <text x="134" y="80" text-anchor="middle" font-size="24" font-weight="700" fill="#7c3aed">+</text>
              <polygon points="242,32 152,32 242,112" fill="#c7d2fe" stroke="#4f46e5" stroke-width="2.5" stroke-linejoin="round"/>
              <rect x="228" y="32" width="14" height="14" fill="none" stroke="#4f46e5" stroke-width="2"/>`;
    } else if (cfg.variant === 'two-isos-right-sq') {
      body = `<polygon points="34,34 34,114 114,114" fill="#fef3c7" stroke="#d97706" stroke-width="2.5" stroke-linejoin="round"/>
              <rect x="34" y="100" width="14" height="14" fill="none" stroke="#d97706" stroke-width="2"/>
              <text x="134" y="80" text-anchor="middle" font-size="24" font-weight="700" fill="#7c3aed">+</text>
              <polygon points="234,34 154,34 234,114" fill="#fde68a" stroke="#d97706" stroke-width="2.5" stroke-linejoin="round"/>
              <rect x="220" y="34" width="14" height="14" fill="none" stroke="#d97706" stroke-width="2"/>`;
    } else if (cfg.variant === 'rect-plus-tri') {
      body = `<rect x="24" y="36" width="90" height="76" fill="#d1fae5" stroke="#059669" stroke-width="2.5"/>
              <text x="136" y="80" text-anchor="middle" font-size="24" font-weight="700" fill="#7c3aed">+</text>
              <polygon points="164,36 164,112 224,112" fill="#a7f3d0" stroke="#059669" stroke-width="2.5" stroke-linejoin="round"/>`;
    } else {
      // two-trap-hex
      body = `<polygon points="44,44 96,44 118,96 22,96" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5" stroke-linejoin="round"/>
              <text x="136" y="78" text-anchor="middle" font-size="24" font-weight="700" fill="#7c3aed">+</text>
              <polygon points="154,44 250,44 228,96 176,96" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2.5" stroke-linejoin="round"/>`;
    }
    return `<div class="diagram-center">
      <svg viewBox="0 0 272 136" class="single-diagram-svg">
        ${body}
      </svg>
    </div>`;
  }

  function renderCompassMap(cfg) {
    let cells = '';
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const p = cfg.grid[r][c];
        const isCenter = r === 1 && c === 1;
        cells += `<div class="map-cell ${isCenter ? 'map-center' : ''}">
          <div class="map-emoji">${p.emoji}</div>
          <div class="map-label">${p.name}</div>
        </div>`;
      }
    }
    const deg = cfg.northDeg || 0;
    const arrowSVG = `
      <div class="rotated-compass-indicator" title="North Arrow">
        <svg viewBox="0 0 84 84" width="66" height="66">
          <circle cx="42" cy="42" r="36" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>
          <g transform="rotate(${deg} 42 42)">
            <line x1="42" y1="64" x2="42" y2="22" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
            <polygon points="42,10 33,26 51,26" fill="#dc2626"/>
            <text x="42" y="76" text-anchor="middle" font-size="10" font-weight="800" fill="#64748b">S</text>
          </g>
          <text x="42" y="46" text-anchor="middle" font-size="14" font-weight="900" fill="#dc2626"
                transform="rotate(${deg} 42 42) translate(0, -18) rotate(${-deg} 42 42)">N</text>
        </svg>
        <div class="map-north-badge">${deg === 0 ? '⬆️ N = Up (北向上)' : '🧭 注意 N 箭咀方向！'}</div>
      </div>
    `;
    return `<div class="compass-map-wrap">
      ${arrowSVG}
      <div class="map-grid-3x3">${cells}</div>
    </div>`;
  }

  function renderCompassRose() {
    return `<div class="diagram-center">
      <svg viewBox="0 0 180 180" class="compass-svg">
        <circle cx="90" cy="90" r="62" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="90" y1="24" x2="90" y2="156" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="24" y1="90" x2="156" y2="90" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="46" y1="46" x2="134" y2="134" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,3"/>
        <line x1="134" y1="46" x2="46" y2="134" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,3"/>
        <polygon points="90,26 98,84 90,90 82,84" fill="#ef4444"/>
        <polygon points="90,154 98,96 90,90 82,96" fill="#3b82f6"/>
        <circle cx="90" cy="90" r="6" fill="#1e293b"/>
        <text x="90" y="18" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">N</text>
        <text x="90" y="172" text-anchor="middle" font-size="14" font-weight="800" fill="#2563eb">S</text>
        <text x="168" y="95" text-anchor="middle" font-size="14" font-weight="800" fill="#334155">E</text>
        <text x="12" y="95" text-anchor="middle" font-size="14" font-weight="800" fill="#334155">W</text>
        <text x="144" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">NE</text>
        <text x="144" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">SE</text>
        <text x="36" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">NW</text>
        <text x="36" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">SW</text>
      </svg>
    </div>`;
  }

  function renderBarChart(cfg) {
    const W = 440, H = 260;
    const padL = 64, padR = 24, padT = 36, padB = 42;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;
    const numSteps = Math.round(cfg.maxVal / cfg.step);
    const colors = ['#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4'];

    let grid = '';
    for (let i = 0; i <= numSteps; i++) {
      const val = i * cfg.step;
      const y = padT + chartH - (val / cfg.maxVal) * chartH;
      grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="${i === 0 ? '#475569' : '#cbd5e1'}" stroke-width="${i === 0 ? 2 : 1}"/>`;
      grid += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" font-weight="600" fill="#475569">${val.toLocaleString()}</text>`;
      // Faint half-step guide line
      if (i < numSteps) {
        const halfY = padT + chartH - ((val + cfg.step / 2) / cfg.maxVal) * chartH;
        grid += `<line x1="${padL}" y1="${halfY}" x2="${W - padR}" y2="${halfY}" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3,3"/>`;
      }
    }

    const barSlot = chartW / cfg.labels.length;
    const barW = Math.min(44, barSlot * 0.56);
    let bars = '';
    cfg.values.forEach((v, idx) => {
      const bh = (v / cfg.maxVal) * chartH;
      const x = padL + idx * barSlot + (barSlot - barW) / 2;
      const y = padT + chartH - bh;
      bars += `<rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="6" fill="${colors[idx % colors.length]}" opacity="0.9"/>`;
      bars += `<text x="${x + barW / 2}" y="${padT + chartH + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">${cfg.labels[idx]}</text>`;
    });

    return `<div class="diagram-center">
      <svg viewBox="0 0 ${W} ${H}" class="barchart-svg">
        <text x="${W / 2}" y="20" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e293b">${cfg.title}</text>
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + chartH}" stroke="#475569" stroke-width="2"/>
        ${grid}
        ${bars}
      </svg>
    </div>`;
  }

  function render(diagram) {
    if (!diagram) return '';
    switch (diagram.type) {
      case 'shape-grid': return renderShapeGrid(diagram);
      case 'single-rhombus': return renderSingleRhombus(diagram);
      case 'quad-tree': return renderQuadTree();
      case 'dissect': return renderDissect(diagram);
      case 'form': return renderForm(diagram);
      case 'compass-map': return renderCompassMap(diagram);
      case 'compass-rose': return renderCompassRose();
      case 'bar-chart': return renderBarChart(diagram);
      default: return '';
    }
  }

  return { render };
})();
