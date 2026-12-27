/* Probability Arcade: original artwork and charts drawn in code. */
(() => {
  const S = window.SITE;
  const F = 'font-family="Lexend,sans-serif"', INK = '#f4f1ff', MUT = '#b9b2d9', GRID = '#3a3366', ACT = '#ff5fa2', EXP = '#3fb6ff';
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  /* ---------- coins, dice, marbles ---------- */
  const coinG = (face, r = 40) => `<g><circle r="${r}" fill="${face === 'H' ? '#ffcf3f' : '#e6b22c'}" stroke="#b8860b" stroke-width="${r * .08}"/>
    <circle r="${r * .8}" fill="none" stroke="#b8860b" stroke-width="${r * .04}" stroke-dasharray="${r * .1} ${r * .08}"/>
    ${face === 'H' ? `<path d="M0 ${-r * .5}L${r * .14} ${-r * .17}L${r * .48} ${-r * .15}L${r * .21} ${r * .07}L${r * .3} ${r * .42}L0 ${r * .22}L${-r * .3} ${r * .42}L${-r * .21} ${r * .07}L${-r * .48} ${-r * .15}L${-r * .14} ${-r * .17}Z" fill="#fff3b0" stroke="#b8860b" stroke-width="${r * .04}"/>`
      : `<path d="M${r * .12} ${-r * .48}A${r * .5} ${r * .5} 0 1 0 ${r * .12} ${r * .48}A${r * .38} ${r * .38} 0 1 1 ${r * .12} ${-r * .48}Z" fill="#fff3b0" stroke="#b8860b" stroke-width="${r * .04}"/>`}
    <text y="${r * .95}" text-anchor="middle" font-size="${r * .34}" font-weight="800" fill="#7a5500" ${F} dy="-${r * .12}">${face === 'H' ? 'HEADS' : 'TAILS'}</text></g>`;
  const coin = (face, w = 90, cls = '') => `<svg viewBox="-46 -46 92 92" width="${w}" height="${w}" class="coin ${cls}" role="img" aria-label="${face === 'H' ? 'Heads' : 'Tails'}">${coinG(face, 42)}</svg>`;
  const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  const dieG = (n, s = 40, col = '#fff', pip = '#2a2150') => `<g><rect x="${-s}" y="${-s}" width="${2 * s}" height="${2 * s}" rx="${s * .28}" fill="${col}" stroke="#00000033" stroke-width="${s * .06}"/>
    ${PIPS[n].map(([x, y]) => `<circle cx="${x * s * .5}" cy="${y * s * .5}" r="${s * .16}" fill="${pip}"/>`).join('')}</g>`;
  const die = (n, w = 70, col, pip, cls = '') => `<svg viewBox="-44 -44 88 88" width="${w}" height="${w}" class="die ${cls}" role="img" aria-label="Dice showing ${n}">${dieG(n, 40, col, pip)}</svg>`;
  function marbleG(i, r = 14, x = 0, y = 0) {
    const c = S.colours[i], pat = c.pat;
    let p = '';
    if (pat === 'stripes') p = [-.5, 0, .5].map(k => { const yy = k * r, hw = Math.sqrt(r * r - yy * yy) * .92; return `<line x1="${x - hw}" x2="${x + hw}" y1="${y + yy}" y2="${y + yy}" stroke="#fff" stroke-opacity=".75" stroke-width="${r * .16}"/>`; }).join('');
    if (pat === 'dots') p = [[-.4, -.3], [.35, -.2], [0, .4]].map(([a, b]) => `<circle cx="${x + a * r}" cy="${y + b * r}" r="${r * .17}" fill="#fff" fill-opacity=".8"/>`).join('');
    if (pat === 'rings') p = `<circle cx="${x}" cy="${y}" r="${r * .55}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="${r * .15}"/>`;
    return `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${c.col}" stroke="#00000044" stroke-width="1.5"/>${p}<circle cx="${x - r * .35}" cy="${y - r * .4}" r="${r * .22}" fill="#fff" fill-opacity=".7"/></g>`;
  }
  const marble = (i, w = 34) => `<svg viewBox="-16 -16 32 32" width="${w}" height="${w}" class="marble" role="img" aria-label="${S.colours[i].name} marble">${marbleG(i, 14)}</svg>`;

  /* ---------- spinner: secs is a list of colour indexes; the pointer is at the top ---------- */
  function wheelG(secs, R = 110, o = {}) {
    const k = secs.length, a = 2 * Math.PI / k;
    const pt = t => [(R * Math.sin(t)).toFixed(2), (-R * Math.cos(t)).toFixed(2)];
    return secs.map((ci, i) => {
      const [x1, y1] = pt(i * a), [x2, y2] = pt((i + 1) * a), c = S.colours[ci], mid = (i + .5) * a;
      const path = k === 1 ? `<circle r="${R}" fill="${c.col}"/>` : `<path d="M0 0L${x1} ${y1}A${R} ${R} 0 ${a > Math.PI ? 1 : 0} 1 ${x2} ${y2}Z" fill="${c.col}" stroke="#1b1538" stroke-width="3"/>`;
      return `<g ${o.tap ? `class="sec" data-sec="${i}" role="button" tabindex="0" aria-label="Section ${i + 1}: ${c.name}. Tap to change colour."` : ''}>${path}${marbleG(ci, R * .11, R * .62 * Math.sin(mid), -R * .62 * Math.cos(mid))}</g>`;
    }).join('') + `<circle r="${R * .12}" fill="#1b1538"/><circle r="${R * .06}" fill="#fff"/>`;
  }
  const pointer = R => `<path d="M0 ${-R + 14}L-14 ${-R - 16}H14Z" fill="#fff" stroke="#1b1538" stroke-width="3" stroke-linejoin="round"/>`;

  /* ---------- Bit, the robot host ---------- */
  const bit = (mood = 'happy') => `<g class="bit">
    <line x1="0" y1="-62" x2="0" y2="-78" stroke="#9aa3c7" stroke-width="4"/><circle cy="-82" r="7" fill="${mood === 'wow' ? '#ffd23f' : '#ff5fa2'}" class="blink"/>
    <rect x="-46" y="-62" width="92" height="70" rx="20" fill="#cfd6f5" stroke="#7d86b5" stroke-width="3"/>
    <rect x="-36" y="-50" width="72" height="44" rx="12" fill="#1b1538"/>
    ${mood === 'wow' ? '<path d="M-20 -36l4 8l8 1l-6 5l2 8l-8 -4l-8 4l2 -8l-6 -5l8 -1Z" fill="#ffd23f"/><path d="M20 -36l4 8l8 1l-6 5l2 8l-8 -4l-8 4l2 -8l-6 -5l8 -1Z" fill="#ffd23f"/><ellipse cy="-14" rx="6" ry="5" fill="#3fb6ff"/>'
      : mood === 'think' ? '<rect x="-24" y="-36" width="12" height="5" rx="2.5" fill="#3fb6ff"/><circle cx="18" cy="-34" r="6" fill="#3fb6ff"/><path d="M-10 -16H10" stroke="#3fb6ff" stroke-width="4" stroke-linecap="round"/>'
      : '<circle cx="-16" cy="-32" r="7" fill="#3fb6ff"/><circle cx="16" cy="-32" r="7" fill="#3fb6ff"/><path d="M-14 -18Q0 -8 14 -18" fill="none" stroke="#3fb6ff" stroke-width="4" stroke-linecap="round"/>'}
    <rect x="-34" y="12" width="68" height="56" rx="14" fill="#b4bde8" stroke="#7d86b5" stroke-width="3"/><circle cy="36" r="10" fill="${mood === 'wow' ? '#ffd23f' : '#3ddc84'}"/>
    <path d="M-34 24Q-58 30 ${mood === 'think' ? '-40 -2' : '-62 4'}" fill="none" stroke="#9aa3c7" stroke-width="9" stroke-linecap="round"/><path d="M34 24Q58 30 ${mood === 'wow' ? '64 0' : '58 52'}" fill="none" stroke="#9aa3c7" stroke-width="9" stroke-linecap="round"/>
    <rect x="-28" y="68" width="18" height="16" rx="4" fill="#7d86b5"/><rect x="10" y="68" width="18" height="16" rx="4" fill="#7d86b5"/>
    ${mood === 'think' ? `<text x="54" y="-64" font-size="30" font-weight="800" fill="#ffd23f" ${F}>?</text>` : ''}</g>`;
  const bitSvg = (mood, w = 110) => `<svg viewBox="-70 -96 140 186" width="${w}" height="${w * 1.33}" class="bitsvg" role="img" aria-label="Bit the robot looks ${mood === 'wow' ? 'amazed' : mood === 'think' ? 'thoughtful' : 'happy'}">${bit(mood)}</svg>`;

  /* ---------- charts ---------- */
  // proportion of one outcome over time; pts = [[trials, proportion]]
  function lineChart(pts, o = {}) {
    const W = 560, H = 260, l = 46, r = 14, t = 16, b = 36, maxN = Math.max(10, o.max || (pts.length ? pts[pts.length - 1][0] : 10));
    const X = n => l + (W - l - r) * n / maxN, Y = p => t + (H - t - b) * (1 - p);
    const path = pts.map(([n, p], i) => `${i ? 'L' : 'M'}${X(n).toFixed(1)} ${Y(p).toFixed(1)}`).join('');
    const ticks = [0, .25, .5, .75, 1];
    const xt = [0, .25, .5, .75, 1].map(f => Math.round(maxN * f));
    return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="${o.label || 'Line chart'}">
      ${ticks.map(p => `<line x1="${l}" x2="${W - r}" y1="${Y(p)}" y2="${Y(p)}" stroke="${GRID}"/><text x="${l - 8}" y="${Y(p) + 4}" text-anchor="end" font-size="12" fill="${MUT}" ${F}>${p * 100}%</text>`).join('')}
      ${xt.map(n => `<text x="${X(n)}" y="${H - 14}" text-anchor="middle" font-size="12" fill="${MUT}" ${F}>${n}</text>`).join('')}
      <text x="${W - r}" y="${H - 1}" text-anchor="end" font-size="12" fill="${MUT}" ${F}>${o.xlab || 'flips'}</text>
      <line x1="${l}" x2="${W - r}" y1="${Y(o.exp ?? .5)}" y2="${Y(o.exp ?? .5)}" stroke="${EXP}" stroke-width="2.5" stroke-dasharray="7 6"/>
      <text x="${W - r - 4}" y="${Y(o.exp ?? .5) - 6}" text-anchor="end" font-size="12" font-weight="700" fill="${EXP}" ${F}>expected ${Math.round((o.exp ?? .5) * 100)}%</text>
      ${pts.length ? `<path d="${path}" fill="none" stroke="${ACT}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${X(pts[pts.length - 1][0])}" cy="${Y(pts[pts.length - 1][1])}" r="5" fill="${ACT}"/>` : ''}</svg>`;
  }
  // actual counts as bars, expected counts as outline markers
  function barChart(labels, actual, expected, o = {}) {
    const W = 560, H = 260, l = 40, r = 10, t = 16, b = 40, n = labels.length, max = Math.max(1, ...actual, ...expected) * 1.1;
    const bw = (W - l - r) / n, Y = v => t + (H - t - b) * (1 - v / max);
    const step = Math.max(1, Math.ceil(max / 4 / 5) * 5);
    const ticks = [...Array(Math.floor(max / step) + 1)].map((_, i) => i * step);
    return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="${o.label || 'Bar chart'}: ${labels.map((x, i) => `${x}: ${actual[i]} actual, ${+expected[i].toFixed(1)} expected`).join('; ')}">
      ${ticks.map(v => `<line x1="${l}" x2="${W - r}" y1="${Y(v)}" y2="${Y(v)}" stroke="${GRID}"/><text x="${l - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="${MUT}" ${F}>${v}</text>`).join('')}
      ${labels.map((lab, i) => { const x = l + i * bw, w = bw * .62, h = Y(0) - Y(actual[i]);
        return `<rect x="${x + (bw - w) / 2}" y="${Y(actual[i])}" width="${w}" height="${Math.max(0, h)}" rx="3" fill="${(o.cols && o.cols[i]) || ACT}"/>
          <line x1="${x + bw * .1}" x2="${x + bw * .9}" y1="${Y(expected[i])}" y2="${Y(expected[i])}" stroke="${EXP}" stroke-width="3"/>
          <text x="${x + bw / 2}" y="${H - 18}" text-anchor="middle" font-size="13" font-weight="700" fill="${INK}" ${F}>${lab}</text>`; }).join('')}
      <rect x="${l}" y="${H - 12}" width="12" height="10" fill="${ACT}"/><text x="${l + 16}" y="${H - 3}" font-size="11" fill="${MUT}" ${F}>actual</text>
      <line x1="${l + 70}" x2="${l + 86}" y1="${H - 7}" y2="${H - 7}" stroke="${EXP}" stroke-width="3"/><text x="${l + 90}" y="${H - 3}" font-size="11" fill="${MUT}" ${F}>expected</text></svg>`;
  }

  /* ---------- lesson pictures ---------- */
  const room = (w, h) => `<rect width="${w}" height="${h}" fill="#1b1538"/>`;
  window.ART = {
    rng, coin, coinG, die, dieG, marble, marbleG, wheelG, pointer, bit, bitSvg, lineChart, barChart,
    scaleArt: () => `<svg viewBox="0 0 460 230" role="img" aria-label="The probability scale from 0, impossible, through one half, even chance, to 1, certain.">
      ${room(460, 230)}<defs><linearGradient id="sg" x1="0" x2="1"><stop offset="0" stop-color="#3fb6ff"/><stop offset=".5" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff5fa2"/></linearGradient></defs>
      <rect x="40" y="110" width="380" height="16" rx="8" fill="url(#sg)"/>
      ${[[0, '0', 'Impossible'], [.25, '¼', 'Unlikely'], [.5, '½', 'Even chance'], [.75, '¾', 'Likely'], [1, '1', 'Certain']].map(([p, f, w]) => `<line x1="${40 + p * 380}" x2="${40 + p * 380}" y1="102" y2="134" stroke="#fff" stroke-width="3"/>
        <text x="${40 + p * 380}" y="158" text-anchor="middle" font-size="17" font-weight="800" fill="${INK}" ${F}>${f}</text><text x="${40 + p * 380}" y="178" text-anchor="middle" font-size="12" fill="${MUT}" ${F}>${w}</text>`).join('')}
      <g transform="translate(40 60)">${dieG(6, 16)}</g><text x="64" y="66" font-size="12" fill="${MUT}" ${F}>rolling a 7</text>
      <g transform="translate(230 60)">${coinG('H', 20)}</g><text x="256" y="66" font-size="12" fill="${MUT}" ${F}>heads</text>
      <text x="420" y="60" text-anchor="end" font-size="12" fill="${MUT}" ${F}>the sun rising</text><circle cx="420" cy="30" r="14" fill="#ffd23f"/>
      <text x="230" y="214" text-anchor="middle" font-size="13" fill="${INK}" ${F}>½ = 0.5 = 50%</text></svg>`,
    memoryArt: () => `<svg viewBox="0 0 460 230" role="img" aria-label="Five coins all showing heads, then a sixth coin with a question mark. Bit the robot says: still one half.">
      ${room(460, 230)}${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${44 + i * 62} 70)">${coinG('H', 26)}</g>`).join('')}
      <g transform="translate(354 70)"><circle r="26" fill="none" stroke="#ffd23f" stroke-width="3" stroke-dasharray="6 5"/><text y="11" text-anchor="middle" font-size="30" font-weight="800" fill="#ffd23f" ${F}>?</text></g>
      <g transform="translate(110 176) scale(.5)">${bit('happy')}</g>
      <g transform="translate(170 134)"><rect width="250" height="70" rx="16" fill="#2c2458" stroke="#4a3f86"/><text x="18" y="30" font-size="15" font-weight="700" fill="${INK}" ${F}>The coin has no memory.</text>
        <text x="18" y="54" font-size="15" fill="#ffd23f" font-weight="700" ${F}>Heads is still ½.</text></g></svg>`,
    convergeArt: () => {
      const R = rng(7), pts = [];
      let h = 0;
      for (let n = 1; n <= 500; n++) { if (R() < .5) h++; if (n < 50 || n % 5 === 0) pts.push([n, h / n]); }
      return lineChart(pts, { max: 500, label: 'The proportion of heads swings a lot at first, then settles close to 50% as the number of flips grows to 500.' });
    },
    diceGrid: () => {
      const s = 36, x0 = 70, y0 = 50;
      return `<svg viewBox="0 0 330 320" role="img" aria-label="A 6 by 6 table of the totals of two dice. The six cells that make 7 run along a diagonal and are highlighted.">
        ${room(330, 320)}<text x="${x0 + 3 * s}" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="${MUT}" ${F}>First dice</text>
        <text x="22" y="${y0 + 3 * s + 30}" text-anchor="middle" font-size="13" font-weight="700" fill="${MUT}" ${F} transform="rotate(-90 22 ${y0 + 3 * s + 30})">Second dice</text>
        ${[1, 2, 3, 4, 5, 6].map(i => `<text x="${x0 + (i - .5) * s}" y="${y0 + 4}" text-anchor="middle" font-size="14" font-weight="800" fill="${INK}" ${F}>${i}</text><text x="${x0 - 14}" y="${y0 + 10 + (i - .5) * s + 6}" text-anchor="middle" font-size="14" font-weight="800" fill="${INK}" ${F}>${i}</text>`).join('')}
        ${[...Array(36)].map((_, k) => { const a = k % 6 + 1, b = Math.floor(k / 6) + 1, t = a + b, x = x0 + (a - 1) * s, y = y0 + 12 + (b - 1) * s;
          return `<rect x="${x + 2}" y="${y + 2}" width="${s - 4}" height="${s - 4}" rx="6" fill="${t === 7 ? '#ff5fa2' : '#2c2458'}"/><text x="${x + s / 2}" y="${y + s / 2 + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${t === 7 ? '#1b1538' : INK}" ${F}>${t}</text>`; }).join('')}
        <text x="${x0 + 3 * s}" y="${y0 + 12 + 6 * s + 26}" text-anchor="middle" font-size="14" font-weight="700" fill="#ff5fa2" ${F}>6 of the 36 make 7</text></svg>`;
    },
    quizBag: () => `<svg viewBox="0 0 260 170" style="max-width:280px" role="img" aria-label="An open bag holding 3 red marbles and 1 blue marble.">
      <path d="M50 60Q40 160 130 160Q220 160 210 60Z" fill="#b48ad8" stroke="#7a4fa3" stroke-width="4"/><path d="M44 60H216" stroke="#7a4fa3" stroke-width="8" stroke-linecap="round"/>
      ${[[95, 110, '#ff4d4d'], [130, 125, '#ff4d4d'], [165, 108, '#ff4d4d'], [130, 92, '#3fb6ff']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="16" fill="${c}" stroke="#00000044" stroke-width="2"/><circle cx="${x - 5}" cy="${y - 6}" r="4" fill="#fff" fill-opacity=".7"/>`).join('')}</svg>`,
    hero: () => `<svg viewBox="0 0 560 420" role="img" aria-label="A bright arcade room with a coin-flip machine, a dice tower, a spinner and a marble bag, hosted by Bit the robot.">
      <rect width="560" height="420" fill="#1b1538"/>
      ${[...Array(8)].map((_, i) => [...Array(3)].map((_, j) => `<rect x="${i * 70}" y="${330 + j * 30}" width="35" height="30" fill="${(i + j) % 2 ? '#2c2458' : '#231c4a'}"/><rect x="${i * 70 + 35}" y="${330 + j * 30}" width="35" height="30" fill="${(i + j) % 2 ? '#231c4a' : '#2c2458'}"/>`).join('')).join('')}
      <text x="280" y="54" text-anchor="middle" font-size="38" font-weight="800" fill="none" stroke="#ff5fa2" stroke-width="2.5" ${F} letter-spacing="6" class="neon">CHANCE LAB</text>
      <g transform="translate(40 120)"><rect width="120" height="210" rx="14" fill="#3a2f7a" stroke="#ff5fa2" stroke-width="3"/><rect x="14" y="20" width="92" height="80" rx="10" fill="#120e2a"/>
        <g transform="translate(60 60)" class="spinflip">${coinG('H', 28)}</g><rect x="14" y="116" width="92" height="22" rx="6" fill="#ff5fa2"/><text x="60" y="132" text-anchor="middle" font-size="12" font-weight="800" fill="#1b1538" ${F}>FLIP</text></g>
      <g transform="translate(180 150)"><rect width="100" height="180" rx="12" fill="#3a2f7a" stroke="#3fb6ff" stroke-width="3"/><path d="M14 30L86 54M86 80L14 104M14 130L86 154" stroke="#3fb6ff" stroke-width="4"/>
        <g transform="translate(34 166) rotate(-12)">${dieG(5, 14)}</g><g transform="translate(66 166) rotate(10)">${dieG(2, 14)}</g></g>
      <g transform="translate(400 190)">${wheelG([0, 1, 2, 3, 0, 1], 70)}${pointer(70)}</g><rect x="392" y="262" width="16" height="70" fill="#3a2f7a"/>
      <g transform="translate(470 300)"><path d="M-36 -16Q-44 34 0 34Q44 34 36 -16Z" fill="#b48ad8" stroke="#7a4fa3" stroke-width="3"/><path d="M-40 -16H40" stroke="#7a4fa3" stroke-width="6" stroke-linecap="round"/>${[0, 1, 2, 3].map(i => marbleG(i, 9, -20 + i * 13, 4 + (i % 2) * 8)).join('')}</g>
      <g transform="translate(320 300) scale(.62)">${bit('happy')}</g></svg>`,
    icon: () => `<g transform="translate(-14 6) rotate(-10)">${dieG(5, 24)}</g><g transform="translate(20 -14)">${coinG('H', 20)}</g>`,
    logo: () => `<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#ff5fa2"/><rect x="7" y="7" width="18" height="18" rx="5" fill="#fff"/><circle cx="12" cy="12" r="2" fill="#1b1538"/><circle cx="16" cy="16" r="2" fill="#1b1538"/><circle cx="20" cy="20" r="2" fill="#1b1538"/></svg>`
  };
})();
