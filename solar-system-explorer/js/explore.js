/* The main interactive for Solar System Explorer. kit.js calls render() and stop(). */
(() => {
  const S = window.SITE, A = window.ART, P = S.planets, M = S.moon;
  const ids = P.map(p => p.id);
  const byId = Object.fromEntries(P.map(p => [p.id, p]));
  const $ = (s, r = document) => r.querySelector(s);
  const tabs = [['map', 'Orbit map'], ['planets', 'Planets'], ['calc', 'Weight and age'], ['compare', 'Compare'], ['mission', 'Mission']];
  const SPEED = [[1, '1 day'], [7, '1 week'], [30, '1 month'], [100, '100 days'], [365.25, '1 year'], [1000, '1,000 days'], [3652.5, '10 years']];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nth = i => ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'][i];
  const num = (v, d = 0) => v.toLocaleString('en-GB', { maximumFractionDigits: d, minimumFractionDigits: d });

  let st, ex, sec, raf = 0, ro = null;

  function render(app, h, state) {
    st = state;
    ex = st.ex = Object.assign({ tab: 'map', pl: null, seen: [], days: 0, play: !still, zoom: 35, speed: 3, real: false,
      mass: 40, age: 11, jump: 30, show: 'weight', pview: 'tour', tourAt: 0, photo: true, a: 'earth', b: 'jupiter', mis: {}, sel: 0, checked: false }, st.ex || {});
    if (ids.includes(h)) { ex.tab = 'planets'; ex.pl = h; } else ex.pl = null;
    app.innerHTML = `<section class="band"><div class="wrap">
      <p class="tag">Explore</p>
      <h2 tabindex="-1">Explore the solar system</h2>
      <p>Try all five activities. Tap a tab to switch. <span id="x-seen"></span></p>
      <div class="tabs scroll" role="tablist" aria-label="Activities">${tabs.map(([k, l]) =>
        `<button role="tab" id="tab-${k}" data-tab="${k}" aria-selected="${ex.tab === k}">${l}</button>`).join('')}</div>
      <div id="xp" role="tabpanel"></div>
      <div class="navrow"><button data-go="lesson-${S.lessons.length}" id="back">Back</button><button class="main" data-act="toquiz" id="next">I'm ready for the quiz</button></div>
    </div></section>`;
    sec = app.firstElementChild;
    sec.addEventListener('click', click);
    sec.addEventListener('input', input);
    sec.addEventListener('change', input);
    show();
  }

  function show() {
    stop();
    if (!ex.seen.includes(ex.tab)) ex.seen.push(ex.tab);
    sec.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === ex.tab));
    $('#x-seen', sec).textContent = `You have tried ${ex.seen.length} of 5.`;
    const box = $('#xp', sec);
    if (ex.tab === 'map') map(box);
    else if (ex.tab === 'planets') ex.pl ? fact(box, ex.pl) : planets(box);
    else if (ex.tab === 'calc') calc(box);
    else if (ex.tab === 'compare') compare(box);
    else mission(box);
  }

  function stop() {
    cancelAnimationFrame(raf); raf = 0;
    if (ro) { ro.disconnect(); ro = null; }
    if (io) { io.disconnect(); io = null; }
  }

  /* ---------- orbit map ---------- */
  let cv, ctx, W = 0, H = 0, pos = [], lastT = 0, lastLaps = '';
  function map(box) {
    box.innerHTML = `<div class="mapwrap"><canvas id="orbit" role="img" aria-label="Moving map of the eight planets going around the Sun. Tap a planet to read about it."></canvas></div>
      <p class="cap" id="m-note"></p>
      <div class="tools">
        <button class="main" id="m-play"></button>
        <button id="m-reset">Back to day 0</button>
        <button id="m-real" aria-pressed="${ex.real}">Real distances</button>
        <label class="rng" for="m-zoom">Zoom <input id="m-zoom" type="range" min="0" max="100" value="${ex.zoom}"></label>
        <label class="rng" for="m-speed">Speed <input id="m-speed" type="range" min="0" max="6" step="1" value="${ex.speed}"> <output id="m-sp"></output></label>
      </div>
      <p class="day" id="m-day"></p>
      <p class="cap">Times each planet has gone all the way round:</p>
      <div class="laps" id="m-laps"></div>
      <p>Tap a planet on the map, or pick one here:</p>
      <div class="chips">${P.map(p => `<a class="btn chip" href="#${p.id}">${A.mini(p.id, 24)}${p.name}</a>`).join('')}</div>`;
    cv = $('#orbit', box); ctx = cv.getContext('2d');
    lastLaps = '';
    cv.addEventListener('click', e => {
      const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      let best = null, bd = 1e9;
      pos.forEach(p => { const d = Math.hypot(p.x - x, p.y - y); if (d < Math.max(p.r + 10, 24) && d < bd) { bd = d; best = p; } });
      if (best) location.hash = best.id;
    });
    ro = new ResizeObserver(() => { size(); draw(); });
    ro.observe(cv);
    mapTools();
    kick();
  }
  function size() {
    const dpr = window.devicePixelRatio || 1;
    W = cv.clientWidth;
    H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function mapTools() {
    $('#m-play').textContent = ex.play ? 'Pause' : 'Play';
    $('#m-real').setAttribute('aria-pressed', ex.real);
    $('#m-sp').textContent = SPEED[ex.speed][1] + ' a second';
    $('#m-note').textContent = ex.real
      ? 'Distances are to scale. The planets are drawn far bigger than real so you can see them. Zoom in to find the inner planets.'
      : 'Not to scale: the planets are spaced out evenly so they all fit. Press Real distances to see how far apart they really are.';
  }
  const zoomF = () => { const [a, b] = ex.real ? [1, 30] : [.7, 3]; return a * Math.pow(b / a, ex.zoom / 100); };
  function radius(i) {
    const R = Math.min(W, H) / 2 - 22, z = zoomF();
    return ex.real ? P[i].au * (R / 30.2) * z : (R * .18 + i * R * .82 / 7) * z;
  }
  function draw() {
    if (!W) return;
    const cx = W / 2, cy = H / 2, z = zoomF();
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    P.forEach((p, i) => {
      const r = radius(i);
      if (r > Math.hypot(W, H)) return;
      ctx.strokeStyle = 'rgba(190,185,255,.25)';
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    });
    const sr = ex.real ? Math.min(30, 5 * Math.sqrt(z)) : Math.min(42, 15 * Math.sqrt(z));
    let g = ctx.createRadialGradient(cx, cy, sr * .5, cx, cy, sr * 2.6);
    g.addColorStop(0, 'rgba(255,190,90,.5)'); g.addColorStop(1, 'rgba(255,120,60,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, sr * 2.6, 0, Math.PI * 2); ctx.fill();
    g = ctx.createRadialGradient(cx - sr * .3, cy - sr * .3, sr * .1, cx, cy, sr);
    g.addColorStop(0, '#fff6cf'); g.addColorStop(.5, '#ffd15a'); g.addColorStop(1, '#ff8a2b');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, sr, 0, Math.PI * 2); ctx.fill();

    pos = [];
    const boxes = [], big = W > 640 ? 1.25 : 1;
    ctx.font = '600 13px Lexend, system-ui, sans-serif';
    ctx.textAlign = 'center';
    P.forEach((p, i) => {
      const r = radius(i), a = i * 2.3 + 2 * Math.PI * ex.days / p.yearD;
      const x = cx + r * Math.cos(a), y = cy - r * Math.sin(a), pr = p.size * big;
      if (x < -40 || x > W + 40 || y < -40 || y > H + 40) return;
      if (p.id === 'saturn') {
        ctx.strokeStyle = 'rgba(220,200,154,.85)'; ctx.lineWidth = pr * .35;
        ctx.beginPath(); ctx.ellipse(x, y, pr * 2.1, pr * .6, -.3, 0, Math.PI * 2); ctx.stroke(); ctx.lineWidth = 1;
      }
      const ux = r ? (cx - x) / r : 0, uy = r ? (cy - y) / r : 0; // highlight faces the Sun
      const pg = ctx.createRadialGradient(x + ux * pr * .45, y + uy * pr * .45, pr * .1, x, y, pr);
      pg.addColorStop(0, p.c1); pg.addColorStop(1, p.c2);
      ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(x, y, pr, 0, Math.PI * 2); ctx.fill();
      pos.push({ id: p.id, x, y, r: pr });
      const w = ctx.measureText(p.name).width, lb = { x: x - w / 2 - 3, y: y + pr + 4, w: w + 6, h: 16 };
      if (!boxes.some(b => lb.x < b.x + b.w && b.x < lb.x + lb.w && lb.y < b.y + b.h && b.y < lb.y + lb.h) && sr + 4 < Math.hypot(x - cx, y + pr + 12 - cy)) {
        boxes.push(lb);
        ctx.fillStyle = '#e6e3ff'; ctx.fillText(p.name, x, y + pr + 16);
      }
    });
    $('#m-day').textContent = `Day ${num(Math.floor(ex.days))}: ${num(ex.days / 365.25, 1)} Earth years have passed`;
    const laps = P.map(p => `<span>${p.name} ${num(Math.floor(ex.days / p.yearD))}</span>`).join('');
    if (laps !== lastLaps) { $('#m-laps').innerHTML = laps; lastLaps = laps; }
  }
  function frame(t) {
    if (!cv || !cv.isConnected) { raf = 0; return; }
    const dt = lastT ? Math.min(.1, (t - lastT) / 1000) : 0;
    lastT = t;
    if (ex.play) ex.days += dt * SPEED[ex.speed][0];
    draw();
    raf = ex.play ? requestAnimationFrame(frame) : 0;
  }
  function kick() { lastT = 0; if (!raf) raf = requestAnimationFrame(frame); }

  /* ---------- planets: a sideways tour, or all of them at once ---------- */
  // how long sunlight takes to reach each planet (light covers about 18 million km a minute)
  const light = p => { const m = p.dist / 17.99; return m < 60 ? `${num(m, m < 10 ? 1 : 0)} minutes` : `${Math.floor(m / 60)} hour${m < 120 ? '' : 's'} ${Math.round(m % 60)} minutes`; };
  // place on the distance line, squeezed (square root) so the inner planets fit
  const TRIP = P.map(p => 6 + 90 * Math.sqrt(p.au / 30.1));
  const MOONNOTE = { earth: 'Earth\'s one Moon', mars: 'Mars\'s two small moons, Phobos and Deimos', jupiter: '3 of Jupiter\'s 95+ moons', saturn: '3 of Saturn\'s 270+ moons', uranus: '3 of Uranus\'s 28+ moons', neptune: '3 of Neptune\'s 16 moons' };
  let io = null;
  const PH = S.photos;
  // a real NASA photo of the planet, from images/
  const photo = id => {
    const f = PH[id];
    return `<img class="real${f.w / f.h > 1.5 ? ' wide' : ''}" src="images/${id}.jpg" width="${f.w}" height="${f.h}" alt="Real photo of ${byId[id].name}, taken by ${f.by}" loading="lazy" decoding="async">`;
  };

  function planets(box) {
    if (io) { io.disconnect(); io = null; }
    const seg = `<div class="segrow"><div class="seg" role="group" aria-label="How to show the planets">${[['tour', 'Planet tour'], ['grid', 'See them all']].map(([k, l]) =>
      `<button data-pview="${k}" aria-pressed="${ex.pview === k}">${l}</button>`).join('')}</div>
      <div class="seg" role="group" aria-label="Pictures">${[['1', 'Real photos'], ['0', 'Moving drawings']].map(([k, l]) =>
      `<button data-photo="${k}" aria-pressed="${(ex.photo ? '1' : '0') === k}">${l}</button>`).join('')}</div></div>`;
    if (ex.pview === 'grid') {
      box.innerHTML = seg + `<div class="pgrid">${P.map((p, i) => `<a class="pcard" href="#${p.id}" style="--i:${i}">${ex.photo ? photo(p.id) : A.planet(p.id, { spin: true })}<b>${p.name}</b><span>${p.kind}, ${nth(i)} from the Sun</span></a>`).join('')}</div>
        <p class="cap">${ex.photo ? 'Real photos from spacecraft and telescopes. Open a planet to find out who took each one.' : 'Watch them spin: Jupiter turns fastest, Venus turns backwards and Uranus rolls on its side.'}</p>`;
      return;
    }
    box.innerHTML = seg + `<div class="tour" id="tour">
        <div class="tstars far" style="background-image:${A.starfield(21, 60, 380)}"></div>
        <div class="tstars near" style="background-image:${A.starfield(5, 18, 300)}"></div>
        <div class="track" id="track" tabindex="0" aria-label="Planet tour. Swipe, or use the arrow keys or the buttons below.">
        ${P.map((p, i) => `<article class="slide${i ? '' : ' first'}" data-i="${i}" style="--c:${p.c1}" aria-label="${p.name}, ${i + 1} of 8">
          ${ex.photo ? `<figure class="sart photo">${photo(p.id)}<figcaption class="cap">Real photo taken by ${PH[p.id].by}. Credit: ${PH[p.id].credit}</figcaption></figure>`
            : `<figure class="sart">${A.planet(p.id, { spin: true, moons: true })}</figure>`}
          <div class="stxt">
            <p class="tag">${nth(i)} from the Sun · ${p.kind}</p>
            <h3>${p.name}</h3>
            <p>${p.say.split('. ')[0]}.</p>
            <p class="sl">Sunlight takes <b>${light(p)}</b> to get here.</p>
            <a class="btn main" href="#${p.id}">Open ${p.name}'s page</a>
          </div></article>`).join('')}
        </div>
      </div>
      <div class="trip" aria-hidden="true">
        <span class="tline"></span><span class="tsun"></span>
        ${P.map((p, i) => `<span class="tdot${i % 2 ? ' up' : ''}" style="left:${TRIP[i].toFixed(1)}%;--c:${p.c1}"><i></i><em>${p.name}</em></span>`).join('')}
        <span class="ship" id="ship">${A.rocket()}</span>
      </div>
      <div class="tourbar"><button id="t-prev">Previous</button><span id="t-pos" aria-live="polite"></span><button class="main" id="t-next">Next planet</button></div>
      <p class="cap">The rocket shows how far from the Sun you are. The line is squeezed so the inner planets fit: the real gaps out past Jupiter are much bigger.</p>`;
    const track = $('#track', box), tour = $('#tour', box), ship = $('#ship', box);
    const at = () => Math.round(track.scrollLeft / track.clientWidth);
    const goTo = i => track.scrollTo({ left: Math.max(0, Math.min(7, i)) * track.clientWidth, behavior: still ? 'auto' : 'smooth' });
    const update = () => {
      const f = track.scrollLeft / (track.clientWidth || 1), i = Math.min(7, Math.floor(f)), t = f - i;
      tour.style.setProperty('--p', track.scrollLeft.toFixed(0));
      ship.style.left = (TRIP[i] + ((TRIP[Math.min(7, i + 1)] - TRIP[i]) * t)).toFixed(2) + '%';
      const n = Math.min(7, Math.round(f));
      ex.tourAt = n;
      $('#t-pos').textContent = `${P[n].name}: ${n + 1} of 8`;
      $('#t-prev').disabled = n === 0;
      $('#t-next').disabled = n === 7;
    };
    track.scrollLeft = (ex.tourAt || 0) * track.clientWidth;
    update();
    track.addEventListener('scroll', update, { passive: true });
    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); goTo(at() + (e.key === 'ArrowRight' ? 1 : -1)); }
    });
    $('#t-prev').onclick = () => goTo(at() - 1);
    $('#t-next').onclick = () => goTo(at() + 1);
    io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting)), { root: track, threshold: .55 });
    track.querySelectorAll('.slide').forEach(s => io.observe(s));
  }

  function fact(box, id) {
    const i = ids.indexOf(id), p = byId[id], prev = P[i - 1], next = P[i + 1];
    const w = ex.mass * p.g;
    ex.tourAt = i;
    const facts = [
      ['Distance from the Sun', `${num(p.dist, p.dist < 100 ? 1 : 0)} million km`],
      ['One year (trip round the Sun)', p.year],
      ['One day (sunrise to sunrise)', p.day],
      ['Gravity', `${p.g} × Earth's`],
      ['Width', `${num(p.diam)} km`],
      ['Moons', p.moonsT],
      ['Temperature', p.temp],
      ['Sunlight takes', light(p)],
      ['Your weight here', `${num(w, w < 10 ? 1 : 0)} kg on a scale*`]
    ];
    box.innerHTML = `<article class="fact" style="--c:${p.c1}">
      <a class="btn ghost" href="#explore">Back to the tour</a>
      <div class="two">
        <div class="leftcol">
          <figure class="photo">${photo(id).replace(' loading="lazy"', '')}
            <figcaption><b>The real ${p.name}.</b> ${PH[id].cap}<span class="credit">Credit: ${PH[id].credit}</span></figcaption></figure>
          <figure class="big"><div class="float">${A.planet(id, { spin: true, moons: true })}</div>
            <figcaption class="cap"><b>How it moves.</b> ${MOONNOTE[id] ? 'Showing ' + MOONNOTE[id] + '.' : `${p.name} has no moons.`}${id === 'venus' ? ' Venus spins backwards.' : id === 'uranus' ? ' Uranus spins on its side.' : ''}</figcaption></figure>
        </div>
        <div>
          <p class="tag">${p.kind}, ${nth(i)} from the Sun</p>
          <h2>${p.name}</h2>
          <p class="say lead" id="say-${id}">${p.say}</p>
          <div class="voice" data-t="say-${id}"></div>
          <dl class="facts">${facts.map(([t, v], j) => `<div style="--i:${j}"><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl>
          <p class="fun"><b>Fun fact:</b> ${p.fun}</p>
          <p class="cap">*If a scale shows ${num(ex.mass)} kg for you on Earth. Change it in Weight and age.${i > 3 ? ' Giant planets have no ground, so this is at the cloud tops.' : ''}</p>
        </div>
      </div>
      <div class="navrow">${prev ? `<a class="btn" href="#${prev.id}">Back to ${prev.name}</a>` : '<span></span>'}${next ? `<a class="btn" href="#${next.id}">On to ${next.name}</a>` : '<a class="btn" href="#explore">Back to the tour</a>'}</div>
    </article>`;
  }

  /* ---------- weight, age and jump calculator ---------- */
  const worlds = [...P.slice(0, 3), M, ...P.slice(3)];
  function calc(box) {
    box.innerHTML = `<div class="calc">
      <div class="inputs">
        <label for="c-mass">What a scale shows for you on Earth (kg)<input id="c-mass" type="number" inputmode="decimal" min="1" max="200" value="${ex.mass}"></label>
        <label for="c-age">Your age in Earth years<input id="c-age" type="number" inputmode="decimal" min="1" max="120" value="${ex.age}"></label>
        <label for="c-jump">How high you can jump on Earth (cm)<input id="c-jump" type="number" inputmode="decimal" min="1" max="150" value="${ex.jump}"></label>
      </div>
      <div class="seg" role="group" aria-label="What to show">
        ${[['weight', 'Weight'], ['age', 'Age'], ['jump', 'Jump height']].map(([k, l]) => `<button data-show="${k}" aria-pressed="${ex.show === k}">${l}</button>`).join('')}
      </div>
      <p id="c-note" class="lead"></p>
      <div class="bars" id="c-bars"></div>
      <p class="cap">The starting numbers are only examples. Nothing you type is saved or sent anywhere.</p>
    </div>`;
    bars();
  }
  function bars() {
    const m = ex.mass, k = ex.show;
    const val = w => k === 'weight' ? m * w.g : k === 'jump' ? ex.jump / w.g : (w.yearD ? ex.age * 365.25 / w.yearD : null);
    const fmt = (w, v) => {
      if (v === null) return 'Same as Earth';
      if (k === 'weight') return num(v, v < 10 ? 1 : 0) + ' kg';
      if (k === 'jump') return v < 100 ? num(v) + ' cm' : num(v / 100, 1) + ' m';
      return num(v, v < 1 ? 2 : 1) + (v === 1 ? ' year' : ' years');
    };
    const vals = worlds.map(w => val(w) ?? val(byId.earth));
    const max = Math.max(...vals);
    $('#c-note').textContent = k === 'weight'
      ? `Your mass is ${num(m)} kg on every world. Only the pull of gravity changes, so a scale shows a different number.`
      : k === 'age'
        ? 'Your age on each planet, counted in that planet\'s years. On Mercury you would have a birthday every 88 days. On Neptune your first birthday would come after 165 Earth years.'
        : 'Weaker gravity pulls you back down more gently, so the same push sends you higher. A small car is about 1.5 m tall: could you clear it on the Moon?';
    $('#c-bars').innerHTML = worlds.map((w, i) => `<div class="brow${w.id === 'moon' ? ' moonrow' : ''}">
      <span class="nm">${A.mini(w.id, 26)}${w.name}</span>
      <span class="bar"><i style="width:${Math.max(1.5, vals[i] / max * 100).toFixed(1)}%;background:${w.c1}"></i></span>
      <b>${fmt(w, val(w))}</b></div>`).join('');
  }

  /* ---------- compare ---------- */
  function compare(box) {
    const opts = sel => P.map(p => `<option value="${p.id}"${p.id === sel ? ' selected' : ''}>${p.name}</option>`).join('');
    box.innerHTML = `<div class="cmp">
      <div class="pick">
        <label for="x-a">First planet<select id="x-a">${opts(ex.a)}</select></label>
        <label for="x-b">Second planet<select id="x-b">${opts(ex.b)}</select></label>
        <button id="x-swap">Swap</button>
      </div>
      <figure class="sizes" id="x-size"></figure>
      <div id="x-rows"></div>
    </div>`;
    cmpDraw();
  }
  function cmpDraw() {
    const a = byId[ex.a], b = byId[ex.b], dm = Math.max(a.diam, b.diam);
    const ra = Math.max(2, 100 * a.diam / dm), rb = Math.max(2, 100 * b.diam / dm);
    $('#x-size').innerHTML = `<svg viewBox="0 0 600 240" role="img" aria-label="${a.name} and ${b.name} drawn to the same scale">
      ${A.ball(a.id, 165, 120, ra)}${A.ball(b.id, 435, 120, rb)}</svg>
      <figcaption class="caps"><span>${a.name}</span><span>${b.name}</span></figcaption>
      <p class="cap">Drawn to the same scale, so you can compare their real sizes.</p>`;
    const ratio = (key, say) => {
      if (a.id === b.id) return 'Pick two different planets to compare.';
      const [hi, lo] = a[key] >= b[key] ? [a, b] : [b, a];
      const r = hi[key] / lo[key];
      return r < 1.05 ? `${a.name} and ${b.name} are almost the same.` : say(hi.name, lo.name, num(r, r < 20 ? 1 : 0));
    };
    const rows = [
      ['Width', 'diam', p => num(p.diam) + ' km', p => p.diam, ratio('diam', (h, l, r) => `${h} is ${r} times as wide as ${l}.`)],
      ['Distance from the Sun', 'dist', p => num(p.dist, p.dist < 100 ? 1 : 0) + ' million km', p => p.dist, ratio('dist', (h, l, r) => `${h} is ${r} times as far from the Sun as ${l}.`)],
      ['One year', 'yearD', p => p.year, p => p.yearD, ratio('yearD', (h, l, r) => `A year on ${h} is ${r} times as long as a year on ${l}.`)],
      ['Gravity', 'g', p => p.g + ' × Earth\'s', p => p.g, ratio('g', (h, l, r) => `${h} pulls ${r} times as hard as ${l}.`)],
      ['Average temperature', 'tempAvg', p => p.tempAvg + ' °C', p => p.tempAvg + 230, ''],
      ['Moons', 'moons', p => p.moonsT, p => p.moons, '']
    ];
    $('#x-rows').innerHTML = rows.map(([t, , f, v, line]) => {
      const mx = Math.max(v(a), v(b)) || 1;
      return `<div class="crow"><h3>${t}</h3>${[a, b].map(p => `<div class="brow"><span class="nm">${A.mini(p.id, 26)}${p.name}</span>
        <span class="bar"><i style="width:${Math.max(1.5, v(p) / mx * 100).toFixed(1)}%;background:${p.c1}"></i></span><b>${f(p)}</b></div>`).join('')}
        ${line ? `<p class="cap">${line}</p>` : ''}</div>`;
    }).join('');
  }

  /* ---------- mission ---------- */
  function mission(box) {
    const T = S.travellers, done = Object.keys(ex.mis).length;
    const score = T.filter((t, i) => ex.mis[i] === t.ans).length;
    box.innerHTML = `<div class="mhead"><figure class="rocket">${A.rocket()}</figure><div>
        <h3>Mission control</h3>
        <p>Eight travellers each want a trip. Tap a traveller, then tap the planet that suits them best. Each planet is used once.</p>
        <p class="fb" id="mi-fb" aria-live="polite">${ex.checked ? (score === 8 ? '<b>Mission complete!</b> Every traveller is on the right planet.' : `<b>${score} of 8 right.</b> Read the tips on the red cards, change those matches and check again.`) : `${done} of 8 matched.`}</p>
      </div></div>
      <div class="mgrid">
        <div class="trav">${T.map((t, i) => {
          const a = ex.mis[i], ok = a === t.ans;
          return `<button class="tcard${ex.sel === i ? ' sel' : ''}${ex.checked && a ? (ok ? ' right' : ' wrong') : ''}" data-t="${i}" aria-pressed="${ex.sel === i}">
            <span class="av" style="background:${t.col}">${t.name[0]}</span><b>${t.name}</b><span>“${t.wish}”</span>
            <em>${a ? 'Going to ' + byId[a].name : 'Not matched yet'}${ex.checked && a ? (ok ? '. Right!' : '. Not the best match.') : ''}</em>
            ${ex.checked && a && !ok ? '<small>Tip: open the planet pages and read the facts again.</small>' : ''}
            ${ex.checked && ok ? `<small>${t.why}</small>` : ''}</button>`;
        }).join('')}</div>
        <div class="dest" aria-label="Planets">${P.map(p => {
          const used = Object.values(ex.mis).includes(p.id);
          return `<button data-p="${p.id}" class="${used ? 'used' : ''}">${A.mini(p.id, 34)}<span>${p.name}</span></button>`;
        }).join('')}</div>
      </div>
      <div class="row"><button class="main" id="mi-check"${done < 8 ? ' disabled' : ''}>Check my matches</button><button id="mi-reset">Start again</button></div>`;
  }

  /* ---------- events ---------- */
  function click(e) {
    const t = e.target.closest('button, a');
    if (!t) return;
    if (t.dataset.tab) {
      ex.tab = t.dataset.tab; ex.pl = null;
      if (location.hash !== '#explore') history.replaceState(null, '', '#explore');
      show(); return;
    }
    if (t.dataset.pview) { ex.pview = t.dataset.pview; planets($('#xp')); return; }
    if (t.dataset.photo) { ex.photo = t.dataset.photo === '1'; planets($('#xp')); return; }
    if (t.id === 'm-play') { ex.play = !ex.play; mapTools(); kick(); }
    if (t.id === 'm-reset') { ex.days = 0; draw(); }
    if (t.id === 'm-real') { ex.real = !ex.real; ex.zoom = ex.real ? 0 : 35; $('#m-zoom').value = ex.zoom; mapTools(); draw(); }
    if (t.dataset.show) { ex.show = t.dataset.show; sec.querySelectorAll('[data-show]').forEach(b => b.setAttribute('aria-pressed', b === t)); bars(); }
    if (t.id === 'x-swap') { [ex.a, ex.b] = [ex.b, ex.a]; $('#x-a').value = ex.a; $('#x-b').value = ex.b; cmpDraw(); }
    if (t.dataset.t) { ex.sel = +t.dataset.t; mission($('#xp')); }
    if (t.dataset.p) {
      for (const k in ex.mis) if (ex.mis[k] === t.dataset.p) delete ex.mis[k];
      ex.mis[ex.sel] = t.dataset.p;
      ex.checked = false;
      const nextFree = S.travellers.findIndex((_, i) => !ex.mis[i]);
      if (nextFree > -1) ex.sel = nextFree;
      mission($('#xp'));
    }
    if (t.id === 'mi-check') { ex.checked = true; mission($('#xp')); }
    if (t.id === 'mi-reset') { ex.mis = {}; ex.sel = 0; ex.checked = false; mission($('#xp')); }
  }
  function input(e) {
    const t = e.target, v = parseFloat(t.value);
    if (t.id === 'm-zoom') { ex.zoom = +t.value; draw(); }
    if (t.id === 'm-speed') { ex.speed = +t.value; mapTools(); }
    if (/^c-/.test(t.id) && v > 0 && v <= +t.max) { ex[t.id.slice(2)] = v; bars(); }
    if (t.id === 'x-a' || t.id === 'x-b') { ex[t.id.slice(2)] = t.value; cmpDraw(); }
  }

  window.EXPLORE = { ids, render, stop };
})();
