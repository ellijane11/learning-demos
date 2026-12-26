/* Original artwork, drawn as SVG strings. Light comes from the upper left. */
(() => {
  const S = window.SITE;
  const P = Object.fromEntries(S.planets.map(p => [p.id, p]));
  P.moon = S.moon;
  let n = 0;
  const nid = () => 'a' + (++n);

  // seeded random so the stars stay put between renders
  const rand = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const shade = u => `<radialGradient id="h${u}" cx="34%" cy="30%" r="78%">
    <stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/>
    <stop offset=".78" stop-color="#05041a" stop-opacity=".42"/><stop offset="1" stop-color="#05041a" stop-opacity=".8"/></radialGradient>`;

  const bands = list => {
    const tot = list.reduce((s, b) => s + b[1], 0);
    let y = -100;
    return list.map(([c, w]) => {
      const h = w / tot * 200;
      const r = `<rect x="-110" y="${y.toFixed(1)}" width="220" height="${(h + .8).toFixed(1)}" fill="${c}"/>`;
      y += h;
      return r;
    }).join('');
  };
  const craters = (list, dark) => list.map(([x, y, r]) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${dark}" opacity=".35"/><circle cx="${x + r * .18}" cy="${y + r * .18}" r="${r * .72}" fill="${dark}" opacity=".25"/>`).join('');

  // surface details, drawn on a body of radius 100
  const D = {
    mercury: () => craters([[-35, -30, 15], [30, 12, 19], [-8, 44, 11], [46, -46, 10], [-58, 24, 9], [10, -64, 8], [62, 52, 11], [-40, 70, 7]], '#4b4741'),
    venus: () => ['M-100 -55C-50-85 30-20 100-55', 'M-100 0C-40-30 40 30 100 0', 'M-100 45C-30 20 50 80 100 45']
      .map((d, i) => `<path d="${d}" fill="none" stroke="${i % 2 ? '#fff5da' : '#c99a52'}" stroke-width="18" opacity=".35"/>`).join(''),
    earth: () => `<g fill="#4fae66"><path d="M-60 -55C-35-75-5-60 5-40C15-20-5-5-20 5C-35 15-30 40-45 45C-60 50-75 20-80 0C-85-25-75-45-60-55Z"/>
      <path d="M20 10C40 0 65 10 70 30C75 50 55 70 40 75C30 78 25 60 28 45C30 30 10 25 20 10Z"/><path d="M30-70C50-80 75-60 70-45C60-35 40-45 30-55Z"/></g>
      <g fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".75"><path d="M-95 22C-65 10-35 32-5 18"/><path d="M8-22C35-32 60-16 95-28"/><path d="M-45 72C-12 60 20 76 52 62"/></g>`,
    mars: () => `<g fill="#6e2510" opacity=".45"><path d="M-70-20C-40-40-10-25-20 0C-30 20-60 15-75 5Z"/><path d="M20 20C50 10 75 30 60 50C45 62 15 50 20 20Z"/><path d="M10-55C30-62 50-50 40-38C28-30 8-40 10-55Z"/></g>
      <path d="M-55 8C-20-4 20 4 55-8" fill="none" stroke="#5a1d0b" stroke-width="5" opacity=".6" stroke-linecap="round"/>`,
    jupiter: () => bands([['#f4e4c8', 10], ['#d2a16f', 12], ['#f0dcba', 9], ['#b47a50', 14], ['#f3e0c0', 16], ['#c48c5c', 13], ['#ecd4ae', 10], ['#a86c45', 9], ['#e6cca4', 9]]) +
      `<ellipse cx="34" cy="38" rx="24" ry="13" fill="#c0512f"/><ellipse cx="34" cy="38" rx="14" ry="7" fill="#dc7a58"/>`,
    saturn: () => bands([['#f6e7bd', 14], ['#e3c58b', 12], ['#f3e1b0', 16], ['#d6b479', 10], ['#efd9a6', 18], ['#dcbb82', 12], ['#f1dcaa', 12]]),
    uranus: () => `<g transform="rotate(90)">${bands([['#ccf3f6', 30], ['#b6e9ef', 25], ['#a9e2ea', 25], ['#9ad8e2', 20]])}</g>
      <g fill="#f2feff" opacity=".55"><ellipse cx="22" cy="-30" rx="6" ry="11"/><ellipse cx="-34" cy="42" rx="4" ry="8"/></g>`,
    neptune: () => bands([['#6f9bff', 25], ['#5a86f2', 20], ['#4f78e6', 30], ['#4469d6', 25]]) +
      `<ellipse cx="-26" cy="16" rx="20" ry="11" fill="#12206a" opacity=".75"/><path d="M-10 36C10 30 30 34 50 30" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7" fill="none"/>`,
    moon: () => craters([[-30, -25, 18], [28, 18, 22], [-12, 48, 12], [48, -42, 11], [-60, 30, 9], [12, -66, 9]], '#5d5a70')
  };

  // polar caps stay put while the surface turns
  const POLES = {
    earth: '<ellipse cx="0" cy="98" rx="46" ry="14" fill="#fff" opacity=".85"/>',
    mars: '<ellipse cx="0" cy="-94" rx="38" ry="13" fill="#fff" opacity=".9"/>'
  };
  // seconds per turn, compared with each other (Jupiter fastest). Venus turns backwards, Uranus on its side.
  const SPIN = { mercury: [44], venus: [60, 'rev'], earth: [20], mars: [21], jupiter: [9], saturn: [10], uranus: [14, 'side'], neptune: [13], moon: [60] };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // the surface is drawn twice, side by side, and slides along so it loops without a seam
  const body = (id, u, spin) => {
    const p = P[id], d = D[id] ? D[id]() : '';
    const [dur, mode = ''] = SPIN[id] || [30];
    const copy = mode === 'side' ? 'translate(0 -200)' : mode === 'rev' ? 'translate(200 0)' : 'translate(-200 0)';
    const surf = spin ? `<g class="surf ${mode}" style="--spin:${dur}s">${d}<g transform="${copy}">${d}</g></g>` : d;
    return `<defs><radialGradient id="b${u}" cx="40%" cy="36%" r="72%"><stop offset="0" stop-color="${p.c1}"/><stop offset="1" stop-color="${p.c2}"/></radialGradient>
      ${shade(u)}<clipPath id="c${u}"><circle r="100"/></clipPath></defs>
      <circle r="100" fill="url(#b${u})"/><g clip-path="url(#c${u})">${surf}${POLES[id] || ''}</g><circle r="100" fill="url(#h${u})"/>`;
  };

  // moons that go round, passing behind the planet and then in front of it
  const MOONS = { earth: 1, mars: 2, jupiter: 3, saturn: 3, uranus: 3, neptune: 3 };
  function moons(id, u) {
    const count = MOONS[id] || 0;
    if (!count) return { back: '', front: '' };
    const rot = id === 'saturn' ? -16 : id === 'uranus' ? 82 : -8;
    const list = [[124, 26, 9, 7, 30], [108, 21, 14, 5, 200], [128, 31, 22, 4.5, 120]].slice(0, count);
    const dots = list.map(([rx, ry, dur, r, ang]) => {
      const path = `M${rx} 0A${rx} ${ry} 0 1 0 ${-rx} 0A${rx} ${ry} 0 1 0 ${rx} 0`;
      if (still) { const a = ang * Math.PI / 180; return `<circle cx="${(rx * Math.cos(a)).toFixed(1)}" cy="${(ry * Math.sin(a)).toFixed(1)}" r="${r}" fill="#dcd9ea"/>`; }
      return `<circle r="${r}" fill="#dcd9ea"><animateMotion dur="${dur}s" begin="-${(dur * ang / 360).toFixed(2)}s" repeatCount="indefinite" path="${path}"/></circle>`;
    }).join('');
    const paths = list.map(([rx, ry]) => `<ellipse rx="${rx}" ry="${ry}" fill="none" stroke="#fff" stroke-opacity=".14" stroke-dasharray="3 5"/>`).join('');
    return {
      back: `<defs><clipPath id="mb${u}"><rect x="-300" y="-300" width="600" height="300"/></clipPath><clipPath id="mf${u}"><rect x="-300" y="0" width="600" height="300"/></clipPath></defs>
        <g transform="rotate(${rot})">${paths}<g clip-path="url(#mb${u})">${dots}</g></g>`,
      front: `<g transform="rotate(${rot})"><g clip-path="url(#mf${u})">${dots}</g></g>`
    };
  }

  // rings drawn twice: whole ring behind the planet, front half on top
  const ring = (u, rot, g) => ({
    back: `<g transform="rotate(${rot})">${g}</g>`,
    front: `<defs><clipPath id="f${u}"><rect x="-300" y="0" width="600" height="300"/></clipPath></defs><g transform="rotate(${rot})"><g clip-path="url(#f${u})">${g}</g></g>`
  });
  const satRing = '<ellipse rx="212" ry="50" fill="none" stroke="#c8b27f" stroke-width="20" opacity=".75"/><ellipse rx="178" ry="42" fill="none" stroke="#ecdcae" stroke-width="30" opacity=".92"/><ellipse rx="196" ry="46" fill="none" stroke="#2c2650" stroke-width="3" opacity=".6"/><ellipse rx="150" ry="35" fill="none" stroke="#bfa877" stroke-width="10" opacity=".5"/>';
  const uraRing = '<ellipse rx="150" ry="24" fill="none" stroke="#e2f8ff" stroke-width="4" opacity=".6"/><ellipse rx="137" ry="21" fill="none" stroke="#e2f8ff" stroke-width="2" opacity=".4"/>';

  // o.spin turns the surface; o.moons adds orbiting moons
  function planet(id, o = {}) {
    const u = nid();
    let k = 1, pre = '', post = '';
    if (id === 'saturn') { k = .55; const r = ring(u, -16, satRing); pre = r.back; post = r.front; }
    if (id === 'uranus') { k = .8; const r = ring(u, 82, uraRing); pre = r.back; post = r.front; }
    const m = o.moons ? moons(id, u) : { back: '', front: '' };
    return `<svg class="pl" viewBox="-130 -130 260 260" role="img" aria-label="${P[id].name}">${m.back}<g transform="scale(${k})">${pre}${body(id, u, o.spin)}${post}</g>${m.front}</svg>`;
  }

  // simple shaded ball, for size comparisons and small icons
  function ball(id, cx, cy, r) {
    const u = nid(), p = P[id];
    const rg = id === 'saturn' ? `<ellipse cx="${cx}" cy="${cy}" rx="${r * 2.1}" ry="${r * .55}" fill="none" stroke="#dcc89a" stroke-width="${r * .34}" opacity=".85" transform="rotate(-16 ${cx} ${cy})"/>` : '';
    return `<g><defs><radialGradient id="k${u}" cx="36%" cy="32%" r="75%"><stop offset="0" stop-color="${p.c1}"/><stop offset="1" stop-color="${p.c2}"/></radialGradient></defs>${rg}<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#k${u})"/></g>`;
  }
  const mini = (id, px = 28) => `<svg class="mini" width="${px}" height="${px}" viewBox="-24 -24 48 48" aria-hidden="true">${ball(id, 0, 0, id === 'saturn' ? 10 : 15)}</svg>`;

  function sun(cx, cy, r) {
    const u = nid();
    return `<defs><radialGradient id="sg${u}"><stop offset=".55" stop-color="#ffb347" stop-opacity=".5"/><stop offset="1" stop-color="#ff7a45" stop-opacity="0"/></radialGradient>
      <radialGradient id="sb${u}" cx="40%" cy="38%" r="70%"><stop offset="0" stop-color="#fff6cf"/><stop offset=".5" stop-color="#ffd15a"/><stop offset="1" stop-color="#ff8a2b"/></radialGradient></defs>
      <circle cx="${cx}" cy="${cy}" r="${r * 1.9}" fill="url(#sg${u})"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#sb${u})"/>`;
  }

  function starDots(w, h, count, seed) {
    const r = rand(seed);
    let s = '';
    for (let i = 0; i < count; i++) s += `<circle cx="${(r() * w).toFixed(1)}" cy="${(r() * h).toFixed(1)}" r="${(.5 + r() * 1.3).toFixed(2)}" fill="#fff" opacity="${(.3 + r() * .6).toFixed(2)}"/>`;
    return s;
  }
  const starfield = (seed = 7, count = 70, size = 420) => 'url("data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${starDots(size, size, count, seed)}</svg>`) + '")';

  const astronaut = () => `
    <rect x="-24" y="-64" width="14" height="34" rx="4" fill="#d6d2e6"/>
    <path d="M-6-28L-12-12L-5 0" fill="none" stroke="#f1eff9" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M9-28L17-14L12 0" fill="none" stroke="#e2dff0" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="-4" cy="1" rx="8" ry="4.5" fill="#5b5779"/><ellipse cx="14" cy="1" rx="8" ry="4.5" fill="#5b5779"/>
    <rect x="-15" y="-62" width="32" height="38" rx="11" fill="#f4f2fa" stroke="#c9c5da" stroke-width="2"/>
    <rect x="-6" y="-52" width="14" height="9" rx="2" fill="#ff7a45"/>
    <path d="M14-52L28-66" stroke="#f4f2fa" stroke-width="10" stroke-linecap="round"/><path d="M-11-50L-20-36" stroke="#e2dff0" stroke-width="10" stroke-linecap="round"/>
    <circle cx="2" cy="-75" r="16" fill="#f4f2fa" stroke="#c9c5da" stroke-width="2"/>
    <ellipse cx="7" cy="-75" rx="11" ry="9" fill="url(#visor)"/><ellipse cx="3" cy="-79" rx="4" ry="2.5" fill="#fff" opacity=".7"/>`;

  function hero() {
    const u = nid();
    return `<svg class="hero-svg" viewBox="0 0 600 440" role="img" aria-label="An astronaut jumping over a small car on the Moon, with Earth in the sky">
      <defs><linearGradient id="sky${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0922"/><stop offset="1" stop-color="#27205e"/></linearGradient>
      <linearGradient id="gr${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3cfdf"/><stop offset="1" stop-color="#857f9e"/></linearGradient>
      <linearGradient id="visor" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#86dbff"/><stop offset="1" stop-color="#25358a"/></linearGradient>
      <linearGradient id="car${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8f5e"/><stop offset="1" stop-color="#d9502a"/></linearGradient></defs>
      <rect width="600" height="440" fill="url(#sky${u})"/>
      ${starDots(600, 270, 55, 3)}
      <g transform="translate(500 84) scale(.33)">${body('earth', nid())}</g>
      <path d="M0 300Q150 268 290 294T600 282V350H0Z" fill="#4e496e"/>
      <path d="M0 330Q300 296 600 330V440H0Z" fill="url(#gr${u})"/>
      <ellipse cx="90" cy="382" rx="44" ry="9" fill="#77728f"/><ellipse cx="92" cy="385" rx="36" ry="5" fill="#9a95b0"/>
      <ellipse cx="480" cy="404" rx="60" ry="11" fill="#77728f"/><ellipse cx="482" cy="408" rx="50" ry="6" fill="#9a95b0"/>
      <ellipse cx="250" cy="424" rx="30" ry="6" fill="#77728f"/>
      <ellipse cx="320" cy="321" rx="72" ry="5" fill="#000" opacity=".25"/>
      <path d="M256 306L260 287Q264 280 276 279H292L306 262Q310 257 318 257H344Q352 257 356 263L367 279Q380 281 382 290L384 306Q384 313 377 313H263Q256 313 256 306Z" fill="url(#car${u})"/>
      <path d="M298 279L310 264Q312 262 316 262H328V279Z" fill="#b8e4ff"/><path d="M333 262H344Q349 262 352 266L361 279H333Z" fill="#b8e4ff"/>
      <path d="M258 298H384" stroke="#b5401f" stroke-width="3"/>
      <circle cx="286" cy="312" r="10" fill="#1d1b33"/><circle cx="286" cy="312" r="4" fill="#9a97b0"/>
      <circle cx="354" cy="312" r="10" fill="#1d1b33"/><circle cx="354" cy="312" r="4" fill="#9a97b0"/>
      <g stroke="#f6f4ff" stroke-width="2"><path d="M398 257V320"/><path d="M392 257H404M392 320H404"/></g>
      <text x="410" y="296" font-size="24" fill="#f6f4ff" font-family="Lexend,system-ui,sans-serif" font-weight="600">about 1.5 m</text>
      <path d="M140 320Q310 116 480 320" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>
      <g class="jumper" transform="translate(310 218)">${astronaut()}</g>
    </svg>`;
  }

  function lineup() {
    return `<div class="lineup" role="img" aria-label="The Sun and the eight planets in order"><div class="sunedge"></div>${S.planets.map(p =>
      `<div class="lu"><svg viewBox="-24 -24 48 48" style="width:${p.lu}px;height:${p.lu}px" aria-hidden="true">${ball(p.id, 0, 0, p.id === 'saturn' ? 10.5 : 22)}</svg><span>${p.name}</span></div>`).join('')}</div>
      <p class="cap">Sizes are roughly right compared with each other. Distances are not.</p>`;
  }

  function orbits() {
    return `<svg viewBox="0 0 340 368" role="img" aria-label="A planet close to the Sun goes round a short path quickly; a far planet goes round a long path slowly">
      <circle cx="170" cy="175" r="70" fill="none" stroke="#8b86c9" stroke-width="2" stroke-dasharray="4 6"/>
      <circle cx="170" cy="175" r="150" fill="none" stroke="#8b86c9" stroke-width="2" stroke-dasharray="4 6"/>
      ${sun(170, 175, 26)}
      <g class="spin s1">${ball('mercury', 240, 175, 9)}</g>
      <g class="spin s2">${ball('neptune', 320, 175, 14)}</g>
      <text x="170" y="96" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="600">Short path, fast</text>
      <text x="170" y="362" text-anchor="middle" font-size="16" fill="var(--ink)" font-weight="600">Long path, slow</text>
    </svg>`;
  }

  function scale(x, label, reading) {
    return `<g transform="translate(${x} 0)">
      <rect x="45" y="44" width="50" height="46" rx="6" fill="#c98a4e"/><rect x="45" y="60" width="50" height="8" fill="#e7b27a"/>
      <text x="70" y="38" text-anchor="middle" font-size="15" fill="var(--mut)">36 kg mass</text>
      <rect x="8" y="90" width="124" height="72" rx="18" fill="#e9e6f5"/><rect x="8" y="148" width="124" height="14" rx="7" fill="#c9c5da"/>
      <rect x="30" y="102" width="80" height="36" rx="7" fill="#0f2738"/>
      <text x="70" y="128" text-anchor="middle" font-size="21" font-weight="700" fill="#86dbff">${reading}</text>
      <text x="70" y="192" text-anchor="middle" font-size="17" font-weight="600" fill="var(--ink)">${label}</text></g>`;
  }
  const scales = () => `<svg viewBox="0 0 340 236" role="img" aria-label="The same 36 kilogram box reads 36 on a scale on Earth and 6 on a scale on the Moon">
    ${scale(14, 'On Earth', '36 kg')}${scale(186, 'On the Moon', '6 kg')}
    <text x="170" y="226" text-anchor="middle" font-size="15" fill="var(--mut)">Same stuff, gentler pull</text></svg>`;

  function wedge(r) { return `M100 120L100 ${120 - r}A${r} ${r} 0 0 1 ${100 + r} 120Z`; }
  function cutaway(kind) {
    const u = nid();
    const rocky = kind === 'rocky';
    const layers = rocky
      ? [[90, '#8a6447', 'Crust', 87, -62, 34], [84, '#d9643a', 'Mantle', 62, -36, 78], [46, '#f2a43a', 'Outer core', 36, -22, 122], [22, '#ffe38a', 'Inner core', 10, -12, 162]]
      : [[90, '#efdcb6', 'Cloud tops', 88, -66, 34], [82, '#cf9f70', 'Hydrogen gas', 66, -40, 78], [58, '#9a6a4c', 'Liquid hydrogen', 40, -24, 122], [18, '#5d3d2b', 'Small core', 8, -14, 162]];
    const surf = rocky ? '<g clip-path="url(#cc' + u + ')" fill="#5e4130" opacity=".5"><circle cx="60" cy="150" r="10"/><circle cx="40" cy="105" r="7"/><circle cx="90" cy="185" r="8"/><circle cx="130" cy="165" r="6"/></g>'
      : `<g clip-path="url(#cc${u})">${[60, 80, 100, 130, 150, 175].map((y, i) => `<rect x="0" y="${y}" width="200" height="${i % 2 ? 9 : 14}" fill="${i % 2 ? '#b98654' : '#f2dfbe'}" opacity=".7"/>`).join('')}</g>`;
    return `<svg viewBox="0 0 330 250" role="img" aria-label="${rocky ? 'Inside a rocky planet: crust, mantle, outer core and inner core' : 'Inside a gas giant: cloud tops, hydrogen gas, liquid hydrogen and a small core'}">
      <defs><radialGradient id="cs${u}" cx="38%" cy="34%" r="72%"><stop offset="0" stop-color="${rocky ? '#c7926a' : '#f3e2c2'}"/><stop offset="1" stop-color="${rocky ? '#6b4430' : '#b07a4f'}"/></radialGradient>
      <radialGradient id="ch${u}" cx="34%" cy="30%" r="78%"><stop offset=".45" stop-color="#05041a" stop-opacity="0"/><stop offset="1" stop-color="#05041a" stop-opacity=".6"/></radialGradient>
      <clipPath id="cc${u}"><circle cx="100" cy="120" r="90"/></clipPath></defs>
      <circle cx="100" cy="120" r="90" fill="url(#cs${u})"/>${surf}<circle cx="100" cy="120" r="90" fill="url(#ch${u})"/>
      ${layers.map(([r, c]) => `<path d="${wedge(r)}" fill="${c}" stroke="#00000033"/>`).join('')}
      ${layers.map(([, , name, pr, ang, ly]) => {
        const a = ang * Math.PI / 180, px = 100 + pr * Math.cos(a), py = 120 + pr * Math.sin(a);
        return `<path d="M${px.toFixed(1)} ${py.toFixed(1)}L200 ${ly - 5}H206" fill="none" stroke="var(--ink)" stroke-width="1.5"/><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3" fill="var(--ink)"/>
          <text x="210" y="${ly}" font-size="15" fill="var(--ink)">${name}</text>`;
      }).join('')}
      <text x="100" y="242" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)">${rocky ? 'Rocky planet' : 'Gas giant'}</text></svg>`;
  }
  const cutaways = () => `<div class="cuts">${cutaway('rocky')}${cutaway('gas')}</div>`;

  const rocket = () => `<svg viewBox="0 0 200 270" role="img" aria-label="A rocket taking off">
    <defs><linearGradient id="rk" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#b3aed3"/></linearGradient></defs>
    <g transform="rotate(18 100 140)">
      <g class="flame"><path d="M78 200Q100 268 122 200Z" fill="#ff9b4a"/><path d="M89 200Q100 242 111 200Z" fill="#ffe08a"/></g>
      <path d="M70 148L38 206L76 196Z" fill="#ff6f61"/><path d="M130 148L162 206L124 196Z" fill="#d9503f"/>
      <path d="M100 18C136 54 141 120 131 202H69C59 120 64 54 100 18Z" fill="url(#rk)"/>
      <path d="M100 18C118 36 127 56 131 74H69C73 56 82 36 100 18Z" fill="#ff6f61"/>
      <circle cx="100" cy="112" r="19" fill="#25358a" stroke="#dcd8f2" stroke-width="7"/><ellipse cx="94" cy="106" rx="6" ry="4" fill="#fff" opacity=".6"/>
      <rect x="96" y="168" width="8" height="40" rx="3" fill="#d9503f"/></g></svg>`;

  function badge(name, date) {
    const u = nid();
    return `<svg viewBox="0 0 240 300" role="img" aria-label="${name} badge">
      <defs><radialGradient id="md${u}" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ffe7a3"/><stop offset="1" stop-color="#ff8a3d"/></radialGradient>
      <path id="arc${u}" d="M37 120A83 83 0 0 1 203 120"/></defs>
      <path d="M78 190L58 292L92 274L110 296L120 200Z" fill="#7a6cff"/><path d="M162 190L182 292L148 274L130 296L120 200Z" fill="#5a4ce0"/>
      <circle cx="120" cy="120" r="94" fill="url(#md${u})"/><circle cx="120" cy="120" r="72" fill="#1b1845"/>
      ${starDots(120, 120, 14, 11).replace(/cx="([\d.]+)" cy="([\d.]+)"/g, (m, x, y) => `cx="${(+x + 60).toFixed(1)}" cy="${(+y + 60).toFixed(1)}"`)}
      <g transform="translate(120 122) scale(.28)">${planet('saturn').replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
      <text font-size="15" font-weight="700" fill="#2a1406" font-family="Lexend,system-ui,sans-serif"><textPath href="#arc${u}" startOffset="50%" text-anchor="middle">${name}</textPath></text>
      <text x="120" y="208" text-anchor="middle" font-size="13" font-weight="600" fill="#2a1406" font-family="Lexend,system-ui,sans-serif">${date}</text></svg>`;
  }

  const logo = () => `<svg width="34" height="34" viewBox="-24 -24 48 48" aria-hidden="true">${ball('saturn', 0, 0, 10)}</svg>`;

  window.ART = { bg: () => starfield(), planet, ball, mini, sun, hero, lineup, orbits, scales, cutaways, rocket, badge, starfield, logo };
})();
