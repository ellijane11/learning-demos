/* Volcano and Earthquake Lab: plate mover, eruption lab, epicentre finder, shake table, world map and safety practice.
   kit.js calls render() and stop(). */
(() => {
  const S = window.SITE, A = window.ART;
  const $ = (s, r = document) => r.querySelector(s);
  const kit = () => window.KIT || { sfx() {} };
  const tabs = [['plates', 'Plate mover'], ['erupt', 'Eruption lab'], ['epi', 'Epicentre finder'], ['shake', 'Shake table'], ['map', 'World map'], ['safety', 'Stay safe']];
  const KINDS = { apart: ['Moving apart', 'The plates pull apart. Magma rises into the gap, cools and makes new crust. Volcanoes here are usually gentle. Example: Iceland.'],
    together: ['Pushing together', 'The heavier ocean plate sinks under the continent. It melts as it goes down, and the magma rises to feed explosive volcanoes. Earthquakes are common too. Example: Japan.'],
    slide: ['Sliding past', 'The plates try to slide past each other but get stuck. Stress builds up until they suddenly jerk free, which is an earthquake. No volcanoes here. Example: the San Andreas Fault.'] };
  const GOALS = [['ooze', 'Make it ooze gently'], ['fountain', 'Make a lava fountain'], ['explode', 'Make it explode']];
  const SPEED = 8; // km travelled per second of gap between the first and second waves (simplified)
  const ORDER = ['drop', 'cover', 'hold'];
  let st, ex, sec, timers = [];
  const later = (f, ms) => timers.push(setTimeout(f, ms));
  const pct = v => Math.round(v * 100);

  function newRound() {
    const stn = [[[90, 80], [390, 70], [230, 250]], [[80, 220], [380, 230], [250, 60]], [[60, 120], [300, 40], [400, 260]]][ex ? ex.round % 3 : 0];
    let e; do e = [70 + Math.random() * 340, 50 + Math.random() * 190]; while (stn.some(([x, y]) => Math.hypot(x - e[0], y - e[1]) < 60));
    const gaps = stn.map(([x, y]) => Math.round(Math.hypot(x - e[0], y - e[1]) / 2 / SPEED * 10) / 10); // 40 px = 20 km
    return { stn, epi: e, gaps, drawn: [false, false, false], guess: null, found: false, tries: 0, cur: [240, 160] };
  }
  function render(app, h, state) {
    st = state;
    ex = st.ex = Object.assign({ tab: 'plates', seen: [], kind: 'apart', k: .3, kinds: [], thick: .3, gas: .3, erupted: false, goals: [], log: [],
      round: 0, rounds: 0, ep: null, floors: 5, braced: false, iso: false, wide: false, power: 3, fate: null, tests: [], mission: false,
      layers: ['plates', 'volc', 'quake'], pick: null, places: [], noticed: false, seq: [], drill: 'idle', hold: 10, ans: {} }, st.ex || {});
    if (!ex.ep) ex.ep = newRound();
    app.innerHTML = `<section class="band"><div class="wrap">
      <p class="tag">${S.exploreLabel}</p>
      <h2 tabindex="-1">The Earth lab</h2>
      <p>${S.exploreJourney}. <span id="x-seen"></span></p>
      <div class="tabs scroll" role="tablist" aria-label="Activities">${tabs.map(([k, l]) => `<button role="tab" data-tab="${k}" aria-selected="${ex.tab === k}">${l}</button>`).join('')}</div>
      <div id="xp" role="tabpanel"></div>
      <div class="navrow"><button data-go="lesson-${S.lessons.length}" id="back">Back</button><button class="main" data-act="toquiz" id="next">I'm ready for the quiz</button></div>
    </div></section>`;
    sec = app.firstElementChild;
    sec.addEventListener('click', click);
    sec.addEventListener('input', input);
    sec.addEventListener('keydown', key);
    show();
  }
  function stop() { timers.forEach(clearTimeout); timers = []; if (ex) { if (ex.drill === 'holding') ex.drill = 'idle'; ex.fate = ex.fate === 'shaking' ? null : ex.fate; } }
  function show() {
    if (!ex.seen.includes(ex.tab)) ex.seen.push(ex.tab);
    sec.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === ex.tab));
    $('#x-seen', sec).textContent = `You have tried ${ex.seen.length} of ${tabs.length}.`;
    ({ plates, erupt, epi, shake, map, safety })[ex.tab]($('#xp', sec));
  }

  /* ---------- plate mover ---------- */
  function plates(box) {
    const [name, d] = KINDS[ex.kind];
    box.innerHTML = `<p class="lead">Pick a boundary, then move the plates and watch what happens.</p>
      <div class="seg" role="group" aria-label="Kind of boundary">${Object.entries(KINDS).map(([k, [n]]) => `<button data-kind="${k}" aria-pressed="${ex.kind === k}">${n}${ex.kinds.includes(k) ? ' ✓' : ''}</button>`).join('')}</div>
      <div class="wgrid"><figure class="panel" id="pfig">${A.plates(ex.kind, ex.k, { jolt: ex.kind === 'slide' && ex.k > .95 })}</figure>
        <div class="panel"><h3>${name}</h3><p>${d}</p>
          <label class="rng"><span>Move the plates</span><input type="range" id="pk" min="0" max="100" value="${pct(ex.k)}" aria-label="How far the plates have moved"></label>
          <button class="main" data-pmove>Move them for me</button>
          <p class="cap">You have tried ${ex.kinds.length} of 3 boundaries.</p></div></div>`;
  }
  function setK(k) { ex.k = k; const f = $('#pfig', sec); if (f) f.innerHTML = A.plates(ex.kind, k, { jolt: ex.kind === 'slide' && k > .95 }); const r = $('#pk', sec); if (r) r.value = pct(k); }
  function tried() { if (!ex.kinds.includes(ex.kind)) { ex.kinds.push(ex.kind); const b = sec.querySelector(`[data-kind="${ex.kind}"]`); if (b) b.textContent = KINDS[ex.kind][0] + ' ✓'; } }

  /* ---------- eruption lab ---------- */
  const style = () => { const E = ex.thick * .6 + ex.gas * .4; return E < .4 ? 'ooze' : E < .68 ? 'fountain' : 'explode'; };
  const word = v => v < .35 ? 'low' : v < .7 ? 'medium' : 'high';
  const RES = { ooze: 'Lava oozes out and flows gently down the sides. The gas escapes easily.', fountain: 'Lava sprays up in a fountain with some ash. Some gas is trapped.', explode: 'Boom! Trapped gas bursts out, blasting magma into a tall column of ash and rock.' };
  function erupt(box) {
    const s = style();
    box.innerHTML = `<p class="lead">Change the magma, then press Erupt. Can you make all three kinds of eruption?</p>
      <div class="wgrid"><figure class="panel" id="vfig">${A.volcano(ex.thick, ex.gas, { erupt: ex.erupted })}</figure>
        <div class="panel">
          <label class="rng"><span>Magma thickness: <b id="tv">${word(ex.thick)}</b></span><input type="range" id="thick" min="0" max="100" value="${pct(ex.thick)}" aria-label="Magma thickness, from runny to thick"></label>
          <label class="rng"><span>Gas in the magma: <b id="gv">${word(ex.gas)}</b></span><input type="range" id="gas" min="0" max="100" value="${pct(ex.gas)}" aria-label="Amount of gas in the magma"></label>
          <button class="main big" data-erupt>${ex.erupted ? 'Reset the volcano' : 'Erupt!'}</button>
          <p class="fb ${ex.erupted ? 'good' : ''}" id="eres" aria-live="polite">${ex.erupted ? RES[s] : 'Notice how the shape of the volcano changes: thick magma builds steep cones.'}</p>
          <ul class="egoals">${GOALS.map(([k, l]) => `<li class="${ex.goals.includes(k) ? 'done' : ''}">${ex.goals.includes(k) ? '✓' : '○'} ${l}</li>`).join('')}</ul>
          ${ex.log.length ? `<table class="log"><caption>Your tests</caption><tr><th>Thickness</th><th>Gas</th><th>Result</th></tr>${ex.log.slice(-5).map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>` : ''}
        </div></div>`;
  }

  /* ---------- epicentre finder ---------- */
  function epi(box) {
    const r = ex.ep, all = r.drawn.every(Boolean);
    const circles = r.stn.map((_, i) => r.drawn[i] ? r.gaps[i] * SPEED * 2 : 0);
    const msg = r.found ? `<b>Found it!</b> All three circles meet here, ${r.tries === 1 ? 'first try' : `after ${r.tries} tries`}.`
      : r.guess ? '<b>Not quite.</b> Look for the one point where all three circles cross.' : all ? 'Tap the map where all three circles meet.' : 'Draw a circle for each station.';
    box.innerHTML = `<p class="lead">An earthquake has happened. Each station measured the time gap between the first fast wave and the slower second wave. The waves drift apart by about ${SPEED} km every second, so <b>distance = time gap × ${SPEED} km</b>.</p>
      <div class="wgrid"><figure class="panel" id="efig">${A.epiMap(r.stn, circles, { tap: all && !r.found, guess: r.found ? null : r.guess, epi: r.found ? r.epi : null, label: `Map with stations A, B and C. ${r.drawn.filter(Boolean).length} circles drawn.${r.found ? ' The epicentre is marked.' : ''}` })}
        ${all && !r.found ? '<p class="cap">Keyboard: focus the map, move the cross with the arrow keys, press Enter to guess.</p>' : ''}</figure>
        <div class="panel"><table class="log stations"><tr><th>Station</th><th>Time gap</th><th>Distance</th><th></th></tr>
          ${r.stn.map((_, i) => `<tr><td><b class="st${i}">${'ABC'[i]}</b></td><td>${r.gaps[i]} s</td><td>${r.drawn[i] ? `${r.gaps[i]} × ${SPEED} = <b>${Math.round(r.gaps[i] * SPEED)} km</b>` : '?'}</td>
            <td>${r.drawn[i] ? '✓' : `<button data-draw="${i}">Draw circle</button>`}</td></tr>`).join('')}</table>
          <p class="fb ${r.found ? 'good' : r.guess ? 'try' : ''}" aria-live="polite">${msg}</p>
          ${r.drawn.filter(Boolean).length === 2 && !all ? '<p class="cap">Two circles cross at two points. Which one is it? You need the third station to know.</p>' : ''}
          ${r.found ? '<button class="main" data-enext>Next earthquake</button>' : ''}
          <p class="cap">Earthquakes found: ${ex.rounds}</p></div></div>`;
  }
  function guess(x, y) {
    const r = ex.ep; r.tries++; r.guess = [x, y];
    if (Math.hypot(x - r.epi[0], y - r.epi[1]) < 28) { r.found = true; ex.rounds++; kit().sfx('win'); } else kit().sfx('bad');
    show();
  }

  /* ---------- shake table ---------- */
  const stability = () => 4 + (ex.braced ? 3 : 0) + (ex.iso ? 3 : 0) + (ex.wide ? 1.5 : 0) - ex.floors * .5;
  const verdict = () => { const m = stability() - ex.power * 1.6; return m >= 0 ? 'stands' : m >= -2 ? 'wobbles' : 'falls'; };
  const FATE = { stands: 'It stands! The tower barely moves.', wobbles: 'It sways a lot and some blocks crack, but it stays up.', falls: 'The tower topples over. Time to make it stronger.' };
  function shake(box) {
    const fate = ex.fate === 'shaking' ? '' : ex.fate;
    box.innerHTML = `<p class="lead">Engineers test model buildings on shake tables. Build a tower, then shake it.</p>
      <div class="mission ${ex.mission ? 'done' : ''}"><b>${ex.mission ? '✓ Mission complete:' : 'Mission:'}</b> make a tower of 6 or more floors survive a strength 5 shake.</div>
      <div class="wgrid"><figure class="panel" id="tfig">${A.tower({ floors: ex.floors, braced: ex.braced, iso: ex.iso, wide: ex.wide, anim: ex.fate === 'shaking' ? 'shaking p' + ex.power : '', fate })}</figure>
        <div class="panel">
          <div class="steprow"><span>Floors</span><button data-fl="-1" aria-label="Fewer floors">−</button><b id="fl">${ex.floors}</b><button data-fl="1" aria-label="More floors">+</button></div>
          ${[['braced', 'Cross braces', 'Diagonal steel stops the frame bending'], ['iso', 'Rubber pads', 'Let the ground move under the building'], ['wide', 'Wide base', 'Harder to tip over']].map(([k, l, d]) =>
            `<button class="tog" data-tog="${k}" aria-pressed="${ex[k]}"><b>${ex[k] ? '✓ ' : ''}${l}</b><span>${d}</span></button>`).join('')}
          <label class="rng"><span>Shake strength: <b id="pv">${ex.power}</b></span><input type="range" id="power" min="1" max="5" value="${ex.power}" aria-label="Shake strength from 1 to 5"></label>
          <button class="main big" data-shake${ex.fate === 'shaking' ? ' disabled' : ''}>${ex.fate === 'shaking' ? 'Shaking…' : 'Shake!'}</button>
          <p class="fb ${fate === 'stands' ? 'good' : fate ? 'try' : ''}" aria-live="polite">${fate ? FATE[fate] : ''}</p>
          ${ex.tests.length ? `<table class="log"><caption>Your tests</caption><tr><th>Floors</th><th>Features</th><th>Shake</th><th>Result</th></tr>${ex.tests.slice(-4).map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>` : ''}
        </div></div>`;
  }

  /* ---------- world map ---------- */
  function map(box) {
    const p = ex.pick ? (ex.pick[0] === 'v' ? S.volcanoes : S.quakes)[+ex.pick.slice(1)] : null;
    box.innerHTML = `<p class="lead">Tap a volcano ▲ or an earthquake zone ● to learn about it. Turn layers on and off.</p>
      <div class="seg" role="group" aria-label="Map layers">${[['plates', 'Plate boundaries'], ['volc', 'Volcanoes'], ['quake', 'Earthquakes']].map(([k, l]) => `<button data-layer="${k}" aria-pressed="${ex.layers.includes(k)}">${l}</button>`).join('')}</div>
      <figure class="panel mapbox">${A.worldMap({ tap: true, pick: ex.pick, layers: ex.layers })}<div class="key"><span class="k1">- - plate boundary</span><span class="k2">▲ volcano</span><span class="k3">● earthquake zone</span></div></figure>
      <div class="wgrid"><div class="panel placecard" aria-live="polite">${p ? `<p class="tag">${ex.pick[0] === 'v' ? 'Volcano' : 'Earthquake zone'} · ${p.where}</p><h3>${p.name}</h3><p>${p.d}</p>` : '<h3>Pick a place</h3><p>Every dot is a real place, shown on a simplified map.</p>'}
          <p class="cap">You have explored ${ex.places.length} of ${S.volcanoes.length + S.quakes.length} places.</p></div>
        <div class="panel"><h3>What do you notice?</h3>${ex.noticed ? '<p><b>Most volcanoes and earthquakes lie along plate boundaries.</b> So many surround the Pacific Ocean that the area is called the <b>Ring of Fire</b>.</p>' : '<p>Look at where the dots are compared with the pink lines.</p><button data-notice>Show me</button>'}</div></div>`;
  }

  /* ---------- stay safe ---------- */
  function safety(box) {
    const shuffled = ['hold', 'drop', 'cover'];
    const drillMsg = { idle: 'Tap the three steps in the right order.', wrong: 'Not quite. Start again from the first step.', holding: `Hold on… ${ex.hold}`, done: 'The shaking has stopped. Well done. Now listen to your teacher and leave calmly by your practised route.' }[ex.drill] || '';
    box.innerHTML = `<p class="lead">If the ground shakes, remember three steps: <b>Drop, Cover and Hold On.</b> Press Play to hear each step read calmly.</p>
      <div class="safegrid">${S.steps.map((s, i) => `<article class="panel stepcard"><p class="tag">Step ${i + 1}</p>${A.kidSvg(s.id)}<h3>${s.name}</h3><p id="say-${s.id}">${s.say}</p><div class="voice" data-t="say-${s.id}"></div></article>`).join('')}</div>
      <div class="panel drill ${ex.drill === 'holding' ? 'quaking' : ''}"><h3>Practise the order</h3>
        <div class="seq" aria-label="Steps you have tapped">${ORDER.map((_, i) => `<span class="slot">${ex.seq[i] ? S.steps.find(s => s.id === ex.seq[i]).name : i + 1}</span>`).join('')}</div>
        <div class="opts">${shuffled.map(id => `<button data-step="${id}"${ex.seq.includes(id) || ex.drill === 'holding' || ex.drill === 'done' ? ' disabled' : ''}>${S.steps.find(s => s.id === id).name}</button>`).join('')}</div>
        <p class="fb ${ex.drill === 'done' ? 'good' : ex.drill === 'wrong' ? 'try' : ''}" aria-live="polite">${drillMsg}</p>
        ${ex.drill === 'done' ? '<button data-redrill>Practise again</button>' : ''}</div>
      <h3>What would you do?</h3>
      <div class="scen">${S.scenarios.map((s, i) => { const a = ex.ans[i] || [], ok = a.includes(s.answer);
        return `<div class="panel sq"><p class="q">${s.q}</p><div class="opts">${s.options.map((o, j) => `<button class="opt${a.includes(j) ? (j === s.answer ? ' right' : ' wrong') : ''}" data-sc="${i}" data-o="${j}"${ok || a.includes(j) ? ' disabled' : ''}>${o}</button>`).join('')}</div>
          <p class="fb ${ok ? 'good' : a.length ? 'try' : ''}" aria-live="polite">${ok ? `<b>Yes.</b> ${s.why}` : a.length ? '<b>Not safe.</b> Think again.' : ''}</p></div>`; }).join('')}</div>
      <p class="cap">Always follow your school's own emergency plan and your teacher's instructions.</p>`;
  }
  function holdTick() {
    if (ex.drill !== 'holding') return;
    ex.hold--;
    if (ex.hold <= 0) { ex.drill = 'done'; kit().sfx('win'); if (ex.tab === 'safety') show(); return; }
    const fb = sec.querySelector('.drill .fb'); if (fb) fb.textContent = `Hold on… ${ex.hold}`;
    later(holdTick, 1000);
  }

  /* ---------- events ---------- */
  function input(e) {
    const t = e.target;
    if (t.id === 'pk') { setK(t.value / 100); if (t.value > 90) tried(); }
    if (t.id === 'thick' || t.id === 'gas') { ex[t.id] = t.value / 100; ex.erupted = false; $('#vfig', sec).innerHTML = A.volcano(ex.thick, ex.gas); $('#tv', sec).textContent = word(ex.thick); $('#gv', sec).textContent = word(ex.gas);
      $('[data-erupt]', sec).textContent = 'Erupt!'; const r = $('#eres', sec); r.className = 'fb'; r.textContent = 'Notice how the shape of the volcano changes: thick magma builds steep cones.'; }
    if (t.id === 'power') { ex.power = +t.value; $('#pv', sec).textContent = ex.power; }
  }
  function key(e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button]')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); return; }
    if (e.target.matches('.tapzone')) {
      const r = ex.ep, mv = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key];
      if (mv) { e.preventDefault(); r.cur = [Math.max(0, Math.min(480, r.cur[0] + mv[0])), Math.max(0, Math.min(320, r.cur[1] + mv[1]))]; r.guess = r.cur.slice();
        const f = $('#efig svg', sec); f.outerHTML = A.epiMap(r.stn, r.stn.map((_, i) => r.gaps[i] * SPEED * 2), { tap: true, guess: r.guess }); $('#efig .tapzone', sec).focus(); }
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); guess(...r.cur); }
    }
  }
  function click(e) {
    if (e.target.matches('.tapzone')) { const svg = e.target.ownerSVGElement, b = svg.getBoundingClientRect(); guess((e.clientX - b.left) / b.width * 480, (e.clientY - b.top) / b.height * 320); return; }
    const t = e.target.closest('button, [data-place]');
    if (!t) return;
    const d = t.dataset;
    if (d.tab) { ex.tab = d.tab; kit().sfx('click'); show(); return; }
    if (d.kind) { ex.kind = d.kind; ex.k = .3; kit().sfx('click'); show(); return; }
    if (d.pmove !== undefined) { tried(); let k = 0; const step = () => { k = Math.min(1, k + .05); setK(k); if (k < 1) later(step, 60); else if (ex.kind === 'slide') kit().sfx('bump'); }; kit().sfx('step'); step(); return; }
    if (d.erupt !== undefined) {
      if (ex.erupted) { ex.erupted = false; show(); return; }
      const s = style(); ex.erupted = true; if (!ex.goals.includes(s)) ex.goals.push(s);
      ex.log.push([word(ex.thick), word(ex.gas), { ooze: 'oozed', fountain: 'fountain', explode: 'exploded' }[s]]);
      kit().sfx(s === 'explode' ? 'buzz' : 'pop'); if (ex.goals.length === 3 && s === ex.goals[2]) later(() => kit().sfx('win'), 400); show(); return;
    }
    if (d.draw !== undefined) { ex.ep.drawn[+d.draw] = true; kit().sfx('pop'); show(); return; }
    if (d.enext !== undefined) { ex.round++; ex.ep = newRound(); show(); return; }
    if (d.fl) { ex.floors = Math.max(2, Math.min(8, ex.floors + +d.fl)); ex.fate = null; show(); return; }
    if (d.tog) { ex[d.tog] = !ex[d.tog]; ex.fate = null; kit().sfx('click'); show(); return; }
    if (d.shake !== undefined) {
      ex.fate = 'shaking'; kit().sfx('buzz'); show();
      later(() => { const v = verdict(); ex.fate = v; kit().sfx(v === 'stands' ? 'ok' : v === 'falls' ? 'bump' : 'bad');
        ex.tests.push([ex.floors, [ex.braced && 'braces', ex.iso && 'pads', ex.wide && 'wide'].filter(Boolean).join(', ') || 'none', ex.power, v]);
        if (v === 'stands' && ex.floors >= 6 && ex.power === 5 && !ex.mission) { ex.mission = true; later(() => kit().sfx('win'), 300); }
        if (ex.tab === 'shake') show(); }, 1800);
      return;
    }
    if (d.layer) { ex.layers = ex.layers.includes(d.layer) ? ex.layers.filter(x => x !== d.layer) : [...ex.layers, d.layer]; show(); return; }
    if (d.place) { ex.pick = d.place; if (!ex.places.includes(d.place)) ex.places.push(d.place); kit().sfx('pop'); show(); return; }
    if (d.notice !== undefined) { ex.noticed = true; show(); return; }
    if (d.step) {
      const want = ORDER[ex.seq.length];
      if (d.step !== want) { ex.seq = []; ex.drill = 'wrong'; kit().sfx('bad'); show(); return; }
      ex.seq.push(d.step); kit().sfx('ok'); ex.drill = 'idle';
      if (ex.seq.length === 3) { ex.drill = 'holding'; ex.hold = 10; later(holdTick, 1000); }
      show(); return;
    }
    if (d.redrill !== undefined) { ex.seq = []; ex.drill = 'idle'; show(); return; }
    if (d.sc !== undefined) { const i = +d.sc, j = +d.o, a = ex.ans[i] = ex.ans[i] || []; if (!a.includes(j)) a.push(j); kit().sfx(j === S.scenarios[i].answer ? 'ok' : 'bad'); show(); return; }
  }

  window.TESTX = async (d, sleep) => {
    const c = s => d.querySelector(s).dispatchEvent(new MouseEvent('click', { bubbles: true }));
    const set = (s, v) => { const el = d.querySelector(s); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); };
    const out = [];
    c('[data-tab=plates]'); await sleep(10);
    for (const k of Object.keys(KINDS)) { c(`[data-kind="${k}"]`); await sleep(5); c('[data-pmove]'); await sleep(1500); }
    out.push(`plates tried ${ex.kinds.length}, slide k ${ex.k}, jolt ${!!d.querySelector('.jolt')}`);
    c('[data-tab=erupt]'); await sleep(10);
    const res = [];
    for (const [th, g] of [[10, 10], [50, 50], [95, 95]]) { set('#thick', th); set('#gas', g); c('[data-erupt]'); await sleep(5); res.push(style() + (d.querySelector('.ash:not(.small)') ? '+ash' : '')); }
    out.push(`erupt ${res.join(',')}, goals ${ex.goals.length}/3, steeper when thick ${/runny/.test(A.volcano(.1, .1)) && /thick/.test(A.volcano(.9, .1))}`);
    c('[data-tab=epi]'); await sleep(10);
    for (let rnd = 0; rnd < 2; rnd++) {
      c('[data-draw="0"]'); c('[data-draw="1"]'); await sleep(2);
      const two = /two points/.test(d.querySelector('#xp').textContent);
      c('[data-draw="2"]'); await sleep(5);
      const z = d.querySelector('.tapzone'), b = z.ownerSVGElement.getBoundingClientRect();
      z.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: b.left + 5, clientY: b.top + 5 })); await sleep(3);
      const miss = !ex.ep.found;
      const e = ex.ep.epi; const z2 = d.querySelector('.tapzone'), b2 = z2.ownerSVGElement.getBoundingClientRect();
      z2.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: b2.left + e[0] / 480 * b2.width, clientY: b2.top + e[1] / 320 * b2.height })); await sleep(3);
      out.push(`epi round ${rnd + 1}: two-point hint ${two}, miss ${miss}, found ${ex.ep.found}`);
      c('[data-enext]'); await sleep(3);
    }
    c('[data-tab=shake]'); await sleep(10);
    const fates = [];
    const run = async () => { c('[data-shake]'); await sleep(1900); fates.push(ex.fate); };
    set('#power', 5); await run();
    c('[data-fl="1"]'); for (const k of ['braced', 'iso', 'wide']) c(`[data-tog="${k}"]`); await sleep(3); await run();
    out.push(`shake 5 plain ${fates[0]}, 6 floors all features ${fates[1]}, mission ${ex.mission}`);
    c('[data-tab=map]'); await sleep(10);
    const pins = d.querySelectorAll('[data-place]').length;
    for (const p of [...d.querySelectorAll('[data-place]')].map(x => x.dataset.place)) { c(`[data-place="${p}"]`); await sleep(1); }
    c('[data-notice]'); await sleep(3);
    out.push(`map pins ${pins}, explored ${ex.places.length}, ring of fire ${/Ring of Fire/.test(d.querySelector('#xp').textContent)}`);
    c('[data-tab=safety]'); await sleep(30);
    const voices = d.querySelectorAll('.stepcard .voice button').length;
    c('[data-step="cover"]'); await sleep(2); const wrong = ex.drill;
    for (const s of ORDER) { c(`[data-step="${s}"]`); await sleep(2); }
    const holding = ex.drill;
    S.scenarios.forEach((s, i) => c(`[data-sc="${i}"][data-o="${s.answer}"]`)); await sleep(3);
    out.push(`safety voice bars ${voices}, wrong start ${wrong}, then ${holding}, scenarios ${d.querySelectorAll('.sq .fb.good').length}/${S.scenarios.length}`);
    return out.join(' | ');
  };

  window.EXPLORE = { ids: tabs.map(t => t[0]), render, stop };
})();
