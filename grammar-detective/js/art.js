/* Grammar Detective: original artwork drawn in code. Detective Asha, her pug assistant Pip, case files and funny picture pairs. */
(() => {
  const F = 'font-family="Lexend,sans-serif"', INK = '#1f2a44', MUS = '#e0a526';
  const t = (x, y, s, str, o = '') => `<text x="${x}" y="${y}" font-size="${s}" ${F} ${o}>${str}</text>`;

  /* ---------- characters ---------- */
  // Detective Asha, standing, about 120 tall, feet at y=0
  const asha = (mood = 'think') => `<g class="asha">
    <path d="M-26 -8L-22 -62Q0 -72 22 -62L26 -8Z" fill="#c8a165"/><path d="M0 -66V-10" stroke="#a9834a" stroke-width="2"/><circle cx="-4" cy="-48" r="2" fill="#6b4f22"/><circle cx="-4" cy="-34" r="2" fill="#6b4f22"/>
    <path d="M-26 -8L-30 -2M26 -8L30 -2" stroke="#c8a165" stroke-width="6" stroke-linecap="round"/>
    <rect x="-14" y="-8" width="9" height="8" rx="2" fill="${INK}"/><rect x="5" y="-8" width="9" height="8" rx="2" fill="${INK}"/>
    <circle cx="0" cy="-86" r="18" fill="#a86b45"/><path d="M-19 -86Q-20 -106 0 -106Q20 -106 19 -86L19 -76Q12 -92 -2 -94Q-12 -88 -19 -76Z" fill="#1d1410"/>
    <path d="M-22 -98Q0 -118 22 -98Z" fill="${MUS}"/><rect x="-24" y="-100" width="48" height="6" rx="3" fill="#b9831a"/>
    ${mood === 'happy' ? '<path d="M-8 -88q2 -3 4 0M4 -88q2 -3 4 0" stroke="#1d1410" stroke-width="2" fill="none"/><path d="M-7 -80q7 7 14 0" stroke="#1d1410" stroke-width="2.4" fill="#fff" stroke-linecap="round"/>'
      : mood === 'oops' ? '<circle cx="-6" cy="-88" r="2.2" fill="#1d1410"/><circle cx="6" cy="-88" r="2.2" fill="#1d1410"/><ellipse cx="0" cy="-78" rx="3.5" ry="4" fill="#1d1410"/>'
      : '<circle cx="-6" cy="-88" r="2.2" fill="#1d1410"/><circle cx="6" cy="-88" r="2.2" fill="#1d1410"/><path d="M-5 -79q5 3 10 -1" stroke="#1d1410" stroke-width="2.2" fill="none" stroke-linecap="round"/>'}
    <circle cx="-11" cy="-82" r="3" fill="#e58a7a" opacity=".5"/><circle cx="11" cy="-82" r="3" fill="#e58a7a" opacity=".5"/>
    <g class="glass"><path d="M22 -58L36 -76" stroke="#c8a165" stroke-width="7" stroke-linecap="round"/><path d="M38 -78L44 -86" stroke="#5b3a1f" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="-94" r="12" fill="#cfe8ff" fill-opacity=".6" stroke="#5b3a1f" stroke-width="4"/><path d="M45 -99q4 -4 8 -2" stroke="#fff" stroke-width="2" fill="none"/></g>
    <path d="M-22 -58L-32 -36" stroke="#c8a165" stroke-width="7" stroke-linecap="round"/><circle cx="-33" cy="-33" r="4.5" fill="#a86b45"/></g>`;
  // Pip the pug, about 46 tall, feet at y=0
  const pip = (mood = 'happy') => `<g class="pip">
    <ellipse cx="4" cy="-16" rx="22" ry="14" fill="#e2c08d"/><path d="M24 -22q10 -8 6 -16q-6 4 -4 10" fill="#e2c08d" stroke="#c49e64" stroke-width="2" class="tail"/>
    <rect x="-12" y="-8" width="6" height="8" rx="3" fill="#e2c08d"/><rect x="14" y="-8" width="6" height="8" rx="3" fill="#e2c08d"/>
    <circle cx="-14" cy="-30" r="15" fill="#e2c08d"/><ellipse cx="-16" cy="-25" rx="9" ry="7" fill="#3b2a1e"/>
    <path d="M-27 -42q-6 2 -5 12l6 -4ZM-3 -42q6 2 5 12l-6 -4Z" fill="#3b2a1e"/>
    ${mood === 'sad' ? '<path d="M-22 -34q3 2 6 0M-12 -34q3 2 6 0" stroke="#1d1410" stroke-width="2" fill="none"/>' : '<circle cx="-20" cy="-33" r="2.6" fill="#1d1410"/><circle cx="-9" cy="-33" r="2.6" fill="#1d1410"/>'}
    <ellipse cx="-15" cy="-27" rx="3" ry="2" fill="#1d1410"/>${mood === 'happy' ? '<path d="M-17 -21q2 5 5 0" fill="#e86a7a"/>' : ''}
    <path d="M-20 -16l5 3l5 -3l-5 -2Z" fill="#d9480f"/><circle cx="-15" cy="-15" r="2" fill="#a8380b"/></g>`;
  const ashaSvg = (h = 130, mood) => `<svg viewBox="-50 -125 110 130" height="${h}" class="char" role="img" aria-label="Detective Asha${mood === 'happy' ? ', smiling' : mood === 'oops' ? ', surprised' : ', thinking'}">${asha(mood)}</svg>`;
  const pipSvg = (h = 60, mood) => `<svg viewBox="-32 -48 70 50" height="${h}" class="char" role="img" aria-label="Pip the pug${mood === 'sad' ? ', looking sorry' : ', wagging'}">${pip(mood)}</svg>`;
  const duo = (mood = 'think') => `<svg viewBox="-55 -125 170 130" class="duo" role="img" aria-label="Detective Asha and Pip the pug">${asha(mood)}<g transform="translate(80 0)">${pip(mood === 'oops' ? 'sad' : 'happy')}</g></svg>`;

  /* ---------- people for the funny pictures ---------- */
  const person = (x, y, o = {}) => { const s = o.s || 1, skin = o.skin || '#a86b45', top = o.top || '#3b82c4';
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-9" y="-30" width="18" height="24" rx="6" fill="${top}"/>${o.pj ? '<path d="M-9 -26H9M-9 -20H9M-9 -14H9" stroke="#fff" stroke-width="2.5"/>' : ''}
      <path d="M-5 -6V8M5 -6V8" stroke="${o.pj ? top : '#2f4858'}" stroke-width="6" stroke-linecap="round"/>
      ${o.wave ? `<path d="M9 -26L20 -42" stroke="${skin}" stroke-width="5" stroke-linecap="round"/>` : `<path d="M9 -26L14 -10" stroke="${skin}" stroke-width="5" stroke-linecap="round"/>`}<path d="M-9 -26L-14 -10" stroke="${skin}" stroke-width="5" stroke-linecap="round"/>
      <circle cy="-40" r="11" fill="${skin}"/>${o.hair === 'bun' ? '<circle cy="-52" r="6" fill="#d5d5d5"/><path d="M-11 -42Q-11 -52 0 -52Q11 -52 11 -42Q6 -48 0 -48Q-6 -48 -11 -42Z" fill="#d5d5d5"/><circle cx="-4" cy="-40" r="3.5" fill="none" stroke="#333" stroke-width="1.4"/><circle cx="4" cy="-40" r="3.5" fill="none" stroke="#333" stroke-width="1.4"/>'
        : o.hair === 'long' ? '<path d="M-12 -38Q-13 -54 0 -53Q13 -54 12 -38L12 -28Q9 -44 0 -46Q-9 -44 -12 -28Z" fill="#1d1410"/>' : '<path d="M-11 -42Q-10 -53 0 -53Q10 -53 11 -42Q4 -48 -11 -42Z" fill="#1d1410"/>'}
      ${o.cap ? `<path d="M-11 -45Q0 -62 11 -45Z" fill="${o.cap}"/><circle cx="8" cy="-58" r="3" fill="#fff"/>` : ''}
      ${o.face === 'shock' ? '<circle cx="-4" cy="-41" r="1.8"/><circle cx="4" cy="-41" r="1.8"/><ellipse cy="-34" rx="3" ry="3.4" fill="#1d1410"/>' : '<circle cx="-4" cy="-41" r="1.8"/><circle cx="4" cy="-41" r="1.8"/><path d="M-4 -35q4 4 8 0" stroke="#1d1410" stroke-width="1.8" fill="none"/>'}</g>`; };
  const cat = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-10" rx="13" ry="10" fill="#f08c3a"/><circle cx="-12" cy="-22" r="9" fill="#f08c3a"/><path d="M-20 -27l2 -10l6 6ZM-4 -27l-2 -10l-6 6Z" fill="#f08c3a"/>
    <circle cx="-15" cy="-23" r="1.6"/><circle cx="-9" cy="-23" r="1.6"/><path d="M-14 -18q2 2 4 0" stroke="#1d1410" stroke-width="1.4" fill="none"/><path d="M12 -12q12 -4 10 -18" stroke="#f08c3a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-6 -12h10M-6 -8h10" stroke="#c8661d" stroke-width="2"/></g>`;
  const bike = (x, y) => `<g transform="translate(${x} ${y})" fill="none" stroke="#2b2b2b" stroke-width="3"><circle cx="-24" cy="0" r="14"/><circle cx="24" cy="0" r="14"/><path d="M-24 0L-6 -24H18L24 0M-6 -24L2 0L18 -24M-10 -30H0M18 -24L16 -34H24" stroke="#d6336c"/></g>`;
  const giraffe = (x, y, pj) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="-40" rx="26" ry="16" fill="${pj ? '#7aa7e0' : '#f2c14e'}"/>${pj ? '<path d="M-24 -48H24M-26 -40H26M-24 -32H24" stroke="#fff" stroke-width="3"/>' : '<circle cx="-8" cy="-44" r="4" fill="#c2802b"/><circle cx="8" cy="-36" r="4" fill="#c2802b"/>'}
    <path d="M-16 -28V0M-6 -28V0M8 -28V0M18 -28V0" stroke="${pj ? '#7aa7e0' : '#f2c14e'}" stroke-width="6"/><path d="M14 -50L30 -108" stroke="${pj ? '#7aa7e0' : '#f2c14e'}" stroke-width="12" stroke-linecap="round"/>${pj ? '<path d="M18 -62l8 -3M21 -76l8 -3M24 -90l8 -3" stroke="#fff" stroke-width="3"/>' : '<circle cx="22" cy="-74" r="3" fill="#c2802b"/><circle cx="26" cy="-92" r="3" fill="#c2802b"/>'}
    <ellipse cx="38" cy="-112" rx="14" ry="8" fill="#f2c14e"/><circle cx="36" cy="-115" r="2"/><path d="M30 -120V-128M36 -120V-128" stroke="#c2802b" stroke-width="3" stroke-linecap="round"/>${pj ? '<path d="M24 -118Q36 -140 48 -116Z" fill="#7aa7e0"/><circle cx="48" cy="-116" r="4" fill="#fff"/>' : ''}</g>`;
  const ground = (c = '#e9dcc0') => `<rect y="140" width="240" height="30" fill="${c}"/>`;
  const SCENES = {
    pot: ['Grandma sits in a giant cooking pot looking very surprised, while two children hold forks.',
      `<rect width="240" height="170" fill="#fff4e0"/>${ground()}<path d="M70 140h100v8H70z" fill="#555"/>${[0, 1, 2].map(i => `<path d="M${100 + i * 20} 70q-6 -10 0 -20q6 -10 0 -20" stroke="#bbb" stroke-width="3" fill="none" class="steam"/>`).join('')}
       ${person(120, 112, { hair: 'bun', top: '#b05fb0', face: 'shock' })}<path d="M78 98h84l-8 42H86z" fill="#3c3c3c"/><path d="M72 98h96" stroke="#222" stroke-width="6" stroke-linecap="round"/>
       ${person(40, 140, { top: '#e8590c' })}<path d="M54 126l6 -22M57 104l6 4M57 104l-2 6" stroke="#888" stroke-width="2.5"/>${person(204, 140, { top: '#2f9e44', hair: 'long' })}<path d="M190 126l-6 -22M187 104l-6 4M187 104l2 6" stroke="#888" stroke-width="2.5"/>`],
    table: ['Grandma sits at the dinner table with the children, smiling, ready to eat.',
      `<rect width="240" height="170" fill="#fff4e0"/>${ground()}${person(60, 118, { top: '#e8590c' })}${person(120, 112, { hair: 'bun', top: '#b05fb0' })}${person(180, 118, { top: '#2f9e44', hair: 'long', wave: true })}
       <rect x="20" y="108" width="200" height="10" rx="3" fill="#a0703f"/><path d="M34 118v22M206 118v22" stroke="#8a5a33" stroke-width="6"/>${[60, 120, 180].map(x => `<ellipse cx="${x}" cy="106" rx="16" ry="5" fill="#fff" stroke="#ccc"/><ellipse cx="${x}" cy="104" rx="10" ry="3" fill="#f2b33d"/>`).join('')}`],
    sister1: ['One sister, marked with an arrow, stands with her three friends.',
      `<rect width="240" height="170" fill="#e7f5ff"/>${ground('#cfe3c0')}${person(50, 140, { hair: 'long', top: '#d6336c' })}${[110, 150, 190].map((x, i) => person(x, 140, { top: ['#1971c2', '#2f9e44', '#f08c00'][i], hair: i === 1 ? 'long' : '' })).join('')}
       <path d="M50 46v24" stroke="${INK}" stroke-width="3"/><path d="M44 64l6 8l6 -8" fill="${INK}"/>${t(50, 40, 12, 'my sister', `text-anchor="middle" font-weight="700" fill="${INK}"`)}${t(150, 40, 12, 'her friends', `text-anchor="middle" fill="${INK}"`)}`],
    sister2: ['Two sisters, both marked with arrows, stand with their friends.',
      `<rect width="240" height="170" fill="#e7f5ff"/>${ground('#cfe3c0')}${person(36, 140, { hair: 'long', top: '#d6336c' })}${person(76, 140, { hair: 'long', top: '#d6336c' })}${[136, 172, 208].map((x, i) => person(x, 140, { top: ['#1971c2', '#2f9e44', '#f08c00'][i], hair: i === 1 ? 'long' : '' })).join('')}
       ${[36, 76].map(x => `<path d="M${x} 46v24" stroke="${INK}" stroke-width="3"/><path d="M${x - 6} 64l6 8l6 -8" fill="${INK}"/>`).join('')}${t(56, 40, 12, 'my sisters', `text-anchor="middle" font-weight="700" fill="${INK}"`)}${t(172, 40, 12, 'their friends', `text-anchor="middle" fill="${INK}"`)}`],
    catbike: ['A cat rides a bicycle down the road while a child stares in surprise.',
      `<rect width="240" height="170" fill="#e7f5ff"/>${ground('#c9c9c9')}<path d="M0 152h240" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/>${bike(140, 128)}${cat(146, 100, 1.1)}<path d="M150 94l-6 -6" stroke="#f08c3a" stroke-width="4"/>
       ${person(40, 140, { top: '#e8590c', face: 'shock' })}`],
    kidbike: ['A child rides a bicycle and sees a cat sitting on a wall.',
      `<rect width="240" height="170" fill="#e7f5ff"/>${ground('#c9c9c9')}<path d="M0 152h240" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/><rect x="170" y="96" width="70" height="44" fill="#c4774a"/><path d="M170 107h70M170 118h70M170 129h70" stroke="#a65e36"/>
       ${cat(206, 96)}${bike(90, 128)}${person(88, 106, { top: '#e8590c', wave: true })}`],
    giraffepj: ['A giraffe wears striped pyjamas and a nightcap, and Ravi waves at it in his normal clothes.',
      `<rect width="240" height="170" fill="#fff9db"/>${ground('#cfe3c0')}${giraffe(150, 140, true)}${person(50, 140, { top: '#2f9e44', wave: true })}${t(50, 160, 11, 'Ravi', `text-anchor="middle" font-weight="700" fill="${INK}"`)}`],
    ravipj: ['Ravi, in striped pyjamas and a nightcap, waves at a giraffe.',
      `<rect width="240" height="170" fill="#fff9db"/>${ground('#cfe3c0')}${giraffe(150, 140, false)}${person(50, 140, { top: '#7aa7e0', pj: true, wave: true, cap: '#7aa7e0' })}${t(50, 160, 11, 'Ravi', `text-anchor="middle" font-weight="700" fill="${INK}"`)}`]
  };
  const scene = (k, o = {}) => `<svg viewBox="0 0 240 170" class="scene" role="img" aria-label="${SCENES[k][0]}">${SCENES[k][1]}</svg>`;

  /* ---------- case covers and evidence tags ---------- */
  const ICON = {
    comma: `<path d="M0 -18a10 10 0 1 1 6 18q2 14 -12 22q8 -10 4 -16a10 10 0 0 1 2 -24z" fill="${INK}"/>`,
    apos: `<path d="M-14 -22a8 8 0 1 1 4 16q0 10 -8 16q4 -8 2 -14a8 8 0 0 1 2 -18zM10 -22a8 8 0 1 1 4 16q0 10 -8 16q4 -8 2 -14a8 8 0 0 1 2 -18z" fill="${INK}"/>`,
    agree: `<path d="M0 -24V20M-22 20H22M-26 -14H26" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M-26 -14l-8 18h16zM26 -14l-8 18h16z" fill="${MUS}" stroke="${INK}" stroke-width="2"/>`,
    tense: `<circle r="22" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M0 -14V0L10 8" stroke="${INK}" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-30 -8l6 8l6 -8" fill="${MUS}"/>`,
    phrase: `<rect x="-26" y="-14" width="24" height="18" rx="4" fill="${MUS}" stroke="${INK}" stroke-width="2"/><rect x="4" y="2" width="24" height="18" rx="4" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M-14 8q0 14 16 10" stroke="${INK}" stroke-width="3" fill="none"/><path d="M0 14l4 4l-5 3" stroke="${INK}" stroke-width="3" fill="none"/>`
  };
  const caseCover = (c, i, solved) => `<svg viewBox="0 0 160 120" class="cover" aria-hidden="true">
    <path d="M8 22h50l10 -12h84v104H8z" fill="#e9c98f" stroke="#b08a4c" stroke-width="2"/><rect x="8" y="28" width="144" height="86" rx="4" fill="#f2d7a3" stroke="#b08a4c" stroke-width="2"/>
    ${t(20, 48, 11, `CASE ${i + 1}`, `font-weight="800" letter-spacing="2" fill="${INK}"`)}<g transform="translate(118 72)">${ICON[c.id]}</g>
    <rect x="18" y="58" width="56" height="4" rx="2" fill="#c9a86e"/><rect x="18" y="68" width="44" height="4" rx="2" fill="#c9a86e"/><rect x="18" y="78" width="50" height="4" rx="2" fill="#c9a86e"/>
    ${solved ? `<g transform="rotate(-14 80 72)" class="stampin"><rect x="34" y="86" width="96" height="24" rx="4" fill="none" stroke="#2b7a3d" stroke-width="3"/>${t(82, 103, 13, 'SOLVED', `text-anchor="middle" font-weight="800" letter-spacing="2" fill="#2b7a3d"`)}</g>` : ''}</svg>`;

  /* ---------- lesson figures ---------- */
  const grandmaFig = () => `<div class="pairfig"><figure>${scene('pot')}<figcaption>Let's eat Grandma!</figcaption></figure><figure>${scene('table')}<figcaption>Let's eat, Grandma!</figcaption></figure></div>`;

  window.ART = {
    asha, pip, ashaSvg, pipSvg, duo, scene, caseCover, grandmaFig,
    apostropheArt: () => `<svg viewBox="0 0 400 260" role="img" aria-label="An apostrophe's two jobs: do not squashed into don't, with the apostrophe where the o was; and Meena's pencil, with a tag showing the pencil belongs to Meena.">
      <rect width="400" height="260" rx="16" fill="#fbf6ea"/>
      ${t(30, 56, 26, 'do not', `font-weight="700" fill="${INK}"`)}<path d="M132 46h40" stroke="${MUS}" stroke-width="5"/><path d="M168 38l10 8l-10 8" fill="${MUS}"/>${t(190, 56, 26, 'don<tspan fill="#d9480f">\'</tspan>t', `font-weight="700" fill="${INK}"`)}
      ${t(30, 84, 13, 'The apostrophe sits where the o was.', 'fill="#5b6275"')}<circle cx="99" cy="38" r="15" fill="none" stroke="#d9480f" stroke-width="2.5" stroke-dasharray="4 3"/>
      <rect x="30" y="130" width="150" height="16" rx="3" fill="#f2b33d" transform="rotate(-8 105 138)"/><path d="M180 128l18 -2l-16 12z" fill="#e8c9a0" transform="rotate(-8 105 138)"/>
      <path d="M210 120l70 -6l16 16l-16 16l-70 6z" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="222" cy="134" r="4" fill="${INK}"/>${t(232, 140, 15, 'Meena<tspan fill="#d9480f">\'</tspan>s', `font-weight="700" fill="${INK}"`)}
      ${t(30, 200, 20, 'Meena<tspan fill="#d9480f">\'</tspan>s pencil', `font-weight="700" fill="${INK}"`)}${t(30, 228, 13, 'The pencil belongs to Meena.', 'fill="#5b6275"')}</svg>`,
    agreeArt: () => `<svg viewBox="0 0 400 260" role="img" aria-label="A balance scale: one bag on one side balances the word is; many mangoes inside the bag do not change that the subject is one bag.">
      <rect width="400" height="260" rx="16" fill="#fbf6ea"/><path d="M200 50V220M140 220h120M90 80H310" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
      <path d="M90 80l-40 70h80zM310 80l-40 70h80z" fill="none" stroke="${INK}" stroke-width="2"/><path d="M50 150h80q-4 18 -40 18q-36 0 -40 -18zM270 150h80q-4 18 -40 18q-36 0 -40 -18z" fill="${MUS}"/>
      <path d="M66 148q-4 -40 24 -40q28 0 24 40z" fill="#c8a165"/>${[[78, 128], [92, 122], [100, 136], [84, 140]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="9" fill="#f2b33d" stroke="#c97a12"/>`).join('')}
      ${t(90, 196, 15, 'one bag', `text-anchor="middle" font-weight="700" fill="${INK}"`)}${t(310, 142, 34, 'is', `text-anchor="middle" font-weight="800" fill="#d9480f"`)}
      ${t(200, 34, 15, 'The bag of mangoes is heavy.', `text-anchor="middle" font-weight="700" fill="${INK}"`)}${t(200, 248, 12, 'The mangoes are only inside the bag. The subject is the bag.', 'text-anchor="middle" fill="#5b6275"')}</svg>`,
    misplacedArt: () => `<div class="pairfig"><figure>${scene('catbike')}<figcaption>I saw a cat riding my bike.</figcaption></figure><figure>${scene('kidbike')}<figcaption>Riding my bike, I saw a cat.</figcaption></figure></div>`,
    hero: () => `<svg viewBox="0 0 560 420" role="img" aria-label="Detective Asha and Pip the pug in their office. A corkboard is covered in evidence tags joined by red string, a lamp glows on the desk, and a case file lies open.">
      <rect width="560" height="420" fill="#243150"/><rect y="320" width="560" height="100" fill="#3a2a22"/><path d="M0 320h560" stroke="#21170f" stroke-width="4"/>
      <rect x="30" y="40" width="170" height="150" fill="#9fc3e6"/><g stroke="#243150" stroke-width="6">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M30 ${52 + i * 26}h170"/>`).join('')}</g><rect x="30" y="40" width="170" height="150" fill="none" stroke="#5b4636" stroke-width="8"/>
      <rect x="250" y="40" width="270" height="170" rx="6" fill="#c69a6b" stroke="#7c5634" stroke-width="8"/>
      ${[[290, 80, -6, ','], [400, 70, 5, '\''], [470, 120, -4, 'is?'], [320, 150, 8, 'went'], [420, 170, -7, '?']].map(([x, y, r, w]) => `<g transform="rotate(${r} ${x} ${y})"><path d="M${x - 30} ${y - 14}h50l12 14l-12 14h-50z" fill="#fffaf0" stroke="#8a6a3d" stroke-width="1.5"/><circle cx="${x - 20}" cy="${y}" r="3" fill="#8a6a3d"/>${t(x + 2, y + 6, 16, w, `text-anchor="middle" font-weight="800" fill="${INK}"`)}</g>`).join('')}
      <path d="M290 80L400 70L470 120L420 170L320 150L290 80" fill="none" stroke="#e03131" stroke-width="2"/>${[[290, 80], [400, 70], [470, 120], [420, 170], [320, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#e03131"/>`).join('')}
      <rect x="230" y="290" width="320" height="16" rx="4" fill="#8a5a33"/><path d="M250 306v100M530 306v100" stroke="#6b4423" stroke-width="12"/>
      <path d="M470 290l14 -60" stroke="#333" stroke-width="5"/><path d="M450 236l50 -12l10 26l-50 12z" fill="${MUS}"/><path d="M470 260l-60 30h100z" fill="#ffe8a3" opacity=".35"/>
      <g transform="rotate(-4 330 280)"><rect x="280" y="268" width="110" height="22" fill="#e9c98f" stroke="#b08a4c"/>${t(296, 284, 10, 'CASE FILES', `font-weight="800" letter-spacing="1" fill="${INK}"`)}</g>
      <g transform="translate(130 400) scale(2.3)">${asha('think')}</g><g transform="translate(240 402) scale(1.8)">${pip('happy')}</g></svg>`,
    icon: () => `<circle cx="-6" cy="-6" r="24" fill="#cfe8ff" stroke="${INK}" stroke-width="7"/><path d="M12 12l22 22" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M-6 -16a6 6 0 1 1 4 11q1 8 -7 13q4 -6 2 -10a6 6 0 0 1 1 -14z" fill="${INK}"/>`,
    logo: () => `<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><rect width="32" height="32" rx="8" fill="${INK}"/><circle cx="14" cy="14" r="7" fill="none" stroke="${MUS}" stroke-width="3"/><path d="M19 19l6 6" stroke="${MUS}" stroke-width="4" stroke-linecap="round"/></svg>`
  };
})();
