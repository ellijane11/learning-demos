/* Indus Valley Time Travel: original artwork drawn in code.
   Imagined scenes of the past carry the label "Artist's idea, based on evidence". */
(() => {
  const S = window.SITE;
  const F = 'font-family="Lexend,sans-serif"', INK = '#3a2414', BR = '#c4693e', BR2 = '#a9532d', MORT = '#e6c9a4';
  let uid = 0;
  const label = (W, H) => `<g class="artlab"><rect x="10" y="${H - 34}" width="250" height="24" rx="12" fill="#2b1a0f" fill-opacity=".78"/><text x="135" y="${H - 17}" text-anchor="middle" font-size="12.5" font-weight="600" fill="#fff" ${F}>${S.artist}</text></g>`;
  const brickPat = (id, s = 1, c1 = BR, c2 = BR2) => `<pattern id="${id}" width="${24 * s}" height="${12 * s}" patternUnits="userSpaceOnUse"><rect width="${24 * s}" height="${12 * s}" fill="${MORT}"/>
    <rect x="${.8 * s}" y="${.8 * s}" width="${22.4 * s}" height="${4.6 * s}" fill="${c1}"/><rect x="${-11.2 * s}" y="${6.8 * s}" width="${22.4 * s}" height="${4.6 * s}" fill="${c2}"/><rect x="${12.8 * s}" y="${6.8 * s}" width="${22.4 * s}" height="${4.6 * s}" fill="${c2}"/></pattern>`;
  const person = (x, y, s = 1, cloth = '#f2e6cf', skin = '#9a6440', pot = false) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-46" r="7" fill="${skin}"/><path d="M-8 -38H8L11 -6H-11Z" fill="${cloth}"/><path d="M-6 -6V12M6 -6V12" stroke="${skin}" stroke-width="4" stroke-linecap="round"/>
    ${pot ? `<ellipse cx="0" cy="-58" rx="8" ry="6" fill="#b5502a"/><path d="M-6 -36L-9 -54M6 -36L9 -54" stroke="${skin}" stroke-width="3.5" stroke-linecap="round"/>` : `<path d="M-8 -34L-12 -14M8 -34L12 -14" stroke="${skin}" stroke-width="3.5" stroke-linecap="round"/>`}</g>`;

  /* ---------- Dr Kavya, the archaeologist ---------- */
  const kavya = (pose = 'wave') => `<g class="kavya">
    <path d="M-20 40H20L24 92H-24Z" fill="#7c6a4a"/><path d="M-26 0Q0 -8 26 0L22 44H-22Z" fill="#c9b17a"/><path d="M-6 0L0 12L6 0" fill="#f6efe0"/>
    <rect x="-20" y="14" width="10" height="10" rx="2" fill="#b39a62"/><rect x="10" y="14" width="10" height="10" rx="2" fill="#b39a62"/>
    <circle cy="-22" r="18" fill="#8d5a3b"/><path d="M-18 -26Q-16 -44 0 -42Q16 -44 18 -26Q12 -36 0 -34Q-12 -36 -18 -26Z" fill="#2b1a12"/><circle cx="14" cy="-34" r="7" fill="#2b1a12"/>
    <circle cx="-7" cy="-22" r="5.5" fill="none" stroke="#2b1a12" stroke-width="1.8"/><circle cx="7" cy="-22" r="5.5" fill="none" stroke="#2b1a12" stroke-width="1.8"/><path d="M-1.5 -22H1.5" stroke="#2b1a12" stroke-width="1.8"/>
    <circle cx="-7" cy="-22" r="1.8" fill="#2b1a12"/><circle cx="7" cy="-22" r="1.8" fill="#2b1a12"/><path d="M-6 -12Q0 -7 6 -12" fill="none" stroke="#2b1a12" stroke-width="2" stroke-linecap="round"/>
    <ellipse cy="-40" rx="32" ry="7" fill="#d8b56a"/><path d="M-18 -40Q-16 -58 0 -58Q16 -58 18 -40Z" fill="#e2c27c"/><path d="M-18 -44H18" stroke="#9c7b3a" stroke-width="3"/>
    <path d="M-24 4Q-36 24 -30 42" fill="none" stroke="#c9b17a" stroke-width="10" stroke-linecap="round"/>
    ${pose === 'wave' ? '<g class="wave"><path d="M24 4Q40 -6 40 -28" fill="none" stroke="#c9b17a" stroke-width="10" stroke-linecap="round"/><circle cx="40" cy="-32" r="6" fill="#8d5a3b"/></g>'
      : '<path d="M24 4Q38 18 30 36" fill="none" stroke="#c9b17a" stroke-width="10" stroke-linecap="round"/><circle cx="30" cy="38" r="6" fill="#8d5a3b"/><path d="M30 40L38 60" stroke="#7a4f2c" stroke-width="4" stroke-linecap="round"/><path d="M34 58l8 10l4 -4z" fill="#e0c088"/>'}</g>`;
  const kavyaSvg = (w = 90, pose) => `<svg viewBox="-50 -64 100 160" width="${w}" height="${w * 1.6}" class="kavyasvg" role="img" aria-label="Dr Kavya, the archaeologist">${kavya(pose)}</svg>`;

  /* ---------- scenes of the city: always labelled as an artist's idea ---------- */
  const scene = (inner, alt, defs = '') => `<svg viewBox="0 0 480 300" class="scene" role="img" aria-label="${alt} ${S.artist}."><defs>${defs}</defs>${inner}${label(480, 300)}</svg>`;
  const SC = {
    street: () => { const id = 'bs' + uid++; return scene(`<rect width="480" height="300" fill="#f6d9a8"/><circle cx="400" cy="50" r="24" fill="#fff1c1"/>
      <polygon points="0,30 214,120 214,190 0,300" fill="url(#${id})"/><polygon points="480,30 266,120 266,190 480,300" fill="url(#${id})"/>
      <polygon points="0,30 214,120 266,120 480,30" fill="#f6d9a8"/><path d="M0 30L214 120M480 30L266 120" stroke="#8a4524" stroke-width="3"/>
      <polygon points="214,190 266,190 480,300 0,300" fill="#d9b68a"/>
      <polygon points="40,280 200,192 210,192 60,288" fill="#8f7a64"/><polygon points="440,280 280,192 270,192 420,288" fill="#8f7a64"/>
      ${[0, 1, 2, 3, 4, 5].map(i => { const t = i / 6; return `<line x1="${40 + 160 * t}" y1="${280 - 88 * t}" x2="${60 + 150 * t}" y2="${288 - 96 * t}" stroke="#6b5a48" stroke-width="2"/><line x1="${440 - 160 * t}" y1="${280 - 88 * t}" x2="${420 - 150 * t}" y2="${288 - 96 * t}" stroke="#6b5a48" stroke-width="2"/>`; }).join('')}
      <polygon points="120,200 150,186 150,236 120,254" fill="#5b3a22"/><polygon points="360,200 330,186 330,236 360,254" fill="#5b3a22"/>
      ${person(250, 250, 1.1, '#f2e6cf', '#8d5a3b', true)}${person(205, 214, .7, '#d9c7a0', '#9a6440')}${person(300, 222, .75, '#efe2c4', '#7a4f33')}
      <text x="300" y="296" font-size="12" font-weight="700" fill="#3a2414" ${F}>covered drains along the street</text>`, 'A wide, straight brick street with covered drains along both edges and people walking.', brickPat(id, 1.2)); },
    house: () => { const id = 'bh' + uid++; return scene(`<rect width="480" height="300" fill="#f6d9a8"/>
      <rect x="40" y="50" width="400" height="230" fill="url(#${id})"/><rect x="56" y="66" width="368" height="198" fill="#ead2ad"/>
      <rect x="170" y="110" width="140" height="110" fill="#f3e2c3" stroke="#a9532d" stroke-width="4"/><text x="240" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}" ${F}>courtyard</text>
      <path d="M56 160H170M310 160H424M170 66V110M310 66V110M170 220V264M310 220V264" stroke="#a9532d" stroke-width="8"/>
      <g transform="translate(110 110)"><circle r="22" fill="#a9532d"/><circle r="14" fill="#2c5f73"/><path d="M-26 -30H26M0 -30V-6" stroke="#6b4a2a" stroke-width="4"/></g><text x="110" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}" ${F}>well</text>
      <rect x="330" y="80" width="80" height="66" fill="#d8c3a0" stroke="#8a4524" stroke-width="2"/><path d="M336 140L404 120" stroke="#6b5a48" stroke-width="2" stroke-dasharray="4 3"/><circle cx="400" cy="138" r="5" fill="#3a2414"/>
      <path d="M400 138Q430 160 446 230" fill="none" stroke="#6b5a48" stroke-width="4" stroke-dasharray="6 4"/><text x="370" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}" ${F}>bathroom</text>
      ${[0, 1, 2, 3, 4].map(i => `<rect x="${330 + i * 14}" y="${250 - i * 12}" width="14" height="${12 + i * 12}" fill="#c9a77a" stroke="#8a4524"/>`).join('')}<text x="360" y="200" font-size="12" font-weight="700" fill="${INK}" ${F}>stairs</text>
      <rect x="440" y="230" width="40" height="14" fill="#8f7a64"/><text x="452" y="262" font-size="11" fill="${INK}" ${F}>drain</text>
      ${person(220, 200, .9, '#f2e6cf', '#8d5a3b')}${person(262, 205, .7, '#e7c9a0', '#7a4f33')}<g transform="translate(244 206)"><ellipse rx="12" ry="9" fill="#b5502a"/></g>`, 'A house cut away to show rooms around a courtyard, a well, a bathroom with a drain and stairs to the roof.', brickPat(id, .9)); },
    bath: () => { const id = 'bb' + uid++; return scene(`<rect width="480" height="300" fill="#f3d4a2"/>
      <polygon points="20,250 120,90 360,90 460,250" fill="url(#${id})"/>
      <polygon points="90,226 160,120 320,120 390,226" fill="#3f8fa8"/><polygon points="90,226 160,120 320,120 390,226" fill="url(#wv${id})" opacity=".5"/>
      ${[0, 1, 2, 3, 4].map(i => `<polygon points="${150 + i * 4},${124 + i * 0} ${170 + i * 4},${124} ${166 + i * 4},${132 + i * 6} ${146 + i * 4},${132 + i * 6}" fill="#c99b6a"/>`).join('')}
      <path d="M200 120h80v6h-80zM206 126h68v6h-68zM212 132h56v6h-56z" fill="#c99b6a"/><path d="M150 226h180v-6H150zM158 220h164v-6H158zM166 214h148v-6H166z" fill="#c99b6a"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${126 + i * 38}" y="66" width="10" height="28" fill="#b05a32"/>`).join('')}<rect x="110" y="58" width="260" height="10" fill="#8a4524"/>
      ${person(400, 240, .9, '#f2e6cf', '#8d5a3b')}${person(80, 244, .85, '#efe2c4', '#9a6440')}
      <text x="240" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="${INK}" ${F}>about 12 m long, 7 m wide, steps at each end</text>`,
      'The Great Bath: a large rectangular brick pool with steps at both ends, surrounded by a brick walkway.',
      `${brickPat(id, .9)}<pattern id="wv${id}" width="40" height="10" patternUnits="userSpaceOnUse"><path d="M0 5q10 -5 20 0t20 0" fill="none" stroke="#fff" stroke-width="1.5"/></pattern>`); },
    beads: () => scene(`<rect width="480" height="300" fill="#efd3a6"/><rect y="210" width="480" height="90" fill="#d9b68a"/>
      <g transform="translate(380 190)"><path d="M-50 20Q-50 -50 0 -60Q50 -50 50 20Z" fill="#a9532d"/><path d="M-20 20Q-20 -10 0 -14Q20 -10 20 20Z" fill="#3a1d10"/><path d="M-10 10q4 -16 10 -20q6 6 8 20z" fill="#ff8a2a" class="flame"/></g>
      <g transform="translate(180 220)"><circle cy="-62" r="12" fill="#8d5a3b"/><path d="M-16 -50H16L20 -10H-20Z" fill="#f2e6cf"/><path d="M-20 -10H34V2H-20Z" fill="#f2e6cf"/>
        <path d="M16 -40L52 -30" stroke="#8d5a3b" stroke-width="5" stroke-linecap="round"/><path d="M52 -30L60 -6" stroke="#6b4a2a" stroke-width="3"/><path d="M30 -46Q60 -40 80 -46" fill="none" stroke="#6b4a2a" stroke-width="3"/><path d="M30 -46V-36M80 -46V-36" stroke="#6b4a2a" stroke-width="3"/>
        <rect x="52" y="-8" width="22" height="8" rx="4" fill="#c2412b"/></g>
      <rect x="60" y="236" width="150" height="40" rx="6" fill="#f6efe0"/>${[...Array(8)].map((_, i) => `<ellipse cx="${76 + i * 17}" cy="256" rx="7" ry="4" fill="${i % 3 ? '#c2412b' : '#e0703a'}"/>`).join('')}
      <text x="240" y="40" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}" ${F}>Heating and drilling carnelian beads</text>`, 'A craftworker drills a red carnelian bead with a bow drill, beside a small fire for heating stones.'),
    market: () => scene(`<rect width="480" height="300" fill="#f6d9a8"/><rect y="200" width="480" height="100" fill="#d9b68a"/>
      <rect x="60" y="150" width="240" height="60" fill="#8a5a33"/><path d="M50 150L80 90H280L310 150Z" fill="#c4693e"/>
      <g transform="translate(150 150)"><path d="M0 -50V0M-36 -40H36" stroke="#6b4a2a" stroke-width="3"/><path d="M-36 -40L-46 -20H-26ZM36 -40L26 -20H46Z" fill="none" stroke="#6b4a2a" stroke-width="2"/>
        <path d="M-48 -20Q-36 -10 -24 -20Z" fill="#b5893e"/><path d="M24 -20Q36 -10 48 -20Z" fill="#b5893e"/><rect x="-42" y="-30" width="10" height="10" fill="#d8d0c4"/></g>
      ${[0, 1, 2, 3].map(i => `<rect x="${206 + i * 16 - i}" y="${138 - i * 3}" width="${12 - i * 2}" height="${12 - i * 2}" fill="#d8d0c4" stroke="#8a7f70"/>`).join('')}
      <g transform="translate(110 186)"><rect x="-14" y="-14" width="28" height="28" rx="3" fill="#e8dcc0" stroke="#8a6a3a" stroke-width="2"/><path d="M-8 4q4 -8 8 -6q6 0 8 6" fill="none" stroke="#8a6a3a" stroke-width="2"/></g>
      ${[0, 1, 2].map(i => `<g transform="translate(${340 + i * 40} 230)"><path d="M-16 0Q-20 -40 0 -42Q20 -40 16 0Z" fill="#b5502a"/><path d="M-12 -24H12" stroke="#2b1a0f" stroke-width="2"/></g>`).join('')}
      ${person(240, 270, 1, '#f2e6cf', '#8d5a3b')}${person(400, 276, 1, '#e7c9a0', '#7a4f33')}
      <text x="180" y="120" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" ${F}>weights and a balance</text>`, 'A market stall with a balance scale, cube-shaped stone weights, a seal and pots.')
  };

  /* ---------- finds, each in a 100 × 100 box centred on 0,0 ---------- */
  const FIND = {
    seal: () => `<rect x="-34" y="-34" width="68" height="68" rx="6" fill="#e8dcc0" stroke="#8a6a3a" stroke-width="3"/><g transform="translate(0 10) scale(.5)">${ANIMAL.unicorn('#8a6a3a')}</g>${[0, 1, 2, 3].map(i => `<g transform="translate(${-24 + i * 16} -24) scale(.5)">${SIGN[[0, 3, 1, 9][i]]('#8a6a3a')}</g>`).join('')}`,
    beads: () => `<path d="M-40 -16Q0 30 40 -16" fill="none" stroke="#7a5a3a" stroke-width="1.5"/>${[...Array(7)].map((_, i) => { const t = (i + .5) / 7, x = -40 + 80 * t, y = -16 + 4 * 46 * t * (1 - t); return `<ellipse cx="${x}" cy="${y}" rx="7" ry="4.5" transform="rotate(${(t - .5) * -70} ${x} ${y})" fill="${i % 2 ? '#c2412b' : '#e0703a'}"/>`; }).join('')}`,
    cart: () => `<path d="M-34 -8H30L26 10H-30Z" fill="#c4693e" stroke="#8a4524" stroke-width="2"/><path d="M30 0H44" stroke="#8a4524" stroke-width="4"/><circle cx="-18" cy="16" r="11" fill="#b05a32" stroke="#8a4524" stroke-width="2"/><circle cx="16" cy="16" r="11" fill="#b05a32" stroke="#8a4524" stroke-width="2"/><circle cx="-18" cy="16" r="3" fill="#5b3a22"/><circle cx="16" cy="16" r="3" fill="#5b3a22"/>`,
    weight: () => `<path d="M-18 -8L-4 -20H26L12 -8Z" fill="#efe7da"/><path d="M12 -8L26 -20V10L12 22Z" fill="#b9ada0"/><rect x="-18" y="-8" width="30" height="30" fill="#d8d0c4"/>`,
    pot: () => `<path d="M-16 -36H16L14 -28Q34 -14 30 10Q26 34 0 36Q-26 34 -30 10Q-34 -14 -14 -28Z" fill="#c4693e" stroke="#8a4524" stroke-width="2"/><path d="M-28 -6Q0 2 28 -6M-29 8Q0 16 29 8" fill="none" stroke="#2b1a0f" stroke-width="3"/><path d="M-20 0l6 -4l6 4l6 -4l6 4l6 -4l6 4" fill="none" stroke="#2b1a0f" stroke-width="2"/>`,
    dancer: () => `<g fill="#6e5636"><circle cx="0" cy="-34" r="7"/><path d="M-3 -27H3L4 4L8 38H3L0 10L-3 38H-8L-4 4Z"/><path d="M2 -24L16 -6L12 2M-2 -24L-8 -4L-2 8" fill="none" stroke="#6e5636" stroke-width="3.5" stroke-linecap="round"/></g>
      ${[0, 1, 2, 3, 4].map(i => `<line x1="${-7 + i * .6}" x2="${-3 + i * .6}" y1="${-14 + i * 4}" y2="${-14 + i * 4}" stroke="#c9a86a" stroke-width="1.6"/>`).join('')}`,
    bangle: () => `<ellipse rx="30" ry="22" fill="none" stroke="#f3eee4" stroke-width="10"/><ellipse rx="30" ry="22" fill="none" stroke="#c9bfae" stroke-width="1.5"/><path d="M-20 -14l4 4M0 -22v6M20 -14l-4 4" stroke="#c9bfae" stroke-width="2"/>`,
    bull: () => `<path d="M-32 0Q-30 -18 -8 -18Q-2 -30 8 -22Q22 -22 26 -12L38 -16L34 -4Q30 6 24 6L22 22H16L14 8H-18L-20 22H-26L-26 8Q-34 6 -32 0Z" fill="#c4693e" stroke="#8a4524" stroke-width="2"/><path d="M30 -16Q34 -28 28 -30M36 -14Q44 -24 40 -30" fill="none" stroke="#8a4524" stroke-width="2.5"/>`
  };
  const find = (id, w = 80) => `<svg viewBox="-50 -50 100 100" width="${w}" height="${w}" class="findsvg" role="img" aria-label="${(S.finds.find(f => f.id === id) || {}).name}">${FIND[id]()}</svg>`;

  /* ---------- seal animals (side view, about 100 × 60) and simplified signs (20 × 24) ---------- */
  const ANIMAL = {
    unicorn: c => `<path d="M-40 6Q-42 -16 -18 -18H14Q22 -22 28 -18L44 -36L32 -12Q36 -4 30 2L26 22H20L18 8H-20L-22 22H-28L-30 8Q-40 10 -40 6Z" fill="${c}"/><path d="M-6 22V30M-14 30H2" stroke="${c}" stroke-width="3"/>`,
    bull: c => `<path d="M-40 4Q-40 -14 -16 -16Q-10 -30 4 -20Q20 -20 26 -10L40 -12L36 0Q30 8 24 8L22 24H16L14 10H-20L-22 24H-28L-30 10Q-40 10 -40 4Z" fill="${c}"/><path d="M30 -10Q34 -30 22 -34M36 -10Q46 -28 38 -36" fill="none" stroke="${c}" stroke-width="4"/>`,
    elephant: c => `<path d="M-38 10Q-42 -22 -6 -24Q24 -26 30 -8Q40 -4 40 12Q40 26 34 30Q32 18 30 8L28 26H20L18 12H-16L-18 26H-26L-28 12Q-38 18 -38 10Z" fill="${c}"/><path d="M18 -22Q8 -10 16 0" fill="none" stroke="#00000033" stroke-width="2"/>`,
    rhino: c => `<path d="M-40 6Q-40 -18 -10 -20Q20 -22 28 -8L38 -8L42 -22L44 -6Q44 6 34 8L30 24H22L20 10H-18L-20 24H-28L-30 10Q-40 12 -40 6Z" fill="${c}"/><path d="M-30 -6Q-20 -2 -10 -8M0 -10Q10 -4 18 -10" fill="none" stroke="#00000033" stroke-width="2"/>`,
    tiger: c => `<path d="M-42 -6Q-50 -16 -44 -22Q-40 -10 -34 -10Q-30 -18 -6 -16H18Q24 -24 32 -20L36 -26L38 -18Q44 -12 40 -4L30 0L28 22H22L20 4H-18L-22 22H-28L-30 2Q-36 0 -42 -6Z" fill="${c}"/><path d="M-20 -14v12M-8 -16v14M4 -16v14M16 -14v10" stroke="#00000033" stroke-width="2.5"/>`
  };
  const SIGNP = ['M4 2h12M6 2v4q-4 4 0 14h8q4-10 0-14V2', 'M2 12q8-10 16 0q-8 10-16 0M18 12l2-5v10z', 'M10 4a2.5 2.5 0 1 0 0.1 0M10 7v8M4 10h12M10 15l-5 7M10 15l5 7', 'M7 3v18M13 3v18', 'M5 3v18M10 3v18M15 3v18',
    'M10 3a9 9 0 1 0 0.1 0M10 3v18M1 12h18', 'M3 5h14M5 5v14M9 5v14M13 5v14M17 5v14', 'M10 22V3M4 9l6-6 6 6', 'M4 3v10a6 6 0 0 0 12 0V3', 'M10 2l7 10-7 10-7-10z', 'M6 3q-4 9 0 18M14 3q4 9 0 18', 'M10 22V9M10 9L4 3M10 9l6-6M10 15l-5-4M10 15l5-4'];
  const SIGN = SIGNP.map(d => (c = INK) => `<path d="${d}" transform="translate(-10 -12)" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`);
  const sign = (i, w = 34) => `<svg viewBox="-12 -14 24 28" width="${w}" height="${w * 1.17}" aria-hidden="true">${SIGN[i]('currentColor')}</svg>`;
  // a seal (carved) or its impression (mirrored, raised); signs run along the top
  function seal(animal, signs, o = {}) {
    const imp = o.impression, c = imp ? '#7a4a2a' : '#6e5636', bg = imp ? '#d79b6a' : '#e8dcc0';
    const n = signs.length, sw = Math.min(26, 150 / Math.max(1, n));
    const inner = `${signs.map((s, i) => `<g transform="translate(${-((n - 1) * sw) / 2 + i * sw} -50) scale(${sw / 22})">${SIGN[s](c)}</g>`).join('')}<g transform="translate(0 22) scale(1.35)">${ANIMAL[animal](c)}</g>`;
    return `<svg viewBox="-90 -90 180 180" class="seal${imp ? ' imp' : ''}" role="img" aria-label="${imp ? 'Clay impression' : 'Seal'} showing a ${(S.animals.find(a => a.id === animal) || {}).name.toLowerCase()} and ${n} sign${n === 1 ? '' : 's'}${imp ? ', printed the other way round' : ''}.">
      <rect x="-82" y="-82" width="164" height="164" rx="${imp ? 26 : 12}" fill="${bg}" stroke="${imp ? '#a9683d' : '#8a6a3a'}" stroke-width="5"/>
      ${imp ? `<g transform="scale(-1 1)">${inner}</g>` : inner}</svg>`;
  }

  /* ---------- simplified river map ---------- */
  const PX = (lon, lat) => [((lon - 65.6) * 36).toFixed(1), ((34.4 - lat) * 36).toFixed(1)];
  const line = pts => pts.map(([a, b], i) => (i ? 'L' : 'M') + PX(a, b).join(' ')).join('');
  const SEA = [[64, 25.3], [66.5, 25.4], [67.3, 24.6], [67.5, 23.8], [68.5, 23.5], [69.6, 22.9], [70.3, 22.8], [69.4, 22.4], [68.95, 22.3], [69.6, 21.6], [70.4, 20.95], [71.5, 20.7], [72.1, 21.3], [72.6, 22.2], [72.9, 21.6], [72.85, 20], [64, 20]];
  function riverMap(o = {}) {
    const pins = S.cities.map(c => {
      const [x, y] = PX(c.lon, c.lat), on = o.pick === c.id, lx = c.id === 'kalibangan' ? -8 : 12, anchor = c.id === 'kalibangan' ? 'end' : 'start';
      const g = `<circle cx="${x}" cy="${y}" r="${on ? 11 : 8}" fill="${on ? '#b5502a' : '#fff'}" stroke="#b5502a" stroke-width="4"/><text x="${+x + lx}" y="${+y + (c.id === 'rakhigarhi' ? 18 : -10)}" text-anchor="${anchor}" font-size="15" font-weight="700" fill="${INK}" ${F} stroke="#f3e6cc" stroke-width="4" paint-order="stroke">${c.name}</text>`;
      return o.tap ? `<g class="pin" data-city="${c.id}" role="button" tabindex="0" aria-label="${c.name}" aria-pressed="${on}"><circle cx="${x}" cy="${y}" r="22" fill="transparent"/>${g}</g>` : g;
    }).join('');
    return `<svg viewBox="0 0 480 480" class="rmap" role="${o.tap ? 'group' : 'img'}" aria-label="Simplified map of the Indus region showing the Indus, Ravi and Sutlej rivers, the dried-up Ghaggar-Hakra river, the Arabian Sea and six cities: ${S.cities.map(c => c.name).join(', ')}.">
      <rect width="480" height="480" rx="16" fill="#f3e6cc"/>
      <path d="${line(SEA)}Z" fill="#a9d3e6"/><path d="${line([[68.6, 24.4], [70, 24.6], [71.4, 24.2], [71.2, 23.6], [69.8, 23.5], [68.6, 23.8]])}Z" fill="#ece6d6" stroke="#cfc4ac" stroke-dasharray="4 4"/>
      <g fill="none" stroke="#3b8fb8" stroke-linecap="round" stroke-linejoin="round">
        <path d="${line([[74.8, 35.6], [72.6, 34], [72, 33], [71.4, 31], [70.6, 29.2], [69.6, 28.3], [68.3, 27.3], [67.9, 25.6], [67.4, 24.4]])}" stroke-width="5"/>
        <path d="${line([[76.6, 32.6], [75, 31.6], [73.6, 31], [72.9, 30.7], [72, 30.6], [71.4, 30.3]])}" stroke-width="3"/>
        <path d="${line([[77.3, 31.4], [75.6, 31.1], [74.4, 30.6], [73.2, 30], [71.6, 29.3], [71, 29.1]])}" stroke-width="3"/>
        <path d="${line([[76.9, 30.6], [75.6, 29.7], [74.3, 29.5], [73.2, 29], [72, 28.4], [70.8, 27.7]])}" stroke-width="3" stroke-dasharray="6 6" stroke="#8fb9cc"/></g>
      <text x="${PX(68.4, 28)[0]}" y="${PX(68.4, 28)[1]}" font-size="16" font-style="italic" font-weight="700" fill="#2c6f91" ${F} transform="rotate(-62 ${PX(68.4, 28).join(' ')})">Indus</text>
      <text x="${PX(74.6, 31.9)[0]}" y="${PX(74.6, 31.9)[1]}" font-size="13" font-style="italic" fill="#2c6f91" ${F}>Ravi</text><text x="${PX(75.4, 31.2)[0]}" y="${PX(75.4, 30.6)[1]}" font-size="13" font-style="italic" fill="#2c6f91" ${F}>Sutlej</text>
      <text x="${PX(72.2, 28.0)[0]}" y="${PX(72.2, 28.0)[1]}" font-size="12" font-style="italic" fill="#5f8fa6" ${F}>Ghaggar-Hakra (now mostly dry)</text>
      <text x="40" y="${PX(0, 21.5)[1]}" font-size="16" font-style="italic" fill="#2c6f91" ${F}>Arabian Sea</text><text x="${PX(69.5, 24.6)[0]}" y="${PX(69.5, 24.9)[1]}" font-size="11" fill="#8a7d64" ${F}>Rann of Kutch</text>
      ${pins}<text x="470" y="470" text-anchor="end" font-size="11" fill="#8a7d64" ${F}>Simplified map. Today: Pakistan and north-west India.</text></svg>`;
  }

  window.ART = {
    SC, FIND, find, ANIMAL, SIGN, sign, seal, riverMap, kavya, kavyaSvg,
    walkScene: id => SC[id](),
    mapArt: () => riverMap(),
    streetArt: () => SC.street(),
    sealArt: () => `<div class="sealpair">${seal('unicorn', [0, 3, 1, 9, 6])}${seal('unicorn', [0, 3, 1, 9, 6], { impression: true })}</div><div class="cappair"><span>Seal, carved in stone</span><span>Clay impression, printed the other way round</span></div>`,
    digArt: () => `<svg viewBox="0 0 480 300" role="img" aria-label="Dr Kavya brushes soil away from a seal in a dig trench. The soil layers get older the deeper they go.">
      <rect width="480" height="300" fill="#fbf1de"/><rect x="40" y="90" width="400" height="190" fill="#c9a274"/>
      ${[['#b88c5d', 90, 'newest'], ['#a67a4c', 140, ''], ['#93683e', 190, ''], ['#7e5732', 240, 'oldest']].map(([c, y, t]) => `<rect x="40" y="${y}" width="400" height="50" fill="${c}"/>${t ? `<text x="430" y="${y + 30}" text-anchor="end" font-size="12" font-weight="700" fill="#fff" ${F}>${t}</text>` : ''}`).join('')}
      <path d="M40 90H440" stroke="#f3e6cc" stroke-width="2"/>${[1, 2, 3, 4, 5, 6, 7].map(i => `<line x1="${40 + i * 50}" x2="${40 + i * 50}" y1="84" y2="280" stroke="#fff" stroke-opacity=".6" stroke-width="1.5"/>`).join('')}
      <g transform="translate(230 214) rotate(-8) scale(.5)">${FIND.seal()}</g><g transform="translate(150 166) scale(.4)">${FIND.pot()}</g>
      <g transform="translate(330 124) scale(.7)">${kavya('brush')}</g>
      <text x="40" y="60" font-size="15" font-weight="700" fill="${INK}" ${F}>Deeper layers are usually older</text></svg>`,
    hero: () => `<svg viewBox="0 0 560 420" role="img" aria-label="Dr Kavya the archaeologist waves in front of a brick street in an Indus city. ${S.artist}.">
      ${SC.street().replace(/^<svg[^>]*>/, '<svg x="0" y="0" width="560" height="350" viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice">').replace(/<text[^>]*>covered drains along the street<\/text>/, '')}
      <rect y="340" width="560" height="80" fill="#e8cfa4"/><g transform="translate(470 300) scale(1.1)">${kavya('wave')}</g>
      <g transform="translate(70 386) scale(.55)">${FIND.seal()}</g><g transform="translate(130 388) scale(.5)">${FIND.pot()}</g><g transform="translate(196 392) scale(.5)">${FIND.cart()}</g></svg>`,
    icon: () => `<rect x="-30" y="-30" width="60" height="60" rx="6" fill="#e8dcc0" stroke="#8a6a3a" stroke-width="4"/><g transform="translate(0 8) scale(.45)">${ANIMAL.unicorn('#8a6a3a')}</g><g transform="translate(-12 -18) scale(.45)">${SIGN[0]('#8a6a3a')}</g><g transform="translate(4 -18) scale(.45)">${SIGN[3]('#8a6a3a')}</g>`,
    logo: () => `<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><rect width="32" height="32" rx="7" fill="#b5502a"/><rect x="6" y="6" width="20" height="20" rx="3" fill="#f3e6cc"/><g transform="translate(16 19) scale(.24)">${ANIMAL.unicorn('#8a4524')}</g><path d="M10 10h3M16 9v4M19 10h3" stroke="#8a4524" stroke-width="1.6" stroke-linecap="round"/></svg>`
  };
})();
