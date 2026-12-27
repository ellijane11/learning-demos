/* Volcano and Earthquake Lab: original artwork drawn in code. No injuries and no disaster scenes. */
(() => {
  const S = window.SITE;
  const F = 'font-family="Lexend,sans-serif"', INK = '#22201e';
  const t = (x, y, s, str, o = '') => `<text x="${x}" y="${y}" font-size="${s}" ${F} ${o}>${str}</text>`;
  const arrow = (x1, y1, x2, y2, c = INK, w = 4) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 10;
    return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y2}L${x2 - h * Math.cos(a - .5)} ${y2 - h * Math.sin(a - .5)}L${x2 - h * Math.cos(a + .5)} ${y2 - h * Math.sin(a + .5)}Z" fill="${c}"/>`; };

  /* ---------- Earth's layers ---------- */
  const layersArt = () => `<svg viewBox="0 0 400 300" role="img" aria-label="The Earth cut open to show the crust, mantle, outer core and inner core.">
    <rect width="400" height="300" rx="16" fill="#0f1d33"/>${[[30, 40], [370, 60], [340, 260], [60, 250], [200, 20]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join('')}
    <circle cx="150" cy="150" r="120" fill="#3d8bd4"/><path d="M80 80Q110 60 140 90T200 70M60 170Q90 150 120 180T160 210M190 200Q220 190 240 220" stroke="#4caf6a" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path d="M150 150L150 30A120 120 0 0 1 270 150Z" fill="#8a5a33"/><path d="M150 150L150 38A112 112 0 0 1 262 150Z" fill="#e8742a"/>
    <path d="M150 150L150 82A68 68 0 0 1 218 150Z" fill="#f5b631"/><path d="M150 150L150 116A34 34 0 0 1 184 150Z" fill="#fff1a8"/>
    ${[['Crust', 34, '#8a5a33'], ['Mantle', 64, '#e8742a'], ['Outer core', 110, '#f5b631'], ['Inner core', 140, '#c9a400']].map(([n, y, c], i) => `<line x1="${[205, 230, 196, 166][i]}" y1="${[38 + 2, 70, 112, 140][i]}" x2="290" y2="${[50, 95, 140, 185][i]}" stroke="#fff" stroke-width="1.5"/><circle cx="290" cy="${[50, 95, 140, 185][i]}" r="5" fill="${c}"/>${t(300, [55, 100, 145, 190][i], 15, n, `font-weight="700" fill="#fff"`)}`).join('')}
    ${t(300, 210, 11, 'about 5,000 °C or more', 'fill="#c9d6ea"')}</svg>`;

  /* ---------- volcano: shape and eruption depend on magma thickness and gas ---------- */
  function volcano(thick, gas, o = {}) {
    const W = 480, H = 320, base = 250, peak = 250 - (60 + thick * 110), half = 220 - thick * 120, E = thick * .6 + gas * .4;
    const L = 240 - half, R = 240 + half, mw = 14 - thick * 6;
    const lava = `hsl(${22 - thick * 14} 90% ${55 - thick * 18}%)`;
    let erupt = '';
    if (o.erupt) {
      if (E < .4) erupt = `<g class="lavaflow">${[-1, 1].map(s => `<path d="M${240 + s * mw} ${peak}Q${240 + s * half * .45} ${peak + (base - peak) * .45} ${240 + s * half * .85} ${base - 4}" fill="none" stroke="${lava}" stroke-width="10" stroke-linecap="round" pathLength="100"/>`).join('')}</g>
        <g class="fountain"><path d="M232 ${peak}Q240 ${peak - 30 - gas * 30} 248 ${peak}" fill="${lava}"/></g>`;
      else if (E < .68) erupt = `<g class="fountain"><path d="M226 ${peak}Q240 ${peak - 70 - gas * 40} 254 ${peak}" fill="${lava}"/></g><g class="ash small">${[0, 1, 2].map(i => `<circle cx="${236 + i * 6}" cy="${peak - 70 - i * 22}" r="${20 + i * 6}" fill="#8e8a86" fill-opacity=".8"/>`).join('')}</g>
        <g class="lavaflow">${[-1, 1].map(s => `<path d="M${240 + s * mw} ${peak}L${240 + s * half * .45} ${peak + (base - peak) * .5}" fill="none" stroke="${lava}" stroke-width="7" stroke-linecap="round" pathLength="100"/>`).join('')}</g>`;
      else erupt = `<g class="ash">${[...Array(7)].map((_, i) => `<circle cx="${240 + (i % 2 ? 1 : -1) * i * 4}" cy="${peak - 20 - i * 28}" r="${24 + i * 7}" fill="${i % 2 ? '#77726d' : '#8e8a86'}"/>`).join('')}</g>
        <g class="bombs">${[[-1, 90], [1, 120], [-1, 150], [1, 70]].map(([s, d], i) => `<circle cx="${240 + s * d}" cy="${peak - 40 - i * 16}" r="5" fill="#4a3b32" style="--i:${i}"/>`).join('')}</g>`;
    }
    return `<svg viewBox="0 0 ${W} ${H}" class="volc" role="img" aria-label="${o.label || `A volcano with ${thick < .35 ? 'runny' : thick < .7 ? 'medium' : 'thick'} magma and ${gas < .35 ? 'little' : gas < .7 ? 'some' : 'lots of'} gas${o.erupt ? (E < .4 ? ', erupting gently with lava flows' : E < .68 ? ', erupting with a lava fountain and some ash' : ', erupting explosively with a tall ash column') : ''}.`}">
      <rect width="${W}" height="${H}" rx="16" fill="#cfe7f5"/><rect y="${base}" width="${W}" height="${H - base}" fill="#8a6a4a"/>
      <path d="M0 ${base + 22}H${W}" stroke="#7a5b3d" stroke-width="3"/><path d="M0 ${base + 46}H${W}" stroke="#6e5034" stroke-width="3"/>
      <ellipse cx="240" cy="${H - 18}" rx="${70 + thick * 10}" ry="22" fill="${lava}"/>${[...Array(Math.round(gas * 8))].map((_, i) => `<circle cx="${190 + (i * 37) % 100}" cy="${H - 22 + (i % 3) * 6 - 6}" r="${3 + thick * 2}" fill="#fff" fill-opacity=".75"/>`).join('')}
      <path d="M240 ${H - 36}L240 ${peak + 6}" stroke="${lava}" stroke-width="${mw}" />
      <path d="M${L} ${base}Q${240 - half * .35} ${peak + 10 + thick * 6} ${240 - mw * 1.6} ${peak}H${240 + mw * 1.6}Q${240 + half * .35} ${peak + 10 + thick * 6} ${R} ${base}Z" fill="${thick > .6 ? '#7d6a5a' : '#5b4a3e'}"/>
      <path d="M240 ${base + 2}L240 ${peak + 6}" stroke="${lava}" stroke-width="${mw}" opacity=".9"/>
      ${erupt}
      ${t(16, H - 12, 12, 'magma chamber', 'font-weight="700" fill="#fff"')}</svg>`;
  }

  /* ---------- plate boundaries: kind is 'apart' | 'together' | 'slide'; k runs 0 → 1 ---------- */
  function plates(kind, k = .5, o = {}) {
    const W = 480, H = 260;
    if (kind === 'apart') {
      const g = 14 + k * 70;
      return `<svg viewBox="0 0 ${W} ${H}" class="plates" role="img" aria-label="Two plates moving apart. Magma rises into the gap and cools to make new crust.">
        <rect width="${W}" height="${H}" rx="16" fill="#cfe7f5"/><rect y="120" width="${W}" height="140" fill="#e8742a"/>
        <path d="M0 100H${240 - g / 2}V140H0Z" fill="#6b5a4e"/><path d="M${W} 100H${240 + g / 2}V140H${W}Z" fill="#6b5a4e"/>
        <path d="M${240 - g / 2} 140Q240 ${108 - k * 14} ${240 + g / 2} 140Z" fill="#f5b631"/><path d="M${240 - g / 2} 112H${240 + g / 2}" stroke="#3b302a" stroke-width="${6 + k * 6}"/>
        ${[-1, 1].map(s => `<path d="M${240 + s * 30} 230Q${240 + s * 120} 200 ${240 + s * 200} 230" fill="none" stroke="#c4521d" stroke-width="3" stroke-dasharray="8 6" class="mflow"/>`).join('')}
        ${arrow(150, 70, 70, 70)}${arrow(330, 70, 410, 70)}${t(240, 36, 15, 'Plates move apart: new crust forms', `text-anchor="middle" font-weight="700" fill="${INK}"`)}${t(240, 250, 12, 'rising magma', `text-anchor="middle" font-weight="600" fill="#fff"`)}</svg>`;
    }
    if (kind === 'together') {
      const dx = k * 60, vh = 10 + k * 46;
      return `<svg viewBox="0 0 ${W} ${H}" class="plates" role="img" aria-label="An ocean plate sinks under a continent. Rock melts and rises to feed a volcano.">
        <rect width="${W}" height="${H}" rx="16" fill="#cfe7f5"/><rect y="110" width="${W}" height="150" fill="#e8742a"/><rect y="70" width="${200 + dx}" height="40" fill="#3d8bd4"/>
        <path d="M0 110H${200 + dx}L${280 + dx} ${150 + k * 20}L${300 + dx} ${210 + k * 30}L${280 + dx} ${215 + k * 30}L${255 + dx} ${165 + k * 20}L${190 + dx} 126H0Z" fill="#4a4f57"/>
        <path d="M${200 + dx} 110L${W} 110V${70}H${300}Q${330} ${70 - vh} ${345} ${70 - vh}Q${360} ${70 - vh} ${390} ${70}H${W}V130H${230 + dx}Z" fill="#a0865f"/>
        <circle cx="345" cy="${150}" r="${8 + k * 10}" fill="#f5b631"/><path d="M345 140V${74 - vh}" stroke="#f5b631" stroke-width="5" stroke-dasharray="6 5" class="mflow"/>
        ${arrow(60, 50, 140, 50)}${arrow(460, 50, 410, 50)}${t(240, 30, 15, 'Plates push together: one sinks, a volcano grows', `text-anchor="middle" font-weight="700" fill="${INK}"`)}
        ${t(40, 98, 12, 'ocean plate', 'font-weight="600" fill="#fff"')}${t(400, 124, 12, 'continent', 'font-weight="600" fill="#fff"')}</svg>`;
    }
    const off = k * 60;
    return `<svg viewBox="0 0 ${W} ${H}" class="plates" role="img" aria-label="Seen from above, two plates slide past each other along a fault. A fence that crosses the fault has been pulled apart.">
      <rect width="${W}" height="${H}" rx="16" fill="#b9d98a"/><rect x="242" width="${W - 242}" height="${H}" fill="#a9cf78"/>
      <path d="M240 0V${H}" stroke="#6b5a4e" stroke-width="5" stroke-dasharray="14 8"/>
      <path d="M20 ${130 - off / 2}H238" stroke="#7a4f2c" stroke-width="5"/>${[...Array(7)].map((_, i) => `<rect x="${24 + i * 32}" y="${120 - off / 2}" width="6" height="22" fill="#7a4f2c"/>`).join('')}
      <path d="M244 ${130 + off / 2}H460" stroke="#7a4f2c" stroke-width="5"/>${[...Array(7)].map((_, i) => `<rect x="${250 + i * 32}" y="${120 + off / 2}" width="6" height="22" fill="#7a4f2c"/>`).join('')}
      ${o.jolt ? '<g class="jolt" stroke="#22201e" stroke-width="3" fill="none"><path d="M222 60l-10 -10M258 60l10 -10M222 200l-10 10M258 200l10 10"/></g>' : ''}
      ${arrow(60, 230, 60, 180)}${arrow(420, 180, 420, 230)}${t(240, 28, 14, 'Plates slide past: they stick, then jerk', `text-anchor="middle" font-weight="700" fill="${INK}"`)}${t(250, 60, 12, 'fault', `font-weight="700" fill="${INK}"`)}</svg>`;
  }

  /* ---------- epicentre map: stations and circles ---------- */
  function epiMap(st3, circles, o = {}) {
    const W = 480, H = 320;
    return `<svg viewBox="0 0 ${W} ${H}" class="epimap" role="${o.tap ? 'group' : 'img'}" aria-label="${o.label || 'A map with three seismometer stations.'}">
      <rect width="${W}" height="${H}" rx="16" fill="#e9e2cf"/>${[...Array(12)].map((_, i) => `<line x1="${i * 40}" x2="${i * 40}" y1="0" y2="${H}" stroke="#d8cfb8"/>`).join('')}${[...Array(8)].map((_, i) => `<line y1="${i * 40}" y2="${i * 40}" x1="0" x2="${W}" stroke="#d8cfb8"/>`).join('')}
      <path d="M0 260Q120 230 200 270T480 250V320H0Z" fill="#a9d3e6"/><path d="M300 0Q330 60 310 120T360 220" fill="none" stroke="#7fb7d6" stroke-width="5"/>
      ${circles.map((r, i) => r ? `<circle cx="${st3[i][0]}" cy="${st3[i][1]}" r="${r}" fill="none" stroke="${['#d9480f', '#1971c2', '#2f9e44'][i]}" stroke-width="3" class="grow"/>` : '').join('')}
      ${st3.map(([x, y], i) => `<path d="M${x} ${y - 12}L${x + 11} ${y + 8}H${x - 11}Z" fill="${['#d9480f', '#1971c2', '#2f9e44'][i]}" stroke="#fff" stroke-width="2"/>${t(x + 14, y + 6, 14, 'ABC'[i], `font-weight="800" fill="${INK}"`)}`).join('')}
      ${o.guess ? `<path d="M${o.guess[0] - 9} ${o.guess[1] - 9}L${o.guess[0] + 9} ${o.guess[1] + 9}M${o.guess[0] + 9} ${o.guess[1] - 9}L${o.guess[0] - 9} ${o.guess[1] + 9}" stroke="${INK}" stroke-width="4"/>` : ''}
      ${o.epi ? `<g class="pulse"><circle cx="${o.epi[0]}" cy="${o.epi[1]}" r="10" fill="#e03131"/><circle cx="${o.epi[0]}" cy="${o.epi[1]}" r="20" fill="none" stroke="#e03131" stroke-width="3"/></g>` : ''}
      ${o.tap ? `<rect width="${W}" height="${H}" fill="transparent" class="tapzone" data-epi="1"/>` : ''}
      ${t(W - 10, 20, 11, '1 square = 20 km', `text-anchor="end" fill="#6b604a"`)}</svg>`;
  }
  const circlesFig = () => epiMap([[110, 90], [360, 70], [220, 250]], [Math.hypot(110 - 230, 90 - 150), Math.hypot(360 - 230, 70 - 150), Math.hypot(220 - 230, 250 - 150)], { epi: [230, 150], label: 'Three circles drawn around three stations meet at one point: the epicentre.' }).replace('class="epimap"', 'class="epimap" style="max-width:420px"');

  /* ---------- towers for the shake table ---------- */
  function tower(o) {
    const fl = o.floors, w = o.wide ? 120 : 70, fh = 26, x0 = 200 - w / 2, top = 250 - fl * fh;
    const floors = [...Array(fl)].map((_, i) => { const y = 250 - (i + 1) * fh;
      return `<rect x="${x0}" y="${y}" width="${w}" height="${fh}" fill="${i % 2 ? '#f4d6a8' : '#efc98e'}" stroke="#9b6f3a" stroke-width="2.5"/>
        ${o.braced ? `<path d="M${x0} ${y}L${x0 + w} ${y + fh}M${x0 + w} ${y}L${x0} ${y + fh}" stroke="#5b6b7a" stroke-width="2.5"/>` : ''}
        <rect x="${x0 + 8}" y="${y + 7}" width="12" height="12" fill="#a5d8ff"/><rect x="${x0 + w - 20}" y="${y + 7}" width="12" height="12" fill="#a5d8ff"/>`; }).join('');
    return `<svg viewBox="0 0 400 300" class="towersvg" role="img" aria-label="${o.label || `A model tower, ${fl} floors, ${o.wide ? 'wide' : 'narrow'}${o.braced ? ', with cross braces' : ''}${o.iso ? ', on rubber pads' : ''}.`}">
      <rect width="400" height="300" rx="16" fill="#eef3f8"/>
      <g class="table ${o.anim || ''}"><rect x="60" y="${o.iso ? 262 : 252}" width="280" height="14" rx="4" fill="#5b6b7a"/>
        <g class="tower ${o.fate || ''}" style="--fl:${fl}">${o.iso ? `${[0, 1, 2].map(i => `<rect x="${x0 + 4 + i * (w - 20) / 2}" y="250" width="12" height="12" rx="3" fill="#2b2b2b"/>`).join('')}` : ''}<g transform="translate(0 ${o.iso ? 0 : 2})">${floors}<path d="M${x0 - 6} ${top}H${x0 + w + 6}" stroke="#9b6f3a" stroke-width="5"/></g></g></g>
      <rect x="40" y="276" width="320" height="14" rx="4" fill="#3c4650"/>${t(200, 22, 12, 'Shake table', `text-anchor="middle" font-weight="700" fill="${INK}"`)}</svg>`;
  }

  /* ---------- simplified world map ---------- */
  const P = (lon, lat) => `${((lon + 180) * 2).toFixed(1)},${((80 - lat) * 2).toFixed(1)}`;
  const poly = pts => pts.map(([a, b]) => P(a, b)).join(' ');
  const LAND = [
    [[-166, 68], [-156, 71], [-125, 70], [-95, 72], [-80, 73], [-65, 62], [-56, 52], [-66, 45], [-75, 38], [-81, 31], [-80, 25], [-84, 30], [-90, 29], [-97, 26], [-97, 21], [-90, 21], [-87, 15], [-83, 9], [-77, 8], [-85, 11], [-92, 15], [-105, 20], [-110, 23], [-115, 30], [-118, 34], [-123, 38], [-124, 42], [-124, 48], [-130, 54], [-140, 60], [-150, 60], [-158, 57], [-165, 60]],
    [[-50, 60], [-42, 60], [-20, 70], [-20, 80], [-60, 80], [-70, 77], [-55, 70]],
    [[-77, 8], [-72, 12], [-62, 10], [-50, 0], [-35, -6], [-38, -13], [-40, -22], [-48, -28], [-58, -38], [-65, -42], [-68, -52], [-74, -52], [-73, -40], [-71, -30], [-70, -18], [-76, -14], [-81, -6], [-80, 1]],
    [[-10, 36], [-9, 43], [-2, 44], [-5, 48], [3, 51], [8, 54], [10, 58], [5, 62], [15, 69], [28, 71], [40, 67], [60, 69], [70, 73], [100, 77], [140, 72], [180, 68], [180, 64], [170, 60], [160, 56], [150, 59], [140, 54], [135, 44], [128, 38], [122, 40], [121, 32], [118, 24], [108, 21], [106, 10], [100, 13], [100, 3], [104, 1], [98, 8], [94, 16], [90, 22], [80, 15], [77, 8], [72, 20], [67, 24], [57, 25], [56, 27], [50, 30], [48, 29], [44, 13], [43, 12], [38, 22], [34, 28], [35, 32], [36, 36], [28, 36], [22, 37], [18, 40], [15, 38], [12, 42], [8, 44], [3, 43], [0, 39], [-6, 36]],
    [[-17, 21], [-16, 12], [-8, 4], [5, 5], [9, 4], [10, -2], [13, -12], [12, -18], [18, -34], [25, -34], [33, -26], [36, -18], [40, -11], [40, -3], [44, 3], [51, 11], [43, 12], [38, 18], [33, 29], [32, 31], [25, 32], [20, 31], [10, 34], [10, 37], [0, 36], [-6, 36], [-10, 30]],
    [[114, -22], [122, -18], [130, -12], [137, -12], [142, -11], [146, -19], [153, -26], [150, -37], [141, -38], [135, -35], [131, -31], [118, -35], [115, -34]],
    [[95, 5], [106, -6], [102, -4]], [[109, 1], [117, 7], [119, 1], [116, -4], [110, -3]], [[131, -1], [141, -3], [150, -10], [142, -9], [135, -4]],
    [[130, 31], [135, 34], [140, 36], [142, 40], [141, 45], [144, 44], [140, 41], [139, 37], [133, 34]], [[-5, 50], [1, 51], [0, 53], [-3, 56], [-6, 58], [-5, 55], [-3, 54]],
    [[172, -41], [178, -38], [175, -41], [167, -46]], [[44, -25], [50, -15], [47, -13], [44, -17]], [[-24, 64], [-14, 65], [-17, 66]], [[120, 18], [124, 12], [126, 7], [122, 8]]
  ];
  const BOUND = [
    [[-177, -35], [-173, -15]], [[95, 2], [105, -8], [120, -10], [130, -6], [150, -6]], [[125, 5], [126, 15], [132, 30], [142, 36], [146, 44], [155, 50], [162, 56], [172, 53], [180, 51]],
    [[-180, 51], [-165, 54], [-150, 58]], [[-150, 58], [-135, 56], [-125, 48], [-124, 40], [-117, 33], [-108, 22], [-100, 17], [-92, 14], [-84, 9], [-80, 2], [-81, -6], [-76, -15], [-71, -25], [-75, -40], [-75, -52]],
    [[-17, 72], [-17, 66], [-30, 55], [-35, 45], [-42, 30], [-45, 15], [-30, 2], [-14, -10], [-13, -30], [-15, -45]],
    [[-10, 36], [10, 37], [20, 38], [30, 36], [45, 37], [60, 30], [70, 32], [80, 30], [90, 28], [97, 25], [95, 15], [93, 5]], [[42, 12], [38, 8], [36, 0], [35, -10], [34, -15]]
  ];
  function worldMap(o = {}) {
    const layer = o.layers || ['plates', 'volc', 'quake'];
    const dot = (p, kind, i) => { const [x, y] = P(p.lon, p.lat).split(',').map(Number), on = o.pick === kind + i;
      const g = kind === 'v' ? `<path d="M${x} ${y - 9}L${x + 8} ${y + 6}H${x - 8}Z" fill="#e8590c" stroke="#fff" stroke-width="${on ? 3 : 1.5}"/>` : `<circle cx="${x}" cy="${y}" r="${on ? 8 : 6}" fill="#7048e8" stroke="#fff" stroke-width="${on ? 3 : 1.5}"/>`;
      return o.tap ? `<g class="mpin" data-place="${kind}${i}" role="button" tabindex="0" aria-label="${p.name}, ${p.where}" aria-pressed="${on}"><circle cx="${x}" cy="${y}" r="14" fill="transparent"/>${g}</g>` : g; };
    return `<svg viewBox="0 0 720 280" class="wmap" role="${o.tap ? 'group' : 'img'}" aria-label="Simplified world map${layer.includes('plates') ? ' with plate boundaries' : ''}${layer.includes('volc') ? ', volcanoes' : ''}${layer.includes('quake') ? ' and earthquake zones' : ''}. Most lie along plate boundaries, especially around the Pacific Ocean.">
      <rect width="720" height="280" rx="14" fill="#a9d3e6"/>${LAND.map(p => `<polygon points="${poly(p)}" fill="#e7dcc0" stroke="#c9b991" stroke-width="1"/>`).join('')}
      ${layer.includes('plates') ? BOUND.map(b => `<polyline points="${poly(b)}" fill="none" stroke="#d6336c" stroke-width="2.5" stroke-dasharray="7 4" stroke-linejoin="round"/>`).join('') : ''}
      ${layer.includes('quake') ? S.quakes.map((q, i) => dot(q, 'q', i)).join('') : ''}${layer.includes('volc') ? S.volcanoes.map((v, i) => dot(v, 'v', i)).join('') : ''}
      ${t(330, 200, 12, 'Pacific Ocean', 'font-style="italic" fill="#2c6f91"').replace('x="330"', 'x="40"')}${t(560, 270, 10, 'Simplified map', 'fill="#2c6f91"')}</svg>`;
  }

  /* ---------- Drop, Cover and Hold On characters ---------- */
  const desk = `<rect x="40" y="70" width="140" height="10" rx="3" fill="#a0703f"/><rect x="48" y="80" width="8" height="70" fill="#8a5a33"/><rect x="164" y="80" width="8" height="70" fill="#8a5a33"/>`;
  const kid = {
    drop: `<g><circle cx="120" cy="104" r="14" fill="#9a6440"/><path d="M110 92Q120 82 132 94" fill="#2b1a12"/><path d="M106 116Q140 112 160 120L156 134Q130 130 108 132Z" fill="#3b82c4"/>
      <path d="M110 130L104 150M152 132L158 150" stroke="#9a6440" stroke-width="7" stroke-linecap="round"/><path d="M156 134L176 150M120 132L132 150" stroke="#2f4858" stroke-width="8" stroke-linecap="round"/></g>`,
    cover: `<g>${desk}<circle cx="108" cy="118" r="14" fill="#9a6440"/><path d="M98 106Q108 96 120 108" fill="#2b1a12"/><path d="M96 130Q130 124 150 132L146 146Q120 142 98 146Z" fill="#3b82c4"/>
      <path d="M100 110Q108 98 124 108" fill="none" stroke="#9a6440" stroke-width="7" stroke-linecap="round"/><path d="M146 146L166 150M120 146L130 150" stroke="#2f4858" stroke-width="8" stroke-linecap="round"/></g>`,
    hold: `<g>${desk}<circle cx="108" cy="118" r="14" fill="#9a6440"/><path d="M98 106Q108 96 120 108" fill="#2b1a12"/><path d="M96 130Q130 124 150 132L146 146Q120 142 98 146Z" fill="#3b82c4"/>
      <path d="M100 110Q108 98 124 108" fill="none" stroke="#9a6440" stroke-width="7" stroke-linecap="round"/><path d="M98 136L56 120" stroke="#9a6440" stroke-width="7" stroke-linecap="round"/><path d="M146 146L166 150M120 146L130 150" stroke="#2f4858" stroke-width="8" stroke-linecap="round"/></g>`,
    after: `<g><rect x="150" y="40" width="60" height="34" rx="4" fill="#2f9e44"/>${t(180, 56, 10, 'Assembly', 'text-anchor="middle" font-weight="700" fill="#fff"')}${t(180, 68, 10, 'point', 'text-anchor="middle" font-weight="700" fill="#fff"')}<rect x="178" y="74" width="4" height="70" fill="#555"/>
      ${[[40, '#3b82c4', '#9a6440'], [80, '#e8590c', '#7a4f33'], [120, '#7048e8', '#c98b62']].map(([x, c, s]) => `<g transform="translate(${x} 0)"><circle cy="96" r="10" fill="${s}"/><path d="M-9 108H9L11 134H-11Z" fill="${c}"/><path d="M-5 134V150M5 134V150" stroke="${s}" stroke-width="5" stroke-linecap="round"/></g>`).join('')}</g>`
  };
  const kidSvg = (id, w = 200) => `<svg viewBox="0 0 220 160" width="${w}" class="kid" role="img" aria-label="${{ drop: 'A child drops onto hands and knees.', cover: 'A child takes cover under a desk, one arm protecting head and neck.', hold: 'A child under a desk holds on to the desk leg.', after: 'Children walk calmly in a line to the assembly point.' }[id]}"><rect width="220" height="160" rx="14" fill="#fff4e0"/><rect y="150" width="220" height="10" fill="#e3d2b4"/>${kid[id]}</svg>`;

  window.ART = {
    volcano, plates, epiMap, tower, worldMap, kidSvg, layersArt, circlesFig,
    eruptArt: () => `<div class="figpair">${volcano(.1, .2, { erupt: true })}${volcano(.95, .9, { erupt: true })}</div><div class="cappair"><span>Runny magma, little gas: oozes</span><span>Thick magma, lots of gas: explodes</span></div>`,
    boundaryArt: () => `<div class="fig3">${plates('apart', .5)}${plates('together', .6)}${plates('slide', .5)}</div>`,
    quakeArt: () => `<svg viewBox="0 0 400 300" role="img" aria-label="Underground, an earthquake starts at the focus. The epicentre is directly above on the surface. Waves spread out to three stations.">
      <rect width="400" height="300" rx="16" fill="#cfe7f5"/><rect y="90" width="400" height="210" fill="#a0865f"/><rect y="90" width="400" height="10" fill="#7fb35b"/>
      ${[30, 60, 90, 120].map(r => `<circle cx="200" cy="220" r="${r}" fill="none" stroke="#fff" stroke-opacity="${1 - r / 160}" stroke-width="3" class="wave"/>`).join('')}
      <circle cx="200" cy="220" r="9" fill="#e03131"/>${t(214, 236, 13, 'focus', 'font-weight="700" fill="#fff"')}
      <path d="M200 211V100" stroke="#fff" stroke-width="2" stroke-dasharray="5 4"/><path d="M190 86l10 10l10 -10" fill="none" stroke="#e03131" stroke-width="4"/>${t(214, 80, 13, 'epicentre', `font-weight="700" fill="${INK}"`)}
      ${[[50, 'A'], [300, 'B'], [360, 'C']].map(([x, n]) => `<path d="M${x} 74L${x + 10} 92H${x - 10}Z" fill="#1971c2"/>${t(x - 4, 66, 12, n, `font-weight="800" fill="${INK}"`)}`).join('')}
      ${t(20, 30, 13, 'Stations measure the waves', `font-weight="700" fill="${INK}"`)}</svg>`,
    hero: () => `<svg viewBox="0 0 560 420" role="img" aria-label="A volcano cut open to show its magma chamber, sitting above two plates that push together, with the Earth's layers below.">
      <rect width="560" height="420" fill="#cfe7f5"/><circle cx="470" cy="70" r="30" fill="#ffe066"/>
      <rect y="250" width="560" height="170" fill="#e8742a"/><path d="M0 250H560" stroke="#c4521d" stroke-width="4"/>
      <path d="M0 220H230L340 300L360 360L340 362L310 310L220 240H0Z" fill="#4a4f57"/><rect y="200" width="230" height="20" fill="#3d8bd4"/>
      <path d="M230 220L560 220V250H330Z" fill="#a0865f"/><path d="M250 222L330 120Q350 110 370 120L470 222Z" fill="#6d5a4a"/>
      <ellipse cx="360" cy="290" rx="40" ry="22" fill="#f5b631"/><path d="M356 270V124" stroke="#f5b631" stroke-width="10"/>
      <g class="ash small">${[0, 1, 2].map(i => `<circle cx="${352 + i * 8}" cy="${96 - i * 26}" r="${18 + i * 7}" fill="#8e8a86" fill-opacity=".85"/>`).join('')}</g>
      ${t(20, 194, 14, 'ocean plate', 'font-weight="700" fill="#fff"')}${t(440, 244, 14, 'continent', 'font-weight="700" fill="#fff"')}${t(400, 300, 14, 'magma', 'font-weight="700" fill="#fff"')}
      ${t(20, 400, 14, 'mantle', 'font-weight="700" fill="#fff"')}</svg>`,
    icon: () => `<path d="M-40 30L-12 -18Q0 -26 12 -18L40 30Z" fill="#6d5a4a"/><path d="M-6 -20Q0 -46 6 -20" fill="#e8590c"/><circle cx="-4" cy="-40" r="10" fill="#8e8a86"/><circle cx="8" cy="-50" r="12" fill="#8e8a86"/><path d="M-4 -20L-14 6M4 -20L12 2" stroke="#f5b631" stroke-width="5" stroke-linecap="round"/>`,
    logo: () => `<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#d9480f"/><path d="M5 26L13 12Q16 10 19 12L27 26Z" fill="#fff"/><path d="M14.5 11Q16 4 17.5 11" fill="#ffe066"/></svg>`
  };
})();
