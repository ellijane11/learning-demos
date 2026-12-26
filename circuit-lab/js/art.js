/* Circuit Lab: original artwork drawn in code, plus the circuit solver the pictures and the workbench share.
   A circuit is a list of parts, each on one grid edge: {t:'cell'|'bulb'|'switch'|'res'|'buzz'|'wire'|'obj', k:'h,c,r' or 'v,c,r'}.
   'h,c,r' joins node (c,r) to (c+1,r); 'v,c,r' joins (c,r) to (c,r+1). */
(() => {
  const S = window.SITE;
  const U = 80, P = 40, INK = '#1c2533';
  const VC = 1.5, RC = .2, RW = .01, RB = 3, RR = 10, RZ = 6;
  const P1 = Math.pow(VC / (RB + RC), 2) * RB; // power in one bulb on one cell: brightness level 4
  const NAME = { wire: 'Wire', cell: 'Cell', bulb: 'Bulb', switch: 'Switch', res: 'Resistor', buzz: 'Buzzer', obj: 'Test object' };

  const ends = k => { const [o, c, r] = k.split(','); return [[+c, +r], o === 'h' ? [+c + 1, +r] : [+c, +r + 1]]; };
  const xy = ([c, r]) => [P + c * U, P + r * U];

  /* ---------- solver: nodal analysis, each cell is 1.5 V with a little internal resistance ---------- */
  function solve(cs) {
    const ids = new Map(), key = p => p[0] + ',' + p[1], els = [];
    cs.forEach((c, i) => {
      let [a, b] = ends(c.k);
      if (c.flip) [a, b] = [b, a];
      let g = 0, J = 0;
      if (c.t === 'cell') { g = 1 / RC; J = VC / RC; }
      else if (c.t === 'wire') g = 1 / RW;
      else if (c.t === 'switch') g = c.on ? 1 / RW : 0;
      else if (c.t === 'bulb') g = c.broken ? 0 : 1 / RB;
      else if (c.t === 'res') g = 1 / RR;
      else if (c.t === 'buzz') g = 1 / RZ;
      else if (c.t === 'obj') { const o = S.objects[c.o]; g = o && o[1] ? (/graphite/i.test(o[0]) ? 1 / 1.5 : 1 / RW) : 0; }
      if (!g) return;
      [key(a), key(b)].forEach(n => { if (!ids.has(n)) ids.set(n, ids.size); });
      els.push({ i, t: c.t, a: ids.get(key(a)), b: ids.get(key(b)), pa: a, pb: b, g, J });
    });
    const n = ids.size, par = [...Array(n).keys()], root = x => par[x] === x ? x : (par[x] = root(par[x]));
    els.forEach(e => { par[root(e.a)] = root(e.b); });
    const seen = new Set(), idx = [];
    let k = 0;
    for (let x = 0; x < n; x++) { const r = root(x); if (seen.has(r)) idx[x] = k++; else { seen.add(r); idx[x] = -1; } }
    const G = Array.from({ length: k }, () => new Float64Array(k + 1));
    const add = (r, c, v) => { if (idx[r] >= 0 && idx[c] >= 0) G[idx[r]][idx[c]] += v; };
    const inj = (r, v) => { if (idx[r] >= 0) G[idx[r]][k] += v; };
    els.forEach(e => { add(e.a, e.a, e.g); add(e.b, e.b, e.g); add(e.a, e.b, -e.g); add(e.b, e.a, -e.g); if (e.J) { inj(e.b, e.J); inj(e.a, -e.J); } });
    for (let c = 0; c < k; c++) {
      let p = c;
      for (let r = c + 1; r < k; r++) if (Math.abs(G[r][c]) > Math.abs(G[p][c])) p = r;
      [G[c], G[p]] = [G[p], G[c]];
      const d = G[c][c];
      if (Math.abs(d) < 1e-12) continue;
      for (let r = 0; r < k; r++) if (r !== c && G[r][c]) { const f = G[r][c] / d; for (let j = c; j <= k; j++) G[r][j] -= f * G[c][j]; }
    }
    const V = x => idx[x] < 0 || Math.abs(G[idx[x]][idx[x]]) < 1e-12 ? 0 : G[idx[x]][k] / G[idx[x]][idx[x]];
    const res = { I: cs.map(() => 0), lv: cs.map(() => 0), flow: cs.map(() => null), short: false, buzz: [], cellI: 0, cells: 0 };
    els.forEach(e => {
      const I = e.J + e.g * (V(e.a) - V(e.b)), m = Math.abs(I);
      res.I[e.i] = I;
      if (m > .01) res.flow[e.i] = { from: I > 0 ? e.pa : e.pb, to: I > 0 ? e.pb : e.pa, s: Math.min(5, Math.max(.3, .35 / m)) };
      if (e.t === 'bulb') { const r = I * I / e.g / P1; res.lv[e.i] = r < .05 ? 0 : r < .2 ? 1 : r < .5 ? 2 : r < .8 ? 3 : r < 1.4 ? 4 : 5; }
      if (e.t === 'buzz' && m > .05) res.buzz.push(e.i);
      if (e.t === 'cell') { if (m > 3) res.short = true; if (m > .01) res.cells++; res.cellI = Math.max(res.cellI, m); }
    });
    return res;
  }
  window.CIRCUIT = { solve, ends, NAME, U, P };

  /* ---------- test objects, drawn in a 100 × 60 box centred on 0,0 ---------- */
  const OBJ = [
    // paper clip
    () => `<path d="M-34 -9H22A9 9 0 0 1 22 9H-26A6 6 0 0 1 -26 -3H16A3 3 0 0 1 16 3H-18" fill="none" stroke="#8d99a6" stroke-width="4" stroke-linecap="round"/>`,
    // plastic ruler
    () => `<rect x="-44" y="-11" width="88" height="22" rx="3" fill="#6fc0ea" fill-opacity=".85" stroke="#3f95c4" stroke-width="2"/>${[...Array(9)].map((_, i) => `<line x1="${-38 + i * 9.5}" x2="${-38 + i * 9.5}" y1="-11" y2="${i % 2 ? -4 : 0}" stroke="#2c6d91" stroke-width="1.5"/>`).join('')}`,
    // coin
    () => `<circle r="20" fill="#d9a441" stroke="#a8761e" stroke-width="3"/><circle r="14" fill="none" stroke="#b9852b" stroke-width="2"/><text y="6" text-anchor="middle" font-size="17" font-weight="700" fill="#8b5f17" font-family="Lexend,sans-serif">5</text>`,
    // pencil, showing the graphite
    () => `<path d="M-40 -8H20L38 0L20 8H-40Z" fill="#f4c430" stroke="#b88a12" stroke-width="2"/><path d="M20 -8L38 0L20 8Z" fill="#f1d7b0"/><path d="M31 -3.2L38 0L31 3.2Z" fill="#3a3f47"/><rect x="-46" y="-8" width="8" height="16" rx="2" fill="#f08aa0"/><line x1="-40" x2="20" y1="0" y2="0" stroke="#d4a01c" stroke-width="1.5"/>`,
    // rubber eraser
    () => `<rect x="-26" y="-13" width="52" height="26" rx="5" fill="#f58ea8"/><rect x="2" y="-13" width="24" height="26" rx="5" fill="#5b8def"/><rect x="2" y="-13" width="6" height="26" fill="#5b8def"/>`,
    // aluminium foil
    () => `<path d="M-30 -14L-12 -20L4 -12L24 -18L34 -2L26 14L6 18L-14 12L-32 6Z" fill="#cfd6de" stroke="#8f9aa6" stroke-width="2"/><path d="M-20 -6L-4 -2L12 -8M-10 6L8 4L20 10" fill="none" stroke="#9aa5b1" stroke-width="1.5"/>`,
    // wooden spoon
    () => `<ellipse cx="-24" cy="0" rx="16" ry="11" fill="#c98b4f" stroke="#94622f" stroke-width="2"/><rect x="-10" y="-3.5" width="54" height="7" rx="3.5" fill="#c98b4f" stroke="#94622f" stroke-width="2"/>`,
    // glass marble
    () => `<circle r="16" fill="#8fd3c8" fill-opacity=".8" stroke="#4fa79a" stroke-width="2"/><path d="M-9 4C-4 -8 6 -6 9 -2" fill="none" stroke="#e0526d" stroke-width="3" stroke-linecap="round"/><circle cx="-6" cy="-7" r="4" fill="#fff" fill-opacity=".8"/>`,
    // door key
    () => `<circle cx="-24" r="13" fill="#d9a441" stroke="#a8761e" stroke-width="2.5"/><circle cx="-24" r="4.5" fill="#fff8e6"/><path d="M-12 -4H38V4H34V11H28V4H22V9H16V4H-12Z" fill="#d9a441" stroke="#a8761e" stroke-width="2"/>`
  ];
  const obj = (i, w = 100) => `<svg viewBox="-50 -30 100 60" width="${w}" height="${w * .6}" aria-hidden="true">${OBJ[i]()}</svg>`;

  /* ---------- one part, drawn along a horizontal edge from -40 to 40 ---------- */
  function part(t, view, s = {}) {
    const lv = s.lv || 0;
    const glowC = ['#e9f0f5', '#fbefc6', '#fde88f', '#ffdf5c', '#ffd52e', '#fff3a6'];
    if (t === 'obj') {
      return `<line x1="-40" x2="-26" stroke="#8a8f96" stroke-width="4"/><line x1="26" x2="40" stroke="#8a8f96" stroke-width="4"/>
        <path d="M-30 -7L-15 -3V3L-30 7Z" fill="#d23b2f"/><path d="M30 -7L15 -3V3L30 7Z" fill="#222a33"/>
        ${s.o >= 0 ? `<g transform="scale(.36)">${OBJ[s.o]()}</g>` : ''}`;
    }
    if (view === 'sym') {
      const L = (a, b) => `<line x1="${a}" x2="${b}" y1="0" y2="0"/>`;
      const g = x => `<g fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round">${x}</g>`;
      if (t === 'wire') return g(L(-40, 40));
      if (t === 'cell') return g(`${L(-40, -5)}${L(5, 40)}<line x1="-5" x2="-5" y1="-8" y2="8" stroke-width="6" stroke-linecap="butt"/><line x1="5" x2="5" y1="-18" y2="18"/><path d="M14 -16h8M18 -20v8" stroke-width="2"/>`);
      if (t === 'bulb') return (lv ? `<circle r="${14 + lv * 4}" fill="#ffd84d" fill-opacity="${.1 + lv * .07}"/>` : '') +
        g(`${L(-40, -13)}${L(13, 40)}<circle r="13" fill="${lv ? glowC[lv] : '#fff'}"/>${s.broken ? '<path d="M-9 -9L9 9" />' : '<path d="M-9.2 -9.2L9.2 9.2M-9.2 9.2L9.2 -9.2"/>'}`);
      if (t === 'switch') return g(`${L(-40, -14)}${L(14, 40)}<circle cx="-14" r="3.5" fill="#fff"/><circle cx="14" r="3.5" fill="#fff"/>${s.on ? '<line x1="-14" x2="14" y1="0" y2="0"/>' : '<line x1="-14" y1="0" x2="9" y2="-17"/>'}`);
      if (t === 'res') return g(`${L(-40, -18)}${L(18, 40)}<rect x="-18" y="-7" width="36" height="14" fill="#fff"/>`);
      if (t === 'buzz') return g(`${L(-40, -13)}${L(13, 40)}<path d="M-13 0A13 13 0 0 1 13 0Z" fill="#fff"/>`) + (s.on ? waves() : '');
    }
    if (t === 'wire') return `<line x1="-40" x2="40" stroke="#b8402a" stroke-width="8" stroke-linecap="round"/><line x1="-40" x2="40" y1="-1.5" y2="-1.5" stroke="#ef7a5f" stroke-width="2.5" stroke-linecap="round"/>`;
    if (t === 'cell') return `<line x1="-40" x2="-26" stroke="#9a7a45" stroke-width="5"/><line x1="28" x2="40" stroke="#9a7a45" stroke-width="5"/>
      <rect x="-27" y="-15" width="52" height="30" rx="6" fill="#26313f"/><path d="M6 -15H19A6 6 0 0 1 25 -9V9A6 6 0 0 1 19 15H6Z" fill="#f0ad2e"/>
      <rect x="24" y="-6" width="7" height="12" rx="2" fill="#c9ced6"/>
      <path d="M11 0h9M15.5 -4.5v9" stroke="#26313f" stroke-width="2.6" stroke-linecap="round"/><path d="M-19 0h8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`;
    if (t === 'bulb') return (lv ? `<circle r="${16 + lv * 6}" fill="#ffd84d" fill-opacity="${.12 + lv * .07}"/>` : '') +
      `<line x1="-40" x2="-18" stroke="#8a8f96" stroke-width="4"/><line x1="18" x2="40" stroke="#8a8f96" stroke-width="4"/>
      <rect x="-21" y="-7" width="7" height="14" rx="2" fill="#a7adb5"/><rect x="14" y="-7" width="7" height="14" rx="2" fill="#a7adb5"/>
      <circle r="15" fill="${s.broken ? '#dfe5ea' : glowC[lv]}" stroke="${lv ? '#e0a400' : '#9fb0bd'}" stroke-width="2"/>
      ${s.broken ? '<path d="M-13 0H-6L-4 -5L-1 2M3 -2L5 3L7 -3L9 0H13" fill="none" stroke="#6b5a48" stroke-width="1.8"/><path d="M-6 -12L-1 -6L-4 -2" fill="none" stroke="#7a8794" stroke-width="1.2"/>'
        : `<path d="M-13 0H-6L-4 -5L-1 3L2 -5L5 3L7 -3L9 0H13" fill="none" stroke="${lv ? '#ff8c00' : '#7d6a55'}" stroke-width="1.8"/>`}
      ${lv >= 4 ? '<circle r="5" fill="#fff" fill-opacity=".85"/>' : ''}`;
    if (t === 'switch') return `<line x1="-40" x2="-16" stroke="#8a8f96" stroke-width="4"/><line x1="16" x2="40" stroke="#8a8f96" stroke-width="4"/>
      <rect x="-27" y="-9" width="54" height="20" rx="4" fill="#7a5131"/><circle cx="-16" r="5" fill="#c9ced6" stroke="#868c94" stroke-width="1.5"/><circle cx="16" r="5" fill="#c9ced6" stroke="#868c94" stroke-width="1.5"/>
      ${s.on ? '<line x1="-16" y1="0" x2="17" y2="0" stroke="#e1e5ea" stroke-width="5" stroke-linecap="round"/><circle cx="19" r="5" fill="#e5463b"/>'
        : '<line x1="-16" y1="0" x2="11" y2="-18" stroke="#e1e5ea" stroke-width="5" stroke-linecap="round"/><circle cx="12.5" cy="-19" r="5" fill="#e5463b"/>'}`;
    if (t === 'res') return `<line x1="-40" x2="-20" stroke="#8a8f96" stroke-width="3"/><line x1="20" x2="40" stroke="#8a8f96" stroke-width="3"/>
      <rect x="-21" y="-9" width="42" height="18" rx="8" fill="#e7cfa1" stroke="#b99a63" stroke-width="1.5"/>
      <rect x="-13" y="-9" width="4" height="18" fill="#7b4a26"/><rect x="-5" y="-9" width="4" height="18" fill="#222"/><rect x="3" y="-9" width="4" height="18" fill="#222"/><rect x="12" y="-9" width="3" height="18" fill="#c9a227"/>`;
    if (t === 'buzz') return `<line x1="-40" x2="-15" stroke="#8a8f96" stroke-width="4"/><line x1="15" x2="40" stroke="#8a8f96" stroke-width="4"/>
      <circle r="17" fill="#22262b"/><circle r="11" fill="none" stroke="#3c434b" stroke-width="2"/><circle r="3" fill="#0e1013"/>
      <circle cx="-6" cy="-6" r="1.6" fill="#0e1013"/><circle cx="6" cy="-6" r="1.6" fill="#0e1013"/><circle cx="-6" cy="6" r="1.6" fill="#0e1013"/><circle cx="6" cy="6" r="1.6" fill="#0e1013"/>` + (s.on ? waves() : '');
    return '';
  }
  const waves = () => `<g class="buzzing" fill="none" stroke="#ff7a1a" stroke-width="2.5" stroke-linecap="round"><path d="M-8 -24q8 -6 16 0"/><path d="M-13 -31q13 -9 26 0"/></g>`;

  /* ---------- a whole circuit board ---------- */
  // o: {cols, rows, comps, view:'pic'|'sym', r: solver result (worked out if left out), hits, label, attrs, pegs}
  function board(o) {
    const view = o.view || 'pic', r = o.r || solve(o.comps), W = P * 2 + (o.cols - 1) * U, H = P * 2 + (o.rows - 1) * U;
    const used = new Set();
    o.comps.forEach(c => ends(c.k).forEach(p => used.add(p + '')));
    const bg = view === 'pic'
      ? `<rect width="${W}" height="${H}" rx="16" fill="#d9b47f"/>${[...Array(Math.floor(H / 22))].map((_, i) => `<path d="M8 ${14 + i * 22}Q${W / 2} ${8 + i * 22 + (i % 3) * 4} ${W - 8} ${16 + i * 22}" fill="none" stroke="#c99f69" stroke-width="1.5"/>`).join('')}`
      : `<rect width="${W}" height="${H}" rx="12" fill="#fbfdff" stroke="#c9d6e6"/>${[...Array(o.cols * 2 - 1)].map((_, i) => `<line x1="${P + i * U / 2}" x2="${P + i * U / 2}" y1="8" y2="${H - 8}" stroke="#e3ecf6"/>`).join('')}${[...Array(o.rows * 2 - 1)].map((_, i) => `<line y1="${P + i * U / 2}" y2="${P + i * U / 2}" x1="8" x2="${W - 8}" stroke="#e3ecf6"/>`).join('')}`;
    let pegs = '';
    for (let c = 0; c < o.cols; c++) for (let rr = 0; rr < o.rows; rr++) {
      const [x, y] = xy([c, rr]), on = used.has(c + ',' + rr);
      if (!on && !o.pegs) continue;
      pegs += view === 'pic'
        ? `<circle cx="${x}" cy="${y}" r="${on ? 6.5 : 4}" fill="${on ? '#c79a4b' : '#b88f5c'}" stroke="${on ? '#8e6a2c' : 'none'}" stroke-width="1.5"/>`
        : `<circle cx="${x}" cy="${y}" r="${on ? 3.4 : 2.2}" fill="${on ? INK : '#b9c7d8'}"/>`;
    }
    const parts = o.comps.map((c, i) => {
      let [a, b] = ends(c.k);
      if (c.flip) [a, b] = [b, a];
      const [ax, ay] = xy(a), [bx, by] = xy(b), ang = Math.round(Math.atan2(by - ay, bx - ax) * 180 / Math.PI);
      return `<g transform="translate(${(ax + bx) / 2} ${(ay + by) / 2}) rotate(${ang})">${part(c.t, view, { lv: r.lv[i], on: c.t === 'buzz' ? r.buzz.includes(i) : c.on, broken: c.broken, o: c.o })}</g>`;
    }).join('');
    const flows = r.flow.map(f => {
      if (!f) return '';
      const [x1, y1] = xy(f.from), [x2, y2] = xy(f.to);
      return `<line class="flow" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="animation-duration:${f.s.toFixed(2)}s"/>`;
    }).join('');
    let hits = '';
    if (o.hits) {
      const has = new Map(o.comps.map(c => [c.k, c]));
      const edge = (k, x, y, w, h) => {
        const c = has.get(k), [, cc, rr] = k.split(',');
        return `<rect class="edge${c ? ' full' : ''}" data-edge="${k}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8" role="button" tabindex="0"
          aria-label="${c ? NAME[c.t] + (c.t === 'switch' ? (c.on ? ', closed' : ', open') : '') : 'Empty gap'}, ${k[0] === 'h' ? 'across' : 'down'} from column ${+cc + 1}, row ${+rr + 1}"/>`;
      };
      for (let c = 0; c < o.cols; c++) for (let rr = 0; rr < o.rows; rr++) {
        const [x, y] = xy([c, rr]);
        if (c < o.cols - 1) hits += edge(`h,${c},${rr}`, x + 10, y - 18, U - 20, 36);
        if (rr < o.rows - 1) hits += edge(`v,${c},${rr}`, x - 18, y + 10, 36, U - 20);
      }
    }
    return `<svg class="board ${view}${r.short ? ' short' : ''}" viewBox="0 0 ${W} ${H}" ${o.attrs || ''} role="${o.hits ? 'group' : 'img'}" aria-label="${o.label || 'A circuit'}">
      ${bg}${pegs}<g class="parts">${parts}</g><g class="flows">${flows}</g>${hits}</svg>`;
  }

  /* ---------- a house, cut away to show the rooms and the wiring ---------- */
  // levels: one bulb brightness (0–5) per room, two rooms to a floor; o.blown marks a broken bulb, o.night darkens the sky
  function house(levels, o = {}) {
    const fl = Math.ceil(levels.length / 2), top = 104, rh = 104, H = top + fl * rh + 28;
    const walls = ['#ffe5b3', '#d6eaff', '#e2f4d4', '#ffd9de'];
    const furn = [
      (x, y) => `<rect x="${x + 28}" y="${y + 70}" width="70" height="22" rx="6" fill="#d0643f"/><rect x="${x + 22}" y="${y + 62}" width="12" height="30" rx="5" fill="#b5502f"/><rect x="${x + 92}" y="${y + 62}" width="12" height="30" rx="5" fill="#b5502f"/>`,
      (x, y) => `<rect x="${x + 24}" y="${y + 72}" width="84" height="20" rx="4" fill="#5a7bd8"/><rect x="${x + 24}" y="${y + 60}" width="16" height="32" rx="4" fill="#3f5fb8"/><rect x="${x + 44}" y="${y + 66}" width="22" height="9" rx="4" fill="#fff"/>`,
      (x, y) => `<rect x="${x + 36}" y="${y + 66}" width="58" height="7" rx="3" fill="#8c5a33"/><rect x="${x + 42}" y="${y + 73}" width="5" height="19" fill="#8c5a33"/><rect x="${x + 83}" y="${y + 73}" width="5" height="19" fill="#8c5a33"/><circle cx="${x + 65}" cy="${y + 61}" r="5" fill="#e8432e"/>`,
      (x, y) => `<rect x="${x + 30}" y="${y + 42}" width="44" height="50" fill="#9b6b43"/>${[0, 1, 2].map(i => `<rect x="${x + 34}" y="${y + 47 + i * 15}" width="36" height="10" fill="${['#e8432e', '#2f6fde', '#2c9c6a'][i]}"/>`).join('')}<circle cx="${x + 98}" cy="${y + 80}" r="12" fill="#3f9a5b"/>`
    ];
    let rooms = '', wire = '';
    levels.forEach((lv, i) => {
      const f = Math.floor(i / 2), s = i % 2, x = 30 + s * 150, y = top + f * rh, lx = x + 75, blown = o.blown === i;
      rooms += `<rect x="${x}" y="${y}" width="150" height="${rh}" fill="${walls[i % 4]}" stroke="#7a4f2c" stroke-width="3"/>${furn[i % 4](x, y)}
        <line x1="${lx}" x2="${lx}" y1="${y + 6}" y2="${y + 26}" stroke="#e0533a" stroke-width="2.5"/>
        ${lv ? `<circle cx="${lx}" cy="${y + 36}" r="${22 + lv * 7}" fill="#ffe066" fill-opacity="${.18 + lv * .06}"/>` : ''}
        <path d="M${lx - 13} ${y + 34}L${lx - 7} ${y + 24}H${lx + 7}L${lx + 13} ${y + 34}Z" fill="#40505f"/>
        <circle cx="${lx}" cy="${y + 37}" r="6" fill="${lv ? '#fff3a8' : blown ? '#c9d1d8' : '#dfe5ea'}"/>
        ${blown ? `<path d="M${lx - 4} ${y + 33}L${lx} ${y + 37}L${lx - 3} ${y + 41}" fill="none" stroke="#596673" stroke-width="1.4"/>` : ''}
        ${lv ? '' : `<rect x="${x + 1.5}" y="${y + 1.5}" width="147" height="${rh - 3}" fill="#0b1626" fill-opacity=".55"/>`}
        ${blown ? `<text x="${lx}" y="${y + rh - 10}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" font-family="Lexend,sans-serif">Bulb broken</text>` : ''}`;
    });
    for (let f = 0; f < fl; f++) {
      const y = top + f * rh + 6, n = Math.min(2, levels.length - f * 2);
      wire += `<path d="M22 ${y}H${30 + (n - 1) * 150 + 75}" fill="none" stroke="#e0533a" stroke-width="2.5"/>`;
    }
    wire += `<path d="M22 ${top + 6}V${H - 34}" stroke="#e0533a" stroke-width="2.5"/><rect x="10" y="${H - 40}" width="24" height="20" rx="3" fill="#40505f"/>
      <text x="22" y="${H - 6}" text-anchor="middle" font-size="11" font-weight="600" fill="${o.night ? '#fff' : INK}" font-family="Lexend,sans-serif">Supply</text>`;
    const sky = o.night ? `<rect width="360" height="${H}" rx="14" fill="#1b2a44"/>${[[40, 30], [90, 60], [300, 28], [330, 70], [260, 50], [60, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join('')}<circle cx="300" cy="34" r="13" fill="#f4f1d0"/>` : '';
    return `<svg viewBox="0 0 360 ${H}" class="house" role="img" aria-label="A house cut away to show ${levels.length} rooms. ${levels.filter(l => l).length} of them are lit.${o.blown !== undefined ? ' One bulb is broken, but the other lights stay on.' : ''}">
      ${sky}<path d="M14 ${top + 2}L180 20L346 ${top + 2}Z" fill="#b8402a"/><path d="M34 ${top}L180 34L326 ${top}Z" fill="#d4563d"/>
      ${rooms}${wire}<rect x="24" y="${top + fl * rh}" width="312" height="8" fill="#7a4f2c"/></svg>`;
  }

  /* ---------- circuits used in the lessons ---------- */
  const LOOP = [{ t: 'cell', k: 'v,0,0' }, { t: 'bulb', k: 'h,0,0' }, { t: 'wire', k: 'h,1,0' }, { t: 'wire', k: 'v,2,0' }, { t: 'wire', k: 'h,1,1' }, { t: 'wire', k: 'h,0,1' }];
  const SERIES = [{ t: 'cell', k: 'v,0,0' }, { t: 'bulb', k: 'h,0,0' }, { t: 'bulb', k: 'h,1,0' }, { t: 'wire', k: 'v,2,0' }, { t: 'wire', k: 'h,1,1' }, { t: 'wire', k: 'h,0,1' }];
  const PARALLEL = [{ t: 'cell', k: 'v,0,0' }, { t: 'wire', k: 'h,0,0' }, { t: 'wire', k: 'h,1,0' }, { t: 'bulb', k: 'v,1,0' }, { t: 'bulb', k: 'v,2,0' }, { t: 'wire', k: 'h,0,1' }, { t: 'wire', k: 'h,1,1' }];
  const cap = (a, b) => `<div class="cappair"><span>${a}</span><span>${b}</span></div>`;

  window.ART = {
    board, house, obj, part, NAME,
    LOOP, SERIES, PARALLEL,
    loopArt: () => `<div class="figpair">${board({ cols: 3, rows: 2, comps: LOOP, label: 'Picture of a cell, a lit bulb and wires joined in a loop' })}
      ${board({ cols: 3, rows: 2, comps: LOOP, view: 'sym', label: 'The same circuit as a diagram with symbols' })}</div>${cap('Picture', 'Circuit diagram')}`,
    seriesArt: () => `<div class="figpair">${board({ cols: 3, rows: 2, comps: LOOP, view: 'sym', label: 'Diagram: one bulb, bright' })}
      ${board({ cols: 3, rows: 2, comps: SERIES, view: 'sym', label: 'Diagram: two bulbs in series, both dimmer' })}</div>${cap('One bulb: bright', 'Two in series: both dimmer')}`,
    parallelArt: () => `<div class="figpair one">${board({ cols: 3, rows: 2, comps: PARALLEL, view: 'sym', label: 'Diagram: two bulbs in parallel, each on its own branch, both bright' })}</div>${cap('Two bulbs in parallel: both bright', '')}
      <div class="figpair one">${house([4, 4, 0, 4], { blown: 2 })}</div>`,
    materials: () => {
      const col = (x, t, list, good) => `<text x="${x + 85}" y="28" text-anchor="middle" font-size="17" font-weight="800" fill="${good ? '#1d8a4e' : '#c62f45'}" font-family="'Baloo 2',Lexend,sans-serif">${t}</text>
        ${list.map((i, j) => `<g transform="translate(${x + 85} ${66 + j * 62})">${OBJ[i]()}</g><text x="${x + 85}" y="${98 + j * 62}" text-anchor="middle" font-size="11" fill="${INK}" font-family="Lexend,sans-serif">${S.objects[i][0]}</text>`).join('')}`;
      return `<svg viewBox="0 0 380 300" role="img" aria-label="Conductors: paper clip, foil, coin and pencil lead. Insulators: ruler, eraser, wooden spoon and glass marble.">
        <rect width="380" height="300" rx="16" fill="#f3f7fb"/><rect x="8" y="8" width="176" height="284" rx="12" fill="#e2f5ea"/><rect x="196" y="8" width="176" height="284" rx="12" fill="#fde6e8"/>
        ${col(6, 'Conductors', [0, 5, 2, 3], true)}${col(194, 'Insulators', [1, 4, 6, 7], false)}</svg>`;
    },
    faultCircuit: () => board({ cols: 3, rows: 2, comps: [{ t: 'cell', k: 'v,0,0' }, { t: 'bulb', k: 'h,0,0' }, { t: 'switch', k: 'h,1,0', on: false }, { t: 'wire', k: 'v,2,0' }, { t: 'wire', k: 'h,1,1' }, { t: 'wire', k: 'h,0,1' }],
      label: 'A cell, a bulb and a switch joined with wires. The bulb is off.', attrs: 'style="max-width:340px"' }),
    houseArt: () => house([4, 4, 0, 4], { blown: 2, night: true }),

    hero: () => `<svg viewBox="0 0 560 420" role="img" aria-label="A workbench with a circuit board: a cell and wires light a bulb, with moving dots showing the current. A model house and a poster of circuit symbols sit nearby.">
      <rect width="560" height="420" fill="#22324a"/>
      ${[...Array(13)].map((_, i) => [...Array(7)].map((_, j) => `<circle cx="${22 + i * 44}" cy="${20 + j * 40}" r="3" fill="#2f4363"/>`).join('')).join('')}
      <g transform="translate(352 26)"><rect width="180" height="112" rx="8" fill="#fbfdff"/><text x="90" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}" font-family="Lexend,sans-serif">Circuit symbols</text>
        <g transform="translate(46 50) scale(.62)">${part('cell', 'sym')}</g><g transform="translate(134 50) scale(.62)">${part('bulb', 'sym')}</g>
        <g transform="translate(46 88) scale(.62)">${part('switch', 'sym', { on: false })}</g><g transform="translate(134 88) scale(.62)">${part('res', 'sym')}</g></g>
      <rect y="300" width="560" height="26" fill="#d39a5c"/><rect y="326" width="560" height="94" fill="#a86d38"/>
      ${board({ cols: 3, rows: 2, comps: LOOP, attrs: 'x="30" y="118" width="282" height="188"' })}
      ${house([4, 4]).replace('<svg ', '<svg x="334" y="164" width="200" height="139" ')}
      <g transform="translate(470 360) rotate(-12)">${part('bulb', 'pic')}</g><g transform="translate(120 362) rotate(8) scale(.9)">${part('buzz', 'pic')}</g></svg>`,
    icon: () => `<circle cy="-10" r="40" fill="#ffd84d" fill-opacity=".35"/><circle cy="-12" r="26" fill="#ffe15c" stroke="#e0a400" stroke-width="3"/>
      <path d="M-10 -10L-5 -20L0 -8L5 -20L10 -10" fill="none" stroke="#ff8c00" stroke-width="3" stroke-linejoin="round"/>
      <rect x="-13" y="12" width="26" height="22" rx="3" fill="#8a929c"/><path d="M-13 19H13M-13 26H13" stroke="#5e666f" stroke-width="2.5"/><path d="M-6 34H6L3 40H-3Z" fill="#40474f"/>`,
    logo: () => `<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#22324a"/>
      <circle cx="16" cy="13" r="8" fill="#ffd84d"/><path d="M12.5 13L14.5 10L16 14L17.5 10L19.5 13" fill="none" stroke="#ff8c00" stroke-width="1.6"/><rect x="12" y="20" width="8" height="6" rx="1.5" fill="#c9ced6"/></svg>`
  };
})();
