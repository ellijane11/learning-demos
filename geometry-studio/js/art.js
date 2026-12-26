/* Geometry Studio: grids, shapes, tools and scenes, all drawn by code. */
(() => {
  const F = 'font-family="Lexend,sans-serif"', INK = '#1d2433', COL = ['#e8590c', '#3b5bdb', '#2f9e44'];
  const deg = r => r * 180 / Math.PI, rad = d => d * Math.PI / 180;
  const dir = (P, Q) => deg(Math.atan2(Q[1] - P[1], Q[0] - P[0]));
  const angAt = (P, Q, R) => { let d = Math.abs(dir(P, Q) - dir(P, R)) % 360; return d > 180 ? 360 - d : d; };
  // start direction so that turning clockwise (on screen) by the angle sweeps the inside of the corner
  const startAt = (P, Q, R) => { const a = dir(P, Q), b = dir(P, R), t = angAt(P, Q, R); return Math.abs(((a + t - b) % 360 + 540) % 360 - 180) < .5 ? a : b; };
  const wedge = (r, t) => `M0 0L${r} 0A${r} ${r} 0 0 1 ${(r * Math.cos(rad(t))).toFixed(2)} ${(r * Math.sin(rad(t))).toFixed(2)}Z`;
  const grid = (w, h, s, c = '#dfe5f2', o = '') => `<g stroke="${c}" stroke-width="1" ${o}>${[...Array(Math.floor(w / s) + 1)].map((_, i) => `<line x1="${i * s}" x2="${i * s}" y1="0" y2="${h}"/>`).join('')}${[...Array(Math.floor(h / s) + 1)].map((_, i) => `<line y1="${i * s}" y2="${i * s}" x1="0" x2="${w}"/>`).join('')}</g>`;
  const txt = (x, y, s, t, o = '') => `<text x="${x}" y="${y}" font-size="${s}" ${F} ${o}>${t}</text>`;
  // angle wedge in place at corner P of triangle PQR
  const corner = (P, Q, R, r, col, o = '') => { const t = angAt(P, Q, R); return `<path d="${wedge(r, t)}" transform="translate(${P[0]} ${P[1]}) rotate(${startAt(P, Q, R).toFixed(2)})" fill="${col}" ${o}/>`; };

  /* ---------- Pythagoras: squares on each side of a right-angled triangle ---------- */
  function pyth(a, b, o = {}) {
    const c = Math.hypot(a, b), n = [b, -a];
    const pts = [[0, 0], [a, 0], [a, a], [0, a], [-b, 0], [-b, -b], [0, -b], [a + n[0], n[1]], [n[0], -b + n[1]]];
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), sw = Math.max(...xs) - x0, sh = Math.max(...ys) - y0;
    const W = o.w || 420, H = o.h || 420, u = Math.min((W - 40) / sw, (H - 40) / sh), ox = 20 - x0 * u + (W - 40 - sw * u) / 2, oy = 20 - y0 * u + (H - 40 - sh * u) / 2;
    const T = ([x, y]) => `${(ox + x * u).toFixed(1)},${(oy + y * u).toFixed(1)}`, P = p => p.map(T).join(' ');
    const lines = (p0, ex, ey, k) => [...Array(Math.max(0, Math.ceil(k) - 1))].map((_, i) => `<line x1="${T([p0[0] + ex[0] * (i + 1), p0[1] + ex[1] * (i + 1)]).replace(',', '" y1="')}" x2="${T([p0[0] + ex[0] * (i + 1) + ey[0] * k, p0[1] + ex[1] * (i + 1) + ey[1] * k]).replace(',', '" y2="')}"/>`).join('');
    const tiles = (p0, e1, e2, k) => lines(p0, e1, e2, k) + lines(p0, e2, e1, k);
    const ux = [1, 0], uy = [0, 1], hv = [-a / c, -b / c], hn = [n[0] / c, n[1] / c];
    const mid = p => p.reduce((s, q) => [s[0] + q[0] / p.length, s[1] + q[1] / p.length], [0, 0]);
    const sqA = [[0, 0], [a, 0], [a, a], [0, a]], sqB = [[0, 0], [-b, 0], [-b, -b], [0, -b]], sqC = [[a, 0], [0, -b], [n[0], -b + n[1]], [a + n[0], n[1]]];
    const lab = (p, t, col) => { const [x, y] = T(mid(p)).split(',').map(Number); return `<text x="${x}" y="${y + 6}" text-anchor="middle" font-size="${Math.max(13, Math.min(22, u * .9))}" font-weight="800" fill="${col}" ${F}>${t}</text>`; };
    const cw = Number.isInteger(+c.toFixed(6));
    return `<svg viewBox="0 0 ${W} ${H}" class="pyth" role="img" aria-label="A right-angled triangle with sides ${a} and ${b}. Squares of area ${a * a} and ${b * b} sit on the short sides, and a square of area ${+(c * c).toFixed(2)} on the longest side.">
      <polygon points="${P(sqA)}" fill="#ffe8d6" stroke="${COL[0]}" stroke-width="2.5"/><g stroke="${COL[0]}" stroke-opacity=".35">${tiles([0, 0], ux, uy, a)}</g>
      <polygon points="${P(sqB)}" fill="#e1e7ff" stroke="${COL[1]}" stroke-width="2.5"/><g stroke="${COL[1]}" stroke-opacity=".35">${tiles([0, 0], [-1, 0], [0, -1], b)}</g>
      <polygon points="${P(sqC)}" fill="#dff3e4" stroke="${COL[2]}" stroke-width="2.5"/>${cw ? `<g stroke="${COL[2]}" stroke-opacity=".35">${tiles([a, 0], hv, hn, c)}</g>` : ''}
      <polygon points="${P([[0, 0], [a, 0], [0, -b]])}" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <polyline points="${P([[.0, -Math.min(.6, b / 3)], [Math.min(.6, a / 3), -Math.min(.6, b / 3)], [Math.min(.6, a / 3), 0]])}" fill="none" stroke="${INK}" stroke-width="2"/>
      ${lab(sqA, a * a, COL[0])}${lab(sqB, b * b, COL[1])}${lab(sqC, +(c * c).toFixed(2), COL[2])}</svg>`;
  }

  /* ---------- garden: one flower per square metre ---------- */
  function garden(w, l) {
    const s = Math.min(26, 300 / Math.max(w, l)), W = 340, H = 340, x0 = (W - l * s) / 2, y0 = (H - w * s) / 2 + 6;
    const flowers = [...Array(w * l)].map((_, i) => { const x = x0 + (i % l + .5) * s, y = y0 + (Math.floor(i / l) + .5) * s, c = ['#e8590c', '#f5c542', '#d6336c', '#7048e8'][i % 4];
      return `<g transform="translate(${x} ${y}) scale(${s / 26})"><circle r="4" cx="-4" fill="${c}"/><circle r="4" cx="4" fill="${c}"/><circle r="4" cy="-4" fill="${c}"/><circle r="4" cy="4" fill="${c}"/><circle r="3" fill="#fff3bf"/></g>`; }).join('');
    const posts = [];
    for (let i = 0; i <= l; i++) posts.push([x0 + i * s, y0], [x0 + i * s, y0 + w * s]);
    for (let j = 1; j < w; j++) posts.push([x0, y0 + j * s], [x0 + l * s, y0 + j * s]);
    return `<svg viewBox="0 0 ${W} ${H}" class="garden" role="img" aria-label="A garden ${l} m long and ${w} m wide, with ${w * l} flowers, one for each square metre.">
      <rect width="${W}" height="${H}" rx="18" fill="#cfe8b8"/><path d="M0 ${H - 40}Q${W / 2} ${H - 70} ${W} ${H - 34}V${H}H0Z" fill="#b6db9c"/>
      <rect x="${x0}" y="${y0}" width="${l * s}" height="${w * s}" fill="#8a5a33"/>${flowers}
      <rect x="${x0}" y="${y0}" width="${l * s}" height="${w * s}" fill="none" stroke="#7a4f2c" stroke-width="4"/>
      ${posts.map(([x, y]) => `<rect x="${x - 3}" y="${y - 3}" width="6" height="6" rx="1" fill="#5c3b1e"/>`).join('')}
      ${txt(W / 2, y0 - 10, 13, `${l} m`, `text-anchor="middle" font-weight="700" fill="${INK}"`)}${txt(x0 - 8, y0 + w * s / 2 + 4, 13, `${w} m`, `text-anchor="end" font-weight="700" fill="${INK}"`)}</svg>`;
  }

  /* ---------- tools for the hero ---------- */
  const protractor = `<g><path d="M-90 0A90 90 0 0 1 90 0Z" fill="#cfe3ff" fill-opacity=".75" stroke="#3b5bdb" stroke-width="2"/><path d="M-60 0A60 60 0 0 1 60 0" fill="none" stroke="#3b5bdb" stroke-width="1.2"/>
    ${[...Array(19)].map((_, i) => { const a = rad(180 - i * 10), l = i % 9 === 0 ? 18 : 10; return `<line x1="${(90 * Math.cos(a)).toFixed(1)}" y1="${(-90 * Math.sin(a)).toFixed(1)}" x2="${((90 - l) * Math.cos(a)).toFixed(1)}" y2="${(-(90 - l) * Math.sin(a)).toFixed(1)}" stroke="#3b5bdb" stroke-width="1.5"/>`; }).join('')}<circle r="3" fill="#3b5bdb"/></g>`;
  const ruler = `<g><rect width="260" height="34" rx="4" fill="#ffd43b" stroke="#c99a00" stroke-width="2"/>${[...Array(26)].map((_, i) => `<line x1="${8 + i * 10}" x2="${8 + i * 10}" y1="0" y2="${i % 5 ? 8 : 15}" stroke="#7a5c00" stroke-width="1.5"/>`).join('')}</g>`;

  const T3 = [[60, 220], [260, 220], [120, 70]];
  const ART = {
    pyth, garden, grid, corner, wedge, angAt, startAt, dir, COL,
    tearArt: () => {
      const [A, B, C] = T3, angs = [angAt(A, B, C), angAt(B, C, A), angAt(C, A, B)];
      let s = 180;
      const line = [0, 1, 2].map(i => { const g = `<path d="${wedge(54, angs[i])}" transform="translate(440 214) rotate(${s.toFixed(2)})" fill="${COL[i]}" fill-opacity=".85" stroke="#fff" stroke-width="2"/>`; s += angs[i]; return g; }).join('');
      return `<svg viewBox="0 0 540 260" role="img" aria-label="A triangle with its three corners coloured. Torn off and placed together, the three corners make a straight line: 180 degrees.">
        <rect width="540" height="260" rx="16" fill="#f7f8fc"/>${grid(540, 260, 20, '#e6eaf4')}
        <polygon points="${T3.map(p => p.join(',')).join(' ')}" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        ${corner(A, B, C, 34, COL[0])}${corner(B, C, A, 34, COL[1])}${corner(C, A, B, 34, COL[2])}
        <path d="M290 140h50" stroke="${INK}" stroke-width="3" stroke-dasharray="6 5" marker-end="url(#tarr)"/><defs><marker id="tarr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${INK}"/></marker></defs>
        <line x1="370" x2="510" y1="214" y2="214" stroke="${INK}" stroke-width="3"/>${line}
        ${txt(440, 246, 16, 'A straight line: 180°', `text-anchor="middle" font-weight="700" fill="${INK}"`)}</svg>`;
    },
    areaArt: () => `<svg viewBox="0 0 400 260" role="img" aria-label="A 6 by 4 rectangle split by a diagonal into two equal triangles. The rectangle is 24 squares, so each triangle is 12.">
      <rect width="400" height="260" rx="16" fill="#f7f8fc"/><g transform="translate(80 40)">${grid(240, 160, 40, '#c5cfe6')}
      <polygon points="0,160 240,160 240,0" fill="${COL[0]}" fill-opacity=".35"/><rect width="240" height="160" fill="none" stroke="${INK}" stroke-width="3"/><line x1="0" y1="160" x2="240" y2="0" stroke="${INK}" stroke-width="3"/></g>
      ${txt(200, 230, 15, 'base 6', `text-anchor="middle" font-weight="700" fill="${INK}"`)}${txt(330, 124, 15, 'height 4', `font-weight="700" fill="${INK}"`)}
      ${txt(200, 26, 14, 'Rectangle 6 × 4 = 24.  Triangle = ½ × 24 = 12', `text-anchor="middle" font-weight="600" fill="${INK}"`)}</svg>`,
    perimArt: () => `<svg viewBox="0 0 400 240" role="img" aria-label="A 1 by 5 rectangle and a 3 by 3 square. Both have perimeter 12. Their areas are 5 and 9.">
      <rect width="400" height="240" rx="16" fill="#f7f8fc"/>
      <g transform="translate(30 90)">${grid(150, 30, 30, '#c5cfe6')}<rect width="150" height="30" fill="${COL[1]}" fill-opacity=".25" stroke="${COL[1]}" stroke-width="3"/></g>
      <g transform="translate(240 50)">${grid(90, 90, 30, '#c5cfe6')}<rect width="90" height="90" fill="${COL[2]}" fill-opacity=".25" stroke="${COL[2]}" stroke-width="3"/></g>
      ${txt(105, 150, 14, 'Perimeter 12', `text-anchor="middle" font-weight="700" fill="${INK}"`)}${txt(105, 170, 14, 'Area 5', `text-anchor="middle" font-weight="700" fill="${COL[1]}"`)}
      ${txt(285, 170, 14, 'Perimeter 12', `text-anchor="middle" font-weight="700" fill="${INK}"`)}${txt(285, 190, 14, 'Area 9', `text-anchor="middle" font-weight="700" fill="${COL[2]}"`)}</svg>`,
    pythArt: () => pyth(3, 4, { w: 400, h: 340 }),
    quizTri: () => `<svg viewBox="0 0 360 190" style="max-width:360px" role="img" aria-label="A triangle with base 10 centimetres and height 6 centimetres, the height drawn as a dashed line.">
      <polygon points="30,160 330,160 220,40" fill="#e1e7ff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><line x1="220" y1="40" x2="220" y2="160" stroke="${INK}" stroke-width="2" stroke-dasharray="6 5"/>
      <polyline points="220,148 232,148 232,160" fill="none" stroke="${INK}" stroke-width="2"/>${txt(180, 182, 15, '10 cm', `text-anchor="middle" font-weight="700" fill="${INK}"`)}${txt(228, 106, 15, '6 cm', `font-weight="700" fill="${INK}"`)}</svg>`,
    roofArt: () => `<svg viewBox="0 0 400 260" role="img" aria-label="A house front. The roof is 8 metres wide and 3 metres tall. The sloping beam is unknown.">
      <rect width="400" height="260" rx="16" fill="#e7f1ff"/><rect y="226" width="400" height="34" fill="#b6db9c"/>
      <rect x="80" y="130" width="240" height="96" fill="#f3d9b1" stroke="#a0703f" stroke-width="3"/><rect x="180" y="164" width="40" height="62" fill="#8a5a33"/><rect x="110" y="152" width="40" height="34" fill="#a5d8ff" stroke="#a0703f" stroke-width="3"/><rect x="250" y="152" width="40" height="34" fill="#a5d8ff" stroke="#a0703f" stroke-width="3"/>
      <polygon points="80,130 320,130 200,40" fill="#e8590c" fill-opacity=".85" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <line x1="200" y1="40" x2="200" y2="130" stroke="${INK}" stroke-width="2" stroke-dasharray="6 5"/><polyline points="200,118 212,118 212,130" fill="none" stroke="${INK}" stroke-width="2"/>
      ${txt(200, 150, 14, '8 m wide', `text-anchor="middle" font-weight="700" fill="${INK}"`)}${txt(206, 94, 14, '3 m', `font-weight="700" fill="#fff"`)}${txt(118, 76, 20, '?', `font-weight="800" fill="${INK}"`)}</svg>`,
    bridgeArt: () => `<svg viewBox="0 0 400 260" role="img" aria-label="A truss bridge over a river. One triangle is highlighted with angles 40 degrees, 75 degrees and an unknown angle.">
      <rect width="400" height="260" rx="16" fill="#e7f1ff"/><path d="M0 190Q200 210 400 190V260H0Z" fill="#74c0fc"/><rect x="0" y="150" width="60" height="110" fill="#a9b4c2"/><rect x="340" y="150" width="60" height="110" fill="#a9b4c2"/>
      <g stroke="#495057" stroke-width="6" stroke-linecap="round" fill="none"><line x1="40" y1="150" x2="360" y2="150"/><line x1="80" y1="80" x2="320" y2="80"/>
      ${[0, 1, 2, 3, 4].map(i => `<line x1="${40 + i * 80}" y1="150" x2="${80 + i * 60 > 320 ? 320 : 80 + i * 60}" y2="80"/>`).join('')}${[0, 1, 2, 3, 4].map(i => `<line x1="${80 + i * 60}" y1="80" x2="${120 + i * 60 > 360 ? 360 : 120 + i * 60}" y2="150"/>`).join('')}</g>
      <polygon points="120,150 200,150 140,80" fill="#ffd43b" fill-opacity=".85" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      ${txt(124, 144, 13, '40°', `font-weight="800" fill="${INK}"`)}${txt(172, 144, 13, '75°', `font-weight="800" fill="${INK}"`)}${txt(134, 104, 15, '?', `font-weight="800" fill="${INK}"`)}</svg>`,
    kiteArt: () => `<svg viewBox="0 0 400 260" role="img" aria-label="A child flies a kite. The string is 13 metres. The kite is 12 metres above the child's hand. The distance along the ground is unknown.">
      <rect width="400" height="260" rx="16" fill="#dbeeff"/><rect y="226" width="400" height="34" fill="#b6db9c"/><circle cx="350" cy="40" r="20" fill="#ffe066"/>
      <line x1="80" y1="190" x2="300" y2="40" stroke="${INK}" stroke-width="2"/><line x1="300" y1="40" x2="300" y2="190" stroke="${INK}" stroke-width="2" stroke-dasharray="6 5"/><line x1="80" y1="190" x2="300" y2="190" stroke="${INK}" stroke-width="2" stroke-dasharray="6 5"/>
      <polyline points="288,190 288,178 300,178" fill="none" stroke="${INK}" stroke-width="2"/>
      <g transform="translate(300 40)"><path d="M0 -24L18 0L0 30L-18 0Z" fill="#e8590c" stroke="${INK}" stroke-width="2"/><path d="M0 -24V30M-18 0H18" stroke="#fff" stroke-width="2"/><path d="M0 30q8 12 0 22q-8 10 0 20" fill="none" stroke="#7048e8" stroke-width="2"/></g>
      <g transform="translate(70 190)"><circle cy="-30" r="9" fill="#c98b62"/><path d="M-8 -20H8L10 10H-10Z" fill="#3b5bdb"/><path d="M-6 10V34M6 10V34" stroke="#495057" stroke-width="5" stroke-linecap="round"/><path d="M8 -14L12 0" stroke="#c98b62" stroke-width="4" stroke-linecap="round"/></g>
      ${txt(170, 100, 15, '13 m', `font-weight="800" fill="${INK}"`)}${txt(308, 120, 15, '12 m', `font-weight="800" fill="${INK}"`)}${txt(186, 210, 18, '?', `font-weight="800" fill="${INK}"`)}</svg>`,
    hero: () => `<svg viewBox="0 0 560 420" role="img" aria-label="Grid paper with a triangle and its coloured angles, a protractor measuring one corner, a ruler and a pencil.">
      <rect width="560" height="420" fill="#f7f8fc"/>${grid(560, 420, 28, '#e1e6f2')}
      <polygon points="90,320 430,320 230,90" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      ${corner([90, 320], [430, 320], [230, 90], 46, COL[0], 'fill-opacity=".85"')}${corner([430, 320], [230, 90], [90, 320], 46, COL[1], 'fill-opacity=".85"')}${corner([230, 90], [90, 320], [430, 320], 46, COL[2], 'fill-opacity=".85"')}
      <g transform="translate(430 320)">${protractor}</g>
      <g transform="translate(70 352) rotate(-4)">${ruler}</g>
      <g transform="translate(470 150) rotate(35)"><rect x="-8" y="-80" width="16" height="130" fill="#7048e8"/><path d="M-8 50L0 72L8 50Z" fill="#f1d7b0"/><path d="M-3 64L0 72L3 64Z" fill="${INK}"/><rect x="-8" y="-90" width="16" height="12" fill="#f08aa0"/></g>
      ${txt(60, 60, 22, 'A + B + C = 180°', `font-weight="800" fill="${INK}"`)}</svg>`,
    icon: () => `<polygon points="-34,26 34,26 -34,-30" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><rect x="-34" y="12" width="14" height="14" fill="none" stroke="${INK}" stroke-width="3"/><path d="${wedge(22, 39.5)}" transform="translate(34 26) rotate(180)" fill="${COL[0]}"/>`,
    logo: () => `<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#3b5bdb"/><polygon points="7,24 25,24 13,8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/><path d="M7 24L12.5 24A5.5 5.5 0 0 0 10.3 19.6Z" fill="#ffa94d"/></svg>`
  };
  window.ART = ART;
})();
