/* Inside the Human Body: artwork.
   The body and organs are picture stickers in img/. The body map uses the pixels of img/body.webp (426 × 804) as its
   coordinates, and each organ sticker is placed in that box, so the same placement works on the map and in the puzzle.
   The skull and ribs, the blood vessels, Nia, the journey scenes and the runner are still drawn in code until they
   have pictures too. */
(() => {
  const S = window.SITE;
  const SKIN = '#e6ecf6', EDGE = '#9aa9bf', F = 'font-family="Lexend,sans-serif"';

  /* ---------- picture stickers on the body ---------- */
  const BW = 426, BH = 804, img = f => `img/${f}.webp`;
  // organ id: [picture, x, y, width, height] in body pixels
  const PIC = {
    brain: ['brain', 138, 16, 120, 110], spine: ['spinal-cord', 110, 172, 200, 400],
    trachea: ['windpipe', 186, 168, 48, 71.5], lungs: ['lungs', 110, 238, 200, 199], heart: ['heart', 196, 320, 74, 96],
    oesophagus: ['mouth-throat', 126, 96, 82, 97.5], liver: ['liver', 104, 412, 130, 84], stomach: ['stomach', 214, 420, 102, 91],
    large: ['intestine-large', 115, 500, 190, 192], small: ['intestine-small', 156.5, 555.7, 101.7, 78.7]
  };
  // tap areas: a browser counts the whole rectangle of a picture as clickable, so each organ gets its own shape
  const HIT = {
    spine: '<rect x="198" y="172" width="24" height="400"/>',
    lungs: '<ellipse cx="160" cy="345" rx="46" ry="92"/><ellipse cx="262" cy="345" rx="46" ry="92"/>',
    large: '<path fill-rule="evenodd" d="M115 505H305V692H115ZM159 558H255V631H159Z"/>',
    small: '<rect x="159" y="558" width="96" height="73"/>'
  };
  // the small intestine is cut from the full intestines picture so it joins the large intestine without a seam
  const pic = id => id === 'small'
    ? `<image href="${img('intestines')}" x="115" y="500" width="190" height="192" clip-path="url(#si-clip)"/>`
    : `<image href="${img(PIC[id][0])}" x="${PIC[id][1]}" y="${PIC[id][2]}" width="${PIC[id][3]}" height="${PIC[id][4]}"/>`;
  const hitG = id => {
    const [, x, y, w, h] = PIC[id];
    return `<g class="hit">${HIT[id] || `<ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${w * .45}" ry="${h * .45}"/>`}</g>`;
  };
  // organs without a picture yet: the old drawing, stretched to this body and trimmed to its shape
  const draw = id => PIC[id] ? pic(id) : `<g mask="url(#body-mask)"><g transform="matrix(1.4 0 0 1.85 0 -26)">${ORG[id]()}</g></g>`;
  const defs = `<defs><clipPath id="si-clip"><rect x="159.2" y="558.3" width="95.4" height="72.5" rx="12"/></clipPath>
    <mask id="body-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="${BW}" height="${BH}" style="mask-type:alpha"><image href="${img('body')}" width="${BW}" height="${BH}"/></mask></defs>`;

  /* ---------- drawings still in code (old 300 × 600 body box) ---------- */
  const ORG = {
    skull: () => `<g fill="none" stroke="#8a96a8" stroke-linecap="round"><circle cx="150" cy="56" r="34" stroke-width="5"/><path d="M128 86Q150 100 172 86" stroke-width="5"/>
      ${[164, 184, 204, 224, 244].map(y => `<path d="M98 ${y + 6}Q150 ${y - 14} 202 ${y + 6}" stroke-width="5"/>`).join('')}
      ${[...Array(19)].map((_, i) => `<rect x="144" y="${112 + i * 14}" width="12" height="9" rx="3" fill="#b4bfcd" stroke="none"/>`).join('')}
      <path d="M100 360Q150 400 200 360" stroke-width="7"/><path d="M84 152L58 298L52 392M216 152L242 298L248 392M120 392L114 480L112 570M180 392L186 480L188 570" stroke-width="5"/></g>`,
    vessels: () => `<g fill="none" stroke-linecap="round" stroke-width="2.6">
      <path d="M156 214Q140 160 150 110Q156 96 150 80M156 214Q120 170 84 162L60 300L52 390M164 214Q190 170 216 162L240 300L248 390M160 240Q146 320 124 392L116 480L114 566M160 240Q160 320 178 392L184 480L186 566" stroke="#d6334f"/>
      <path d="M150 214Q134 160 144 110Q150 96 144 80M150 214Q116 176 92 170L68 300L60 390M170 214Q196 176 210 170L234 300L242 390M154 242Q140 320 116 392L108 480L106 566M166 242Q168 320 186 392L192 480L194 566" stroke="#4c6fd6"/></g>`,
  };
  const BOX = { skull: '50 14 200 300', vessels: '30 70 240 330' };
  const LAYER = { skel: ['skull'], nerv: ['spine', 'brain'], dig: ['oesophagus', 'liver', 'stomach', 'large', 'small'], resp: ['trachea', 'lungs'], circ: ['vessels', 'heart'] };
  // drawing order, back to front, so the heart sits on the lungs and the brain on top
  const Z = ['skull', 'spine', 'vessels', 'oesophagus', 'liver', 'stomach', 'large', 'small', 'trachea', 'lungs', 'heart', 'brain'];
  const ORDER = ['skel', 'nerv', 'dig', 'circ', 'resp'];
  const organName = id => (S.organs.find(o => o.id === id) || {}).name || id;
  const sysOf = id => Object.keys(LAYER).find(s => LAYER[s].includes(id));

  // o: {layers: [system ids], tap: true for buttons, pick: organ id to highlight, crop: viewBox}
  function body(o = {}) {
    const on = o.layers || [];
    const order = ORDER.filter(s => on.includes(s));
    const g = Z.filter(id => on.includes(sysOf(id))).map(id => {
      const d = id === 'heart' ? `<g class="beat">${draw(id)}</g>` : draw(id);
      return o.tap ? `<g class="org${o.pick === id ? ' pick' : ''}" data-organ="${id}" role="button" tabindex="0" aria-label="${organName(id)}" aria-pressed="${o.pick === id}">${d}${PIC[id] ? hitG(id) : ''}</g>` : d;
    }).join('');
    return `<svg class="bodymap" viewBox="${o.crop || `0 0 ${BW} ${BH}`}" role="${o.tap ? 'group' : 'img'}" aria-label="${o.label || 'A body showing ' + (order.length ? order.map(s => S.systems.find(x => x.id === s).name.toLowerCase()).join(', ') + ' system' + (order.length > 1 ? 's' : '') : 'no systems')}">
      ${defs}<image href="${img('body')}" width="${BW}" height="${BH}"/>${g}${o.extra || ''}</svg>`;
  }
  const organCard = id => PIC[id]
    ? `<img src="${img(PIC[id][0])}" class="orgpic${id === 'heart' ? ' beat' : ''}" alt="Picture of the ${organName(id).toLowerCase()}">`
    : `<svg viewBox="${BOX[id]}" class="orgpic" role="img" aria-label="Drawing of the ${organName(id).toLowerCase()}">${ORG[id]()}</svg>`;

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
  // food-journey stops on the body: [x, y, label x, label y, label anchor]
  const marks = [[156, 146, 112, 152, 'end'], [204, 192, 228, 199, 'start'], [262, 466, 288, 472, 'start'], [207, 594, 213, 728, 'middle'], [128, 560, 213, 760, 'middle']];
  const ART = {
    body, organCard, pic, hitG, scene, nia, niaSvg, ORG, BOX, LAYER,
    systemsArt: () => `<div class="sysfig">${body({ layers: ['skel', 'nerv', 'dig', 'circ', 'resp'], label: 'A body with all five systems shown inside' })}
      <ul class="legend">${S.systems.map(s => `<li><i style="background:${s.col}"></i>${s.name}</li>`).join('')}</ul></div>`,
    journeyArt: () => body({ layers: ['dig'], crop: '0 0 426 780', label: 'The digestive system, with the five stops numbered from the mouth to the large intestine',
      extra: `<path d="${marks.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('')}" fill="none" stroke="#1c2533" stroke-width="3" stroke-dasharray="6 6"/>
        ${marks.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="15" fill="#1c2533" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="17" font-weight="700" fill="#fff" ${F}>${i + 1}</text>`).join('')}
        ${['Mouth', 'Food pipe', 'Stomach', 'Small intestine', 'Large intestine'].map((t, i) => { const [, , lx, ly, a] = marks[i]; return `<text x="${lx}" y="${ly}" text-anchor="${a}" font-size="19" font-weight="700" fill="#1c2533" stroke="#fff" stroke-width="6" stroke-linejoin="round" paint-order="stroke" ${F}>${i + 1}. ${t}</text>`; }).join('')}` }),
    heartLungs: () => `<svg viewBox="0 0 360 300" role="img" aria-label="Lungs and heart. Oxygen goes in through the windpipe to the lungs, into the blood, and the heart pumps it to the body. Carbon dioxide comes back and is breathed out.">
      <rect width="360" height="300" rx="16" fill="#eef6fb"/>
      <image href="${img('lungs')}" x="95" y="58" width="172" height="171"/><image href="${img('heart')}" x="170" y="118" width="64" height="83" class="beat"/>
      <path d="M192 12V50" stroke="#3a9fd6" stroke-width="5" stroke-linecap="round" marker-end="url(#ah)"/><defs><marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#3a9fd6"/></marker>
        <marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#d6334f"/></marker><marker id="ag" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#6d7c93"/></marker></defs>
      <text x="202" y="30" font-size="14" font-weight="700" fill="#1f6fa3" ${F}>Oxygen in</text>
      <path d="M170 50V16" stroke="#6d7c93" stroke-width="5" stroke-linecap="round" marker-end="url(#ag)"/><text x="10" y="36" font-size="13" font-weight="700" fill="#4a5568" ${F}>Carbon dioxide out</text>
      <path d="M238 182Q300 196 318 132" fill="none" stroke="#d6334f" stroke-width="5" stroke-linecap="round" marker-end="url(#ar)"/>
      <text x="168" y="262" font-size="13" font-weight="700" fill="#a51d38" ${F}>Heart pumps blood,</text><text x="168" y="280" font-size="13" font-weight="700" fill="#a51d38" ${F}>with oxygen, to the body</text></svg>`,
    runner: () => `<svg viewBox="0 0 360 300" role="img" aria-label="A runner. Their heart beats fast and they breathe hard. A meter reads about 150 beats a minute.">
      <rect width="360" height="300" rx="16" fill="#eef7ee"/><rect y="250" width="360" height="50" fill="#c4e3b8"/><path d="M0 262H360" stroke="#fff" stroke-width="3" stroke-dasharray="26 18"/>
      <g fill="none" stroke="${EDGE}" stroke-linecap="round" stroke-linejoin="round"><path d="M150 120L130 180L96 214L72 246M136 178L172 210L176 250M156 128L196 150L214 124M156 128L118 146L106 176" stroke-width="30"/></g>
      <g fill="none" stroke="${SKIN}" stroke-linecap="round" stroke-linejoin="round"><path d="M150 120L130 180L96 214L72 246M136 178L172 210L176 250M156 128L196 150L214 124M156 128L118 146L106 176" stroke-width="23"/></g>
      <circle cx="160" cy="86" r="30" fill="${SKIN}" stroke="${EDGE}" stroke-width="4"/><circle cx="170" cy="82" r="3" fill="#6d7c93"/><path d="M168 98Q176 102 182 96" fill="none" stroke="#6d7c93" stroke-width="2.5" stroke-linecap="round"/>
      <g class="puff" fill="#cfe8f7"><circle cx="210" cy="92" r="8"/><circle cx="224" cy="86" r="10"/><circle cx="240" cy="92" r="7"/></g>
      <image href="${img('heart')}" x="130" y="124" width="50" height="65" class="beat fast"/>
      <g transform="translate(262 150)"><circle r="56" fill="#fff" stroke="#d6334f" stroke-width="5"/><text y="-2" text-anchor="middle" font-size="34" font-weight="800" fill="#d6334f" ${F}>150</text><text y="20" text-anchor="middle" font-size="12" font-weight="600" fill="#1c2533" ${F}>beats a minute</text></g>
      <path d="M30 120h30M20 150h40M34 180h26" stroke="#9bbf8c" stroke-width="4" stroke-linecap="round"/></svg>`,
    hero: () => `<svg viewBox="0 0 560 420" role="img" aria-label="A body showing the organs inside, with Nia the tiny explorer in a round pod pointing at the stomach.">
      <rect width="560" height="420" fill="#efeaff"/><circle cx="440" cy="110" r="90" fill="#e2dafc"/><circle cx="90" cy="340" r="70" fill="#e2dafc"/>
      <g transform="translate(150 9) scale(.5)">${body({ layers: ['skel', 'dig', 'circ', 'resp', 'nerv'], label: '' }).replace(/<svg[^>]*>/, '').replace('</svg>', '')}</g>
      <path d="M330 196Q300 200 280 196" stroke="#2bb3a3" stroke-width="3" stroke-dasharray="5 5" fill="none"/>
      <g transform="translate(400 196) scale(1.1)">${nia('wave')}</g>
      <g transform="translate(380 290)"><rect width="150" height="70" rx="14" fill="#fff"/><text x="16" y="30" font-size="15" font-weight="700" fill="#1c2533" ${F}>Hi, I'm Nia!</text><text x="16" y="52" font-size="13" fill="#4a5568" ${F}>Follow your lunch</text></g></svg>`,
    icon: () => `<image href="${img('heart')}" x="-36" y="-47" width="72" height="93"/>`,
    logo: () => `<img src="${img('heart')}" width="25" height="32" alt="">`
  };
  window.ART = ART;
})();
