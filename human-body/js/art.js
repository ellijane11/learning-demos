/* Inside the Human Body: original artwork drawn in code.
   The body map uses one coordinate box (300 × 600). Each organ is drawn in that box, so the same drawing
   works on the map, in the puzzle and, cropped, on its organ card. */
(() => {
  const S = window.SITE;
  const SKIN = '#e6ecf6', EDGE = '#9aa9bf', F = 'font-family="Lexend,sans-serif"';

  /* ---------- the neutral body outline ---------- */
  const shapes = (fill, extra) => `<g fill="${fill}" stroke="${fill}" stroke-width="${extra}" stroke-linejoin="round">
      <circle cx="150" cy="60" r="42"/><rect x="133" y="96" width="34" height="34"/>
      <path d="M86 132Q150 118 214 132Q232 138 232 160L226 300Q222 372 210 392L90 392Q78 372 74 300L68 160Q68 138 86 132Z"/></g>
    <g fill="none" stroke="${fill}" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="82,148 54,300 48,398" stroke-width="${30 + extra}"/><polyline points="218,148 246,300 252,398" stroke-width="${30 + extra}"/>
      <polyline points="120,380 114,480 112,578" stroke-width="${44 + extra}"/><polyline points="180,380 186,480 188,578" stroke-width="${44 + extra}"/></g>`;
  const outline = (face = true) => `${shapes(EDGE, 7)}${shapes(SKIN, 0)}
    ${face ? '<g class="face"><circle cx="135" cy="56" r="3.5" fill="#6d7c93"/><circle cx="165" cy="56" r="3.5" fill="#6d7c93"/><path d="M138 76Q150 85 162 76" fill="none" stroke="#6d7c93" stroke-width="3" stroke-linecap="round"/></g>' : ''}`;

  /* ---------- organs, each in body coordinates ---------- */
  const ORG = {
    skull: () => `<g fill="none" stroke="#8a96a8" stroke-linecap="round"><circle cx="150" cy="56" r="34" stroke-width="5"/><path d="M128 86Q150 100 172 86" stroke-width="5"/>
      ${[164, 184, 204, 224, 244].map(y => `<path d="M98 ${y + 6}Q150 ${y - 14} 202 ${y + 6}" stroke-width="5"/>`).join('')}
      ${[...Array(19)].map((_, i) => `<rect x="144" y="${112 + i * 14}" width="12" height="9" rx="3" fill="#b4bfcd" stroke="none"/>`).join('')}
      <path d="M100 360Q150 400 200 360" stroke-width="7"/><path d="M84 152L58 298L52 392M216 152L242 298L248 392M120 392L114 480L112 570M180 392L186 480L188 570" stroke-width="5"/></g>`,
    brain: () => `<ellipse cx="150" cy="52" rx="30" ry="24" fill="#f4a6b8" stroke="#d77790" stroke-width="2"/>
      <path d="M150 30V74M132 40Q140 48 132 56Q126 62 134 68M168 40Q160 48 168 56Q174 62 166 68M138 34Q144 40 140 46M162 34Q156 40 160 46" fill="none" stroke="#d77790" stroke-width="2" stroke-linecap="round"/>`,
    spine: () => `<g fill="none" stroke="#e9a400" stroke-linecap="round"><path d="M150 76V384" stroke-width="6"/>
      <path d="M150 150L86 160L58 300L50 392M150 150L214 160L242 300L250 392M150 384L118 400L114 480L112 570M150 384L182 400L186 480L188 570M150 220L100 240M150 220L200 240M150 300L106 320M150 300L194 320" stroke-width="2"/></g>`,
    trachea: () => `<path d="M150 170L126 186M150 170L174 186" stroke="#5aaee0" stroke-width="7" stroke-linecap="round" fill="none"/>
      <rect x="143" y="100" width="14" height="72" rx="6" fill="#9fd3f0" stroke="#5aaee0" stroke-width="2"/>
      ${[...Array(7)].map((_, i) => `<line x1="144" x2="156" y1="${108 + i * 9}" y2="${108 + i * 9}" stroke="#5aaee0" stroke-width="2"/>`).join('')}`,
    lungs: () => `<path d="M138 178Q102 170 96 220Q92 266 132 264Q144 222 138 178Z" fill="#7cc3ec" stroke="#3a9fd6" stroke-width="2"/>
      <path d="M162 178Q198 170 204 220Q208 266 168 264Q166 250 172 240Q156 222 162 178Z" fill="#7cc3ec" stroke="#3a9fd6" stroke-width="2"/>
      <path d="M126 196Q116 210 112 232M120 214Q112 220 108 226M174 196Q184 210 188 232M180 214Q188 220 192 226" fill="none" stroke="#3a9fd6" stroke-width="1.6" stroke-linecap="round"/>`,
    heart: () => `<path d="M160 248C136 232 138 206 153 207C158 207 160 211 161 214C162 211 165 207 170 207C186 206 186 232 160 248Z" fill="#d6334f" stroke="#a51d38" stroke-width="2"/>
      <path d="M155 207V198M167 207V196" stroke="#a51d38" stroke-width="4" stroke-linecap="round"/>`,
    vessels: () => `<g fill="none" stroke-linecap="round" stroke-width="2.6">
      <path d="M156 214Q140 160 150 110Q156 96 150 80M156 214Q120 170 84 162L60 300L52 390M164 214Q190 170 216 162L240 300L248 390M160 240Q146 320 124 392L116 480L114 566M160 240Q160 320 178 392L184 480L186 566" stroke="#d6334f"/>
      <path d="M150 214Q134 160 144 110Q150 96 144 80M150 214Q116 176 92 170L68 300L60 390M170 214Q196 176 210 170L234 300L242 390M154 242Q140 320 116 392L108 480L106 566M166 242Q168 320 186 392L192 480L194 566" stroke="#4c6fd6"/></g>`,
    oesophagus: () => `<path d="M145 96V250Q146 258 160 260" fill="none" stroke="#3f9a5b" stroke-width="9" stroke-linecap="round"/><path d="M145 96V250Q146 258 160 260" fill="none" stroke="#8fd3a3" stroke-width="4" stroke-linecap="round"/>`,
    liver: () => `<path d="M94 248Q150 234 172 250Q164 278 122 284Q96 282 94 248Z" fill="#a4503f" stroke="#7a3427" stroke-width="2"/>`,
    stomach: () => `<path d="M158 254Q198 244 204 272Q206 302 176 306Q152 306 154 290Q170 292 180 284Q186 268 158 266Z" fill="#f19a8a" stroke="#c9604f" stroke-width="2"/>`,
    small: () => `<rect x="116" y="312" width="68" height="56" rx="20" fill="#f7c6a3" stroke="#d98d57" stroke-width="2"/>
      <path d="M126 324Q140 316 150 326T174 324M124 338Q138 332 150 340T176 338M126 352Q140 346 150 354T174 352" fill="none" stroke="#d98d57" stroke-width="3" stroke-linecap="round"/>`,
    large: () => `<path d="M112 376V308Q112 298 122 298H178Q188 298 188 308V376" fill="none" stroke="#b97a48" stroke-width="13" stroke-linecap="round"/>
      <path d="M112 376V308Q112 298 122 298H178Q188 298 188 308V376" fill="none" stroke="#dba274" stroke-width="7" stroke-linecap="round" stroke-dasharray="10 4"/>`
  };
  const BOX = { brain: '112 24 76 60', spine: '40 70 220 330', skull: '50 14 200 300', trachea: '112 94 76 100', lungs: '88 164 124 108', heart: '132 190 56 64',
    vessels: '30 70 240 330', oesophagus: '116 90 64 178', stomach: '146 236 66 78', liver: '86 228 94 64', small: '104 302 92 76', large: '98 284 104 104' };
  const LAYER = { skel: ['skull'], nerv: ['spine', 'brain'], dig: ['oesophagus', 'liver', 'stomach', 'large', 'small'], resp: ['trachea', 'lungs'], circ: ['vessels', 'heart'] };
  const ORDER = ['skel', 'nerv', 'dig', 'circ', 'resp'];
  const organName = id => (S.organs.find(o => o.id === id) || {}).name || id;

  // o: {layers: [system ids], tap: true for buttons, pick: organ id to highlight, crop: viewBox}
  function body(o = {}) {
    const on = o.layers || [];
    const order = ORDER.filter(s => on.includes(s));
    const g = order.map(s => LAYER[s].map(id => {
      const draw = id === 'heart' ? `<g class="beat">${ORG[id]()}</g>` : ORG[id]();
      return o.tap ? `<g class="org${o.pick === id ? ' pick' : ''}" data-organ="${id}" role="button" tabindex="0" aria-label="${organName(id)}" aria-pressed="${o.pick === id}">${draw}</g>` : draw;
    }).join('')).join('');
    return `<svg class="bodymap" viewBox="${o.crop || '0 0 300 600'}" role="${o.tap ? 'group' : 'img'}" aria-label="${o.label || 'A body outline showing ' + (order.length ? order.map(s => S.systems.find(x => x.id === s).name.toLowerCase()).join(', ') + ' system' + (order.length > 1 ? 's' : '') : 'no systems')}">
      ${outline(o.face !== false)}${g}${o.extra || ''}</svg>`;
  }
  const organCard = id => `<svg viewBox="${BOX[id]}" class="orgpic" role="img" aria-label="Drawing of the ${organName(id).toLowerCase()}">${id === 'heart' ? `<g class="beat">${ORG[id]()}</g>` : ORG[id]()}</svg>`;

  /* ---------- the guide, Nia, in a little round pod ---------- */
  const nia = (mood = 'wave') => `<g class="nia">
    <ellipse cx="0" cy="44" rx="30" ry="5" fill="#000" fill-opacity=".12"/>
    <circle r="38" fill="#2bb3a3" stroke="#1d7f74" stroke-width="3"/><circle r="27" fill="#d9f4ff" stroke="#1d7f74" stroke-width="3"/>
    <path d="M-12 -16Q0 -30 12 -16Q18 -6 14 4H-14Q-18 -6 -12 -16Z" fill="#3a2a22"/><circle cy="0" r="13" fill="#c98b62"/>
    <path d="M-13 -4Q-10 -18 2 -16Q12 -16 13 -4Q6 -11 -13 -4Z" fill="#3a2a22"/>
    <circle cx="-5" cy="1" r="2" fill="#1c2533"/><circle cx="5" cy="1" r="2" fill="#1c2533"/><path d="M-5 6Q0 10 5 6" fill="none" stroke="#1c2533" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M-8 13Q0 18 8 13L10 24H-10Z" fill="#f2b33d"/>
    <line x1="0" y1="-38" x2="0" y2="-50" stroke="#1d7f74" stroke-width="3"/><circle cy="-53" r="5" fill="#f2b33d"/>
    <circle cx="-31" cy="10" r="5" fill="#f2b33d"/><circle cx="31" cy="10" r="5" fill="#f2b33d"/>
    ${mood === 'wave' ? '<g class="wave"><path d="M34 -14Q46 -22 44 -34" fill="none" stroke="#c98b62" stroke-width="6" stroke-linecap="round"/></g>' : ''}</g>`;
  const niaSvg = (w = 90, mood) => `<svg viewBox="-56 -62 112 112" width="${w}" height="${w}" class="niasvg" role="img" aria-label="Nia, the guide">${nia(mood)}</svg>`;

  /* ---------- the five digestion scenes; p runs 0 → 1 as the task is done ---------- */
  const guideIn = `<g transform="translate(352 52) scale(.62)">${nia('wave')}</g>`;
  const SCENE = {
    mouth: p => {
      const n = 1 + Math.round(p * 9), s = 34 - p * 24;
      const bits = [...Array(n)].map((_, i) => { const a = i * 2.4, r = n === 1 ? 0 : 18 + (i % 3) * 14; return `<circle cx="${200 + Math.cos(a) * r}" cy="${150 + Math.sin(a) * r * .5}" r="${s / (n === 1 ? 1 : 1.6)}" fill="#e9b765" stroke="#c48a3a" stroke-width="2"/>`; }).join('');
      return `<rect width="400" height="260" rx="18" fill="#7a2f3f"/><ellipse cx="200" cy="150" rx="190" ry="120" fill="#a8455a"/>
        <path d="M30 40Q200 -6 370 40V78Q200 40 30 78Z" fill="#e07d92"/>${[...Array(9)].map((_, i) => `<rect x="${52 + i * 34}" y="${52 - Math.abs(4 - i) * 3}" width="28" height="34" rx="9" fill="#fff"/>`).join('')}
        <path d="M30 230Q200 266 370 230V196Q200 228 30 196Z" fill="#e07d92"/>${[...Array(9)].map((_, i) => `<rect x="${52 + i * 34}" y="${174 + Math.abs(4 - i) * 3}" width="28" height="32" rx="9" fill="#fff"/>`).join('')}
        <ellipse cx="200" cy="200" rx="110" ry="30" fill="#e2647b"/>${bits}
        ${p > 0 ? `<g fill="#9fd8f5">${[0, 1, 2].map(i => `<path d="M${120 + i * 80} 110q6 10 0 16q-6 -6 0 -16Z"/>`).join('')}</g>` : ''}${guideIn}`;
    },
    pipe: p => {
      const by = 40 + p * 170;
      return `<rect width="400" height="260" rx="18" fill="#fde9ec"/><rect x="150" y="0" width="100" height="260" fill="#f0a3b0"/>
        ${[...Array(9)].map((_, i) => { const y = 14 + i * 30, sq = y < by - 20 && y > by - 70; return `<path d="M150 ${y}Q${sq ? 186 : 160} ${y + 12} 150 ${y + 24}M250 ${y}Q${sq ? 214 : 240} ${y + 12} 250 ${y + 24}" fill="none" stroke="#c9566b" stroke-width="5" stroke-linecap="round"/>`; }).join('')}
        <circle cx="200" cy="${by}" r="26" fill="#e9b765" stroke="#c48a3a" stroke-width="3"/>
        <path d="M200 ${by - 66}v20M192 ${by - 54}l8 8l8 -8" fill="none" stroke="#7a2f3f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="40" y="130" font-size="15" font-weight="700" fill="#7a2f3f" ${F}>Muscles</text><text x="40" y="148" font-size="15" font-weight="700" fill="#7a2f3f" ${F}>squeeze</text>${guideIn}`;
    },
    stomach: p => {
      const n = Math.round((1 - p) * 7);
      return `<rect width="400" height="260" rx="18" fill="#fdecea"/>
        <path d="M120 20Q130 60 150 70Q300 40 320 140Q330 240 200 240Q100 240 110 180Q160 196 200 180Q240 160 210 120Q170 100 130 100Q96 80 96 20Z" fill="#f19a8a" stroke="#c9604f" stroke-width="5"/>
        <path d="M118 176Q160 190 200 176Q236 158 214 124Q250 110 290 140Q306 216 200 228Q120 230 118 176Z" fill="${p < 1 ? '#e8c06a' : '#e2b45c'}" fill-opacity=".85"/>
        ${[...Array(n)].map((_, i) => `<rect x="${170 + (i % 4) * 26}" y="${150 + Math.floor(i / 4) * 26 + (i % 2) * 6}" width="16" height="16" rx="4" fill="#c48a3a" transform="rotate(${i * 25} ${178 + (i % 4) * 26} ${158 + Math.floor(i / 4) * 26})"/>`).join('')}
        <g class="bubbles" fill="#fff" fill-opacity=".7">${[[160, 200, 5], [240, 190, 4], [270, 160, 6], [210, 212, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
        <text x="300" y="232" font-size="15" font-weight="700" fill="#9b3a2b" ${F}>Acid</text>${guideIn}`;
    },
    small: p => {
      const k = Math.round(p * 6), cols = ['#3f9a5b', '#e9a400', '#7a5bd6', '#3f9a5b', '#e9a400', '#7a5bd6'];
      return `<rect width="400" height="260" rx="18" fill="#fff4ea"/><rect y="0" width="400" height="140" fill="#fde1c7"/>
        <path d="M0 140${[...Array(10)].map((_, i) => `H${i * 40 + 8}V${80 + (i % 2) * 10}A12 12 0 0 1 ${i * 40 + 32} ${80 + (i % 2) * 10}V140`).join('')}H400V176H0Z" fill="#f2a77a" stroke="#d98d57" stroke-width="2"/>
        <rect y="192" width="400" height="40" fill="#e05a6a"/><path d="M0 200H400" stroke="#f59aa5" stroke-width="3" stroke-dasharray="20 14"/>
        ${cols.map((c, i) => i < k ? `<circle cx="${40 + i * 56}" cy="212" r="9" fill="${c}" stroke="#fff" stroke-width="2"/>` : `<circle cx="${40 + i * 60}" cy="${40 + (i % 2) * 18}" r="9" fill="${c}" stroke="#fff" stroke-width="2"/>`).join('')}
        <text x="14" y="252" font-size="14" font-weight="700" fill="#b3283b" ${F}>Blood vessel: nutrients ${k} of 6</text><text x="14" y="24" font-size="14" font-weight="700" fill="#9a5a2a" ${F}>Inside the small intestine</text>${guideIn}`;
    },
    large: p => {
      const n = 4 - Math.round(p * 4);
      return `<rect width="400" height="260" rx="18" fill="#f8efe6"/>
        <path d="M10 70${[...Array(6)].map((_, i) => `Q${i * 64 + 42} 40 ${i * 64 + 74} 70`).join('')}V190${[...Array(6)].map((_, i) => `Q${330 - i * 64 + 32} 220 ${330 - i * 64} 190`).join('')}Q-2 190 10 190Z" fill="#e3a77c" stroke="#b97a48" stroke-width="4"/>
        <ellipse cx="${160 + p * 120}" cy="130" rx="${50 - p * 10}" ry="30" fill="${p < 1 ? '#a7774a' : '#8a5a33'}"/>
        ${[...Array(n)].map((_, i) => `<path d="M${120 + i * 50} 100q8 14 0 22q-8 -8 0 -22Z" fill="#5fb7ea"/>`).join('')}
        ${[...Array(4 - n)].map((_, i) => `<path d="M${90 + i * 60} 222q8 14 0 22q-8 -8 0 -22Z" fill="#5fb7ea"/>`).join('')}
        <text x="14" y="30" font-size="14" font-weight="700" fill="#8a4f24" ${F}>Large intestine</text>${4 - n ? `<text x="${120 + (4 - n) * 60}" y="242" font-size="13" font-weight="600" fill="#1f6fa3" ${F}>Water back to the body</text>` : ''}${guideIn}`;
    }
  };
  const scene = (id, p) => `<svg viewBox="0 0 400 260" class="scene" role="img" aria-label="The ${id === 'pipe' ? 'food pipe' : id === 'small' ? 'small intestine' : id === 'large' ? 'large intestine' : id}, ${Math.round(p * 100)}% done">${SCENE[id](p)}</svg>`;

  /* ---------- lesson pictures ---------- */
  const marks = [[150, 78, 1], [145, 175, 2], [184, 278, 3], [150, 340, 4], [112, 330, 5]];
  const ART = {
    body, organCard, scene, nia, niaSvg, ORG, BOX, LAYER,
    systemsArt: () => `<div class="sysfig">${body({ layers: ['skel', 'nerv', 'dig', 'circ', 'resp'], label: 'A body outline with all five systems drawn inside' })}
      <ul class="legend">${S.systems.map(s => `<li><i style="background:${s.col}"></i>${s.name}</li>`).join('')}</ul></div>`,
    journeyArt: () => body({ layers: ['dig'], crop: '40 20 220 380', label: 'The digestive system, with the five stops numbered from the mouth to the large intestine',
      extra: `<path d="M150 80L145 175L184 278L150 340L112 330" fill="none" stroke="#1c2533" stroke-width="2" stroke-dasharray="4 4"/>${marks.map(([x, y, n]) => `<circle cx="${x}" cy="${y}" r="11" fill="#1c2533"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" ${F}>${n}</text>`).join('')}
        ${['Mouth', 'Food pipe', 'Stomach', 'Small intestine', 'Large intestine'].map((t, i) => `<text x="${i === 2 ? 214 : i === 4 ? 46 : i === 3 ? 194 : 172}" y="${[82, 150, 282, 372, 300][i]}" font-size="12" font-weight="600" fill="#1c2533" ${F}>${i + 1}. ${t}</text>`).join('')}` }),
    heartLungs: () => `<svg viewBox="0 0 360 300" role="img" aria-label="Lungs and heart. Oxygen goes in through the windpipe to the lungs, into the blood, and the heart pumps it to the body. Carbon dioxide comes back and is breathed out.">
      <rect width="360" height="300" rx="16" fill="#eef6fb"/>
      <g transform="translate(-60 -150) scale(1.6)">${ORG.trachea()}${ORG.lungs()}<g class="beat">${ORG.heart()}</g></g>
      <path d="M150 20V60" stroke="#3a9fd6" stroke-width="5" stroke-linecap="round" marker-end="url(#ah)"/><defs><marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#3a9fd6"/></marker>
        <marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#d6334f"/></marker><marker id="ag" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#6d7c93"/></marker></defs>
      <text x="160" y="30" font-size="14" font-weight="700" fill="#1f6fa3" ${F}>Oxygen in</text>
      <path d="M118 52V22" stroke="#6d7c93" stroke-width="5" stroke-linecap="round" marker-end="url(#ag)"/><text x="10" y="36" font-size="13" font-weight="700" fill="#4a5568" ${F}>Carbon dioxide out</text>
      <path d="M232 230Q300 240 320 180" fill="none" stroke="#d6334f" stroke-width="5" stroke-linecap="round" marker-end="url(#ar)"/>
      <text x="236" y="272" font-size="13" font-weight="700" fill="#a51d38" ${F}>Heart pumps blood,</text><text x="236" y="288" font-size="13" font-weight="700" fill="#a51d38" ${F}>with oxygen, to the body</text></svg>`,
    runner: () => `<svg viewBox="0 0 360 300" role="img" aria-label="A runner. Their heart beats fast and they breathe hard. A meter reads about 150 beats a minute.">
      <rect width="360" height="300" rx="16" fill="#eef7ee"/><rect y="250" width="360" height="50" fill="#c4e3b8"/><path d="M0 262H360" stroke="#fff" stroke-width="3" stroke-dasharray="26 18"/>
      <g fill="none" stroke="${EDGE}" stroke-linecap="round" stroke-linejoin="round"><path d="M150 120L130 180L96 214L72 246M136 178L172 210L176 250M156 128L196 150L214 124M156 128L118 146L106 176" stroke-width="30"/></g>
      <g fill="none" stroke="${SKIN}" stroke-linecap="round" stroke-linejoin="round"><path d="M150 120L130 180L96 214L72 246M136 178L172 210L176 250M156 128L196 150L214 124M156 128L118 146L106 176" stroke-width="23"/></g>
      <circle cx="160" cy="86" r="30" fill="${SKIN}" stroke="${EDGE}" stroke-width="4"/><circle cx="170" cy="82" r="3" fill="#6d7c93"/><path d="M168 98Q176 102 182 96" fill="none" stroke="#6d7c93" stroke-width="2.5" stroke-linecap="round"/>
      <g class="puff" fill="#cfe8f7"><circle cx="210" cy="92" r="8"/><circle cx="224" cy="86" r="10"/><circle cx="240" cy="92" r="7"/></g>
      <g transform="translate(-6 -70)"><g class="beat fast">${ORG.heart()}</g></g>
      <g transform="translate(262 150)"><circle r="56" fill="#fff" stroke="#d6334f" stroke-width="5"/><text y="-2" text-anchor="middle" font-size="34" font-weight="800" fill="#d6334f" ${F}>150</text><text y="20" text-anchor="middle" font-size="12" font-weight="600" fill="#1c2533" ${F}>beats a minute</text></g>
      <path d="M30 120h30M20 150h40M34 180h26" stroke="#9bbf8c" stroke-width="4" stroke-linecap="round"/></svg>`,
    hero: () => `<svg viewBox="0 0 560 420" role="img" aria-label="A friendly body outline showing the organs inside, with Nia the tiny explorer in a round pod pointing at the stomach.">
      <rect width="560" height="420" fill="#efeaff"/><circle cx="440" cy="110" r="90" fill="#e2dafc"/><circle cx="90" cy="340" r="70" fill="#e2dafc"/>
      <g transform="translate(150 8) scale(.68)">${body({ layers: ['skel', 'dig', 'circ', 'resp', 'nerv'], label: '' }).replace(/<svg[^>]*>/, '').replace('</svg>', '')}</g>
      <path d="M330 196Q300 200 280 196" stroke="#2bb3a3" stroke-width="3" stroke-dasharray="5 5" fill="none"/>
      <g transform="translate(400 196) scale(1.1)">${nia('wave')}</g>
      <g transform="translate(380 290)"><rect width="150" height="70" rx="14" fill="#fff"/><text x="16" y="30" font-size="15" font-weight="700" fill="#1c2533" ${F}>Hi, I'm Nia!</text><text x="16" y="52" font-size="13" fill="#4a5568" ${F}>Follow your lunch</text></g></svg>`,
    icon: () => `<path d="M0 30C-34 6 -30 -30 -10 -28C-4 -28 0 -22 0 -18C0 -22 4 -28 10 -28C30 -30 34 6 0 30Z" fill="#d6334f"/><path d="M-26 -4H-12L-6 -14L2 8L8 -4H26" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
    logo: () => `<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#e5486a"/><path d="M16 25C6 18 7 8 12.5 8.5C14.5 8.6 16 10.5 16 11.5C16 10.5 17.5 8.6 19.5 8.5C25 8 26 18 16 25Z" fill="#fff"/></svg>`
  };
  window.ART = ART;
})();
