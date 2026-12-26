/* Circuit Lab: the workbench, conductor tester and fault finder. kit.js calls render() and stop(). */
(() => {
  const S = window.SITE, A = window.ART, C = window.CIRCUIT;
  const $ = (s, r = document) => r.querySelector(s);
  const kit = () => window.KIT || { sfx() {} };
  const COLS = 7, ROWS = 5;
  const TOOLS = [['wire', 'Wire'], ['cell', 'Cell'], ['bulb', 'Bulb'], ['switch', 'Switch'], ['res', 'Resistor'], ['buzz', 'Buzzer'], ['hand', 'Hand: flip'], ['erase', 'Remove']];
  const tabs = [['bench', 'Workbench'], ['tester', 'Conductor tester'], ['faults', 'Fault finder']];
  const clone = x => JSON.parse(JSON.stringify(x));
  let st, ex, sec, drag = null, last = null;

  // broken circuits for the fault finder: tap the part (or gap) that stops the bulb
  const FAULTS = [
    { comps: [{ t: 'cell', k: 'v,0,0' }, { t: 'bulb', k: 'h,0,0' }, { t: 'switch', k: 'h,1,0', on: false }, { t: 'wire', k: 'v,2,0' }, { t: 'wire', k: 'h,1,1' }, { t: 'wire', k: 'h,0,1' }],
      ans: 'h,1,0', fix: c => { c[2].on = true; }, why: 'The switch is open, so there is a gap in the loop. Close it and the current can flow.' },
    { cols: 4, comps: [{ t: 'cell', k: 'v,0,0' }, { t: 'bulb', k: 'h,0,0' }, { t: 'bulb', k: 'h,1,0', broken: true }, { t: 'wire', k: 'h,2,0' }, { t: 'wire', k: 'v,3,0' }, { t: 'wire', k: 'h,2,1' }, { t: 'wire', k: 'h,1,1' }, { t: 'wire', k: 'h,0,1' }],
      ans: 'h,1,0', fix: c => { c[2].broken = false; }, why: 'This bulb\'s filament has snapped. The bulbs are in series, so one broken bulb stops the current through both.' },
    { comps: [{ t: 'cell', k: 'v,0,0' }, { t: 'bulb', k: 'h,0,0' }, { t: 'wire', k: 'h,1,0' }, { t: 'wire', k: 'v,2,0' }, { t: 'wire', k: 'h,0,1' }],
      ans: 'h,1,1', fix: c => { c.push({ t: 'wire', k: 'h,1,1' }); }, why: 'A wire is missing here, so the loop is not complete.' },
    { comps: [{ t: 'cell', k: 'v,0,0' }, { t: 'bulb', k: 'h,0,0' }, { t: 'wire', k: 'h,1,0' }, { t: 'wire', k: 'v,2,0' }, { t: 'obj', k: 'h,1,1', o: 1 }, { t: 'wire', k: 'h,0,1' }],
      ans: 'h,1,1', fix: c => { c[4].o = 5; }, why: 'A plastic ruler is bridging the gap. Plastic is an insulator, so no current flows. Swap it for aluminium foil.' }
  ];

  function render(app, h, state) {
    st = state;
    ex = st.ex = Object.assign({ tab: 'bench', seen: [], view: 'pic', tool: 'wire', mi: 0, done: [], hint: false, hist: [],
      comps: [{ t: 'cell', k: 'v,0,1' }], tobj: -1, tested: {}, fi: 0, fpick: null, ffixed: false, fdone: [] }, st.ex || {});
    app.innerHTML = `<section class="band"><div class="wrap">
      <p class="tag">${S.exploreLabel}</p>
      <h2 tabindex="-1">Your circuit workbench</h2>
      <p>Build circuits, test materials and fix faults. <span id="x-seen"></span></p>
      <div class="tabs scroll" role="tablist" aria-label="Lab areas">${tabs.map(([k, l]) => `<button role="tab" data-tab="${k}" aria-selected="${ex.tab === k}">${l}</button>`).join('')}</div>
      <div id="xp" role="tabpanel"></div>
      <div class="navrow"><button data-go="lesson-${S.lessons.length}" id="back">Back</button><button class="main" data-act="toquiz" id="next">I'm ready for the quiz</button></div>
    </div></section>`;
    sec = app.firstElementChild;
    sec.addEventListener('click', click);
    sec.addEventListener('pointerdown', down);
    sec.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button]')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
    });
    last = null;
    show();
  }
  function stop() { endDrag(); }
  function show() {
    if (!ex.seen.includes(ex.tab)) ex.seen.push(ex.tab);
    sec.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === ex.tab));
    $('#x-seen', sec).textContent = `You have tried ${ex.seen.length} of 3 areas and finished ${ex.done.length} of 6 missions.`;
    ({ bench, tester, faults })[ex.tab]($('#xp', sec));
  }

  /* ---------- missions: each one is checked by trying the circuit with parts changed ---------- */
  const solve = C.solve;
  const idxs = (cs, t) => cs.map((c, i) => c.t === t ? i : -1).filter(i => i > -1);
  const withC = (cs, i, ch) => cs.map((c, j) => j === i ? Object.assign({}, c, ch) : c);
  function switchControls(cs, test) { // a switch that turns something on when closed and off when open
    return idxs(cs, 'switch').some(j => {
      const on = solve(withC(cs, j, { on: true })), off = solve(withC(cs, j, { on: false }));
      return !on.short && test(on) && !test(off);
    });
  }
  const pairs = a => a.flatMap((x, i) => a.slice(i + 1).map(y => [x, y]));
  const CHECK = [
    cs => { const r = solve(cs); return !r.short && r.lv.some(l => l > 0); },
    cs => idxs(cs, 'bulb').some(i => switchControls(cs, r => r.lv[i] > 0)),
    cs => {
      const r = solve(cs);
      if (r.short || r.cells !== 1) return false;
      return pairs(idxs(cs, 'bulb').filter(i => r.lv[i] > 0)).some(([i, j]) =>
        solve(withC(cs, i, { broken: true })).lv[j] === 0 && solve(withC(cs, j, { broken: true })).lv[i] === 0);
    },
    cs => {
      const r = solve(cs);
      if (r.short || r.cells !== 1) return false;
      return pairs(idxs(cs, 'bulb').filter(i => r.lv[i] >= 3)).some(([i, j]) =>
        solve(withC(cs, i, { broken: true })).lv[j] > 0 && solve(withC(cs, j, { broken: true })).lv[i] > 0);
    },
    cs => idxs(cs, 'buzz').some(b => switchControls(cs, r => r.buzz.includes(b))),
    cs => {
      const sw = idxs(cs, 'switch');
      let all = cs;
      sw.forEach(j => { all = withC(all, j, { on: true }); });
      const r = solve(all);
      if (r.short || r.cells !== 1) return false;
      const lit = idxs(all, 'bulb').filter(i => r.lv[i] > 0);
      return pairs(lit).some(([i, j]) => sw.some(a => sw.some(b => {
        if (a === b) return false;
        const ra = solve(withC(all, a, { on: false })), rb = solve(withC(all, b, { on: false }));
        return ra.lv[i] === 0 && ra.lv[j] > 0 && rb.lv[j] === 0 && rb.lv[i] > 0;
      })));
    }
  ];

  /* ---------- workbench ---------- */
  const toolIcon = t => t === 'hand'
    ? '<svg viewBox="-20 -20 40 40" aria-hidden="true"><path d="M-6 12V-6a3 3 0 0 1 6 0V2V-10a3 3 0 0 1 6 0V2V-6a3 3 0 0 1 6 0V6c0 8-5 12-11 12h-2c-5 0-8-3-11-8l-4-7a3 3 0 0 1 5-3l5 5" fill="#ffe1c2" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>'
    : t === 'erase' ? '<svg viewBox="-20 -20 40 40" aria-hidden="true"><path d="M-11 -11L11 11M11 -11L-11 11" stroke="#c62f45" stroke-width="5" stroke-linecap="round"/></svg>'
    : `<svg viewBox="-44 -26 88 52" aria-hidden="true">${A.part(t, ex.view, { lv: 3, on: true })}</svg>`;
  function bench(box) {
    const r = solve(ex.comps), m = S.missions[ex.mi], done = ex.done.includes(ex.mi);
    const nb = idxs(ex.comps, 'bulb'), lit = nb.filter(i => r.lv[i] > 0).length;
    const status = r.short ? 'Short circuit!' : !ex.comps.length ? 'The board is empty. Drag a part onto a gap between two pegs, or choose a part and tap a gap.'
      : `${nb.length ? `${lit} of ${nb.length} bulb${nb.length > 1 ? 's' : ''} lit. ` : ''}${r.buzz.length ? 'Buzzer sounding. ' : ''}Current from the cell${idxs(ex.comps, 'cell').length > 1 ? 's' : ''}: <b>${r.cellI < .01 ? '0' : r.cellI.toFixed(2)} A</b>${r.cellI < .01 ? ', so the loop is not complete yet.' : '.'}`;
    box.innerHTML = `<div class="benchgrid">
      <div class="benchmain">
        <div class="benchbar">
          <div class="seg" role="group" aria-label="View"><button data-view="pic" aria-pressed="${ex.view === 'pic'}">Picture</button><button data-view="sym" aria-pressed="${ex.view === 'sym'}">Diagram</button></div>
          <div class="row"><button id="b-undo"${ex.hist.length ? '' : ' disabled'}>Undo</button><button id="b-clear">Clear</button></div>
        </div>
        <div class="palette" role="toolbar" aria-label="Parts and tools">${TOOLS.map(([t, l]) => `<button data-tool="${t}" aria-pressed="${ex.tool === t}" title="${l}">${toolIcon(t)}<span>${l}</span></button>`).join('')}</div>
        <p class="cap">Drag a part onto a gap between two pegs, or choose it and tap the gap. Use the Hand to open or close a switch or turn a cell round.</p>
        <div class="boardwrap" id="b-board">${A.board({ cols: COLS, rows: ROWS, comps: ex.comps, view: ex.view, r, hits: true, pegs: true, label: 'Workbench. Each gap between two pegs can hold one part.' })}</div>
        <div class="warn" id="b-warn" role="alert"${r.short ? '' : ' hidden'}><b>Short circuit!</b> The current has a path with almost no resistance, straight from one end of the cell to the other. In real life the wire and battery would get dangerously hot. Remove a wire to fix it.</div>
        <p class="status" id="b-status" aria-live="polite">${status}</p>
      </div>
      <aside class="missions panel">
        <h3>Missions</h3>
        <ol class="mlist">${S.missions.map((x, i) => `<li><button data-mi="${i}" aria-pressed="${ex.mi === i}" class="${ex.done.includes(i) ? 'done' : ''}"><span class="mn">${ex.done.includes(i) ? '✓' : i + 1}</span>${x.t}</button></li>`).join('')}</ol>
        <div class="mnow">
          <h4>Mission ${ex.mi + 1}: ${m.t}</h4>
          <p>${m.d}</p>
          <p class="fb${done ? ' good' : ''}" id="m-fb" aria-live="polite">${done ? `<b>Mission complete!</b> ${m.win}` : ''}</p>
          ${done ? (ex.mi < 5 ? `<button class="main" data-mi="${ex.mi + 1}">Next mission</button>` : '<p><b>All six missions done.</b> You wired a house!</p>')
            : `<button id="m-hint" aria-expanded="${ex.hint}">${ex.hint ? 'Hide the hint' : 'Show a hint'}</button>${ex.hint ? `<p class="hintp">${m.hint}</p>` : ''}`}
          ${ex.mi === 5 ? `<figure class="housefig">${A.house([0, 1].map(j => nb[j] !== undefined ? r.lv[nb[j]] : 0))}<figcaption class="cap">Your first two bulbs light these two rooms.</figcaption></figure>` : ''}
        </div>
      </aside></div>`;
  }
  function change(prev) {
    const r = solve(ex.comps);
    if (r.short && !(last && last.short)) kit().sfx('buzz');
    else if (r.buzz.length > (last ? last.buzz.length : 0)) kit().sfx('buzz');
    else if (r.lv.filter(l => l).length > (last ? last.lv.filter(l => l).length : 0)) kit().sfx('pop');
    last = r;
    if (prev) { ex.hist.push(prev); if (ex.hist.length > 40) ex.hist.shift(); }
    if (!ex.done.includes(ex.mi) && CHECK[ex.mi](ex.comps)) { ex.done.push(ex.mi); ex.hint = false; setTimeout(() => kit().sfx('win'), 150); }
    show();
    const f = $('#b-board', sec);
    if (f && ex.focus) { const e = f.querySelector(`[data-edge="${ex.focus}"]`); if (e) e.focus({ preventScroll: true }); }
  }
  function place(k, tool = ex.tool) {
    const prev = clone(ex.comps), i = ex.comps.findIndex(c => c.k === k), c = ex.comps[i];
    if (tool === 'erase') { if (!c) return; ex.comps.splice(i, 1); kit().sfx('click'); }
    else if (tool === 'hand' || (c && c.t === tool && (tool === 'switch' || tool === 'cell'))) {
      if (!c) return;
      if (c.t === 'switch') c.on = !c.on; else if (c.t === 'cell') c.flip = !c.flip; else return;
      kit().sfx('click');
    } else {
      if (c && c.t === tool) return;
      const n = { t: tool, k };
      if (tool === 'switch') n.on = true;
      if (c) ex.comps[i] = n; else ex.comps.push(n);
      kit().sfx('step');
    }
    ex.focus = k;
    change(prev);
  }

  /* drag a part from the palette onto the board */
  function down(e) {
    const b = e.target.closest('[data-tool]');
    if (!b || e.button > 0) return;
    const t = b.dataset.tool;
    drag = { t, x: e.clientX, y: e.clientY, on: false, el: null, id: e.pointerId };
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', endDrag);
  }
  function move(e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.on && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) {
      drag.on = true;
      drag.el = document.createElement('div');
      drag.el.className = 'dragghost';
      drag.el.innerHTML = toolIcon(drag.t);
      document.body.appendChild(drag.el);
      document.body.classList.add('dragging');
    }
    if (drag.on) {
      e.preventDefault();
      drag.el.style.transform = `translate(${e.clientX - 36}px, ${e.clientY - 22}px)`;
      const k = edgeAt(e.clientX, e.clientY);
      sec.querySelectorAll('.edge.over').forEach(x => x.classList.remove('over'));
      if (k) { const el = sec.querySelector(`[data-edge="${k}"]`); if (el) el.classList.add('over'); }
    }
  }
  function up(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const was = drag.on, t = drag.t, k = was ? edgeAt(e.clientX, e.clientY) : null;
    endDrag();
    if (was) { drag = { swallow: true }; setTimeout(() => { if (drag && drag.swallow) drag = null; }, 50); }
    if (k) { ex.tool = t; place(k, t); }
  }
  function endDrag() {
    removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', endDrag);
    if (drag && drag.el) drag.el.remove();
    document.body.classList.remove('dragging');
    if (sec) sec.querySelectorAll('.edge.over').forEach(x => x.classList.remove('over'));
    drag = null;
  }
  function edgeAt(cx, cy) {
    const svg = sec && sec.querySelector('#b-board svg');
    if (!svg) return null;
    const b = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
    if (cx < b.left || cx > b.right || cy < b.top || cy > b.bottom) return null;
    const x = (cx - b.left) / b.width * vb.width, y = (cy - b.top) / b.height * vb.height;
    const gc = (x - C.P) / C.U, gr = (y - C.P) / C.U;
    const cand = [];
    const hc = Math.floor(gc), hr = Math.round(gr);
    if (hc >= 0 && hc < COLS - 1 && hr >= 0 && hr < ROWS) cand.push([`h,${hc},${hr}`, Math.hypot(gc - hc - .5, gr - hr)]);
    const vc = Math.round(gc), vr = Math.floor(gr);
    if (vc >= 0 && vc < COLS && vr >= 0 && vr < ROWS - 1) cand.push([`v,${vc},${vr}`, Math.hypot(gc - vc, gr - vr - .5)]);
    cand.sort((a, b2) => a[1] - b2[1]);
    return cand.length && cand[0][1] < .6 ? cand[0][0] : null;
  }

  /* ---------- conductor tester ---------- */
  const TEST = o => [{ t: 'cell', k: 'v,0,0' }, { t: 'bulb', k: 'h,0,0' }, { t: 'wire', k: 'h,1,0' }, { t: 'wire', k: 'v,2,0' }, { t: 'obj', k: 'h,1,1', o }, { t: 'wire', k: 'h,0,1' }];
  function tester(box) {
    const o = ex.tobj, ob = S.objects[o], r = solve(TEST(o)), n = Object.keys(ex.tested).length;
    const list = good => S.objects.map((x, i) => ex.tested[i] === good ? `<li>${A.obj(i, 54)}<span>${x[0]}</span></li>` : '').join('') || '<li class="empty">None yet</li>';
    box.innerHTML = `<p class="lead">Clip an object into the gap. If the bulb lights, the object is a conductor.</p>
      <div class="testgrid">
        <div class="panel">
          ${A.board({ cols: 3, rows: 2, comps: TEST(o), r, label: ob ? `Tester with a ${ob[0]} in the gap. The bulb is ${r.lv[1] ? 'lit' : 'off'}.` : 'Tester with an empty gap. The bulb is off.' })}
          <p class="fb ${ob ? (ob[1] ? 'good' : 'shown') : ''}" aria-live="polite">${ob ? `<b>${ob[0]}: ${ob[1] ? 'conductor' : 'insulator'}.</b> ${ob[2]}${/graphite/i.test(ob[0]) ? ' Graphite resists a little more than metal, so the bulb is a bit dimmer.' : ''}` : 'Choose an object below to test it.'}</p>
        </div>
        <div class="sortcols"><div class="panel good"><h3>Conductors</h3><ul class="objlist">${list(true)}</ul></div><div class="panel bad"><h3>Insulators</h3><ul class="objlist">${list(false)}</ul></div></div>
      </div>
      <h3>Objects to test (${n} of ${S.objects.length} tested)</h3>
      <div class="objs">${S.objects.map((x, i) => `<button data-obj="${i}" aria-pressed="${o === i}">${A.obj(i, 70)}<span>${x[0]}</span></button>`).join('')}</div>
      ${n === S.objects.length ? '<p class="fb good"><b>All tested!</b> Every metal conducts, and so does graphite. Plastic, rubber, wood and glass are insulators.</p>' : ''}`;
  }

  /* ---------- fault finder ---------- */
  function faults(box) {
    const f = FAULTS[ex.fi], comps = clone(f.comps);
    if (ex.ffixed) f.fix(comps);
    const r = solve(comps), right = ex.fpick === f.ans;
    box.innerHTML = `<p class="lead">Each bulb should light, but something is wrong. Tap the part, or the gap, that stops the current.</p>
      <div class="faultbox panel">
        <p class="tag">Fault ${ex.fi + 1} of ${FAULTS.length}</p>
        <div class="boardwrap small">${A.board({ cols: f.cols || 3, rows: 2, comps, r, hits: !right, label: 'A circuit with a fault. Tap a part or a gap.' })}</div>
        <p class="fb ${ex.fpick ? (right ? 'good' : 'try') : ''}" id="f-fb" aria-live="polite">${!ex.fpick ? '' : right ? `<b>Found it!</b> ${f.why}` : '<b>Not there.</b> That part looks fine. Look for a gap, an open switch, a broken bulb or something that is not a conductor.'}</p>
        <div class="row">${right && !ex.ffixed ? '<button class="main" id="f-fix">Fix it</button>' : ''}${right && ex.ffixed && ex.fi < FAULTS.length - 1 ? '<button class="main" id="f-next">Next fault</button>' : ''}
          ${ex.ffixed && ex.fi === FAULTS.length - 1 ? '<p><b>All faults fixed.</b> You think like an electrician.</p>' : ''}</div>
      </div>`;
  }

  /* ---------- clicks ---------- */
  function click(e) {
    if (drag && drag.swallow) { drag = null; return; }
    const t = e.target.closest('button, [data-edge]');
    if (!t) return;
    const d = t.dataset;
    if (d.tab) { ex.tab = d.tab; kit().sfx('click'); show(); return; }
    if (d.view) { ex.view = d.view; show(); return; }
    if (d.tool) { ex.tool = d.tool; kit().sfx('click'); show(); const b = sec.querySelector(`[data-tool="${d.tool}"]`); if (b) b.focus(); return; }
    if (d.edge && ex.tab === 'bench') { place(d.edge); return; }
    if (d.edge && ex.tab === 'faults') {
      ex.fpick = d.edge;
      const ok = d.edge === FAULTS[ex.fi].ans;
      kit().sfx(ok ? 'ok' : 'bad');
      if (ok && !ex.fdone.includes(ex.fi)) ex.fdone.push(ex.fi);
      show(); return;
    }
    if (d.mi !== undefined) { ex.mi = +d.mi; ex.hint = false; if (!ex.done.includes(ex.mi) && CHECK[ex.mi](ex.comps)) ex.done.push(ex.mi); show(); return; }
    if (t.id === 'm-hint') { ex.hint = !ex.hint; show(); return; }
    if (t.id === 'b-clear') { if (ex.comps.length) { const p = clone(ex.comps); ex.comps = []; ex.focus = null; change(p); } return; }
    if (t.id === 'b-undo') { if (ex.hist.length) { ex.comps = ex.hist.pop(); ex.focus = null; change(); } return; }
    if (d.obj !== undefined) {
      ex.tobj = +d.obj;
      const ob = S.objects[ex.tobj];
      ex.tested[ex.tobj] = ob[1];
      kit().sfx(ob[1] ? 'pop' : 'bump');
      show(); return;
    }
    if (t.id === 'f-fix') { ex.ffixed = true; kit().sfx('pop'); show(); return; }
    if (t.id === 'f-next') { ex.fi++; ex.fpick = null; ex.ffixed = false; show(); }
  }

  window.EXPLORE = { ids: [], render, stop };

  /* automated test hook: builds each mission's circuit, then checks the tester and fault finder */
  window.TESTX = async (d, sleep) => {
    const c = s => d.querySelector(s).dispatchEvent(new MouseEvent('click', { bubbles: true }));
    const put = async (tool, k) => { c(`[data-tool="${tool}"]`); c(`[data-edge="${k}"]`); await sleep(4); };
    c('[data-tab=bench]'); await sleep(40);
    c('#b-clear');
    const out = [];
    const build = async list => { c('#b-clear'); for (const [t, k] of list) await put(t, k); };
    const loop = (mid, mid2) => [['cell', 'v,0,1'], ['wire', 'h,0,1'], mid, mid2 || ['wire', 'h,2,1'], ['wire', 'v,3,1'], ['wire', 'h,2,2'], ['wire', 'h,1,2'], ['wire', 'h,0,2']];
    await build(loop(['bulb', 'h,1,1'])); out.push(ex.done.includes(0));
    c('[data-mi="1"]'); await build(loop(['bulb', 'h,1,1'], ['switch', 'h,2,1'])); out.push(ex.done.includes(1));
    c('[data-mi="2"]'); await build(loop(['bulb', 'h,1,1'], ['bulb', 'h,2,1'])); out.push(ex.done.includes(2));
    const series = solve(ex.comps).lv.filter(l => l), single = solve(A.LOOP).lv[1];
    const par = [['cell', 'v,0,1'], ['wire', 'h,0,1'], ['wire', 'h,1,1'], ['bulb', 'v,1,1'], ['bulb', 'v,2,1'], ['wire', 'h,0,2'], ['wire', 'h,1,2']];
    c('[data-mi="3"]'); await build(par); out.push(ex.done.includes(3));
    const pr = solve(ex.comps).lv.filter(l => l);
    c('[data-mi="4"]'); await build(loop(['buzz', 'h,1,1'], ['switch', 'h,2,1'])); out.push(ex.done.includes(4));
    const house = [['cell', 'v,0,1'], ['wire', 'h,0,1'], ['wire', 'h,1,1'], ['bulb', 'v,1,1'], ['switch', 'v,1,2'], ['bulb', 'v,2,1'], ['switch', 'v,2,2'], ['wire', 'h,0,3'], ['wire', 'h,1,3'], ['wire', 'v,0,2']];
    c('[data-mi="5"]'); await build(house); out.push(ex.done.includes(5));
    const houseFig = !!d.querySelector('.housefig svg');
    // short circuit: a bare wire loop across the cell
    await build([['cell', 'v,0,1'], ['wire', 'h,0,1'], ['wire', 'v,1,1'], ['wire', 'h,0,2']]);
    const warn = !d.querySelector('#b-warn').hidden, dots = d.querySelectorAll('#b-board .flow').length;
    c('[data-view="sym"]'); await sleep(10);
    const sym = !!d.querySelector('#b-board svg.board.sym');
    // removing a parallel bulb leaves the other lit
    const pc = A.PARALLEL.map(x => Object.assign({}, x)), one = solve(pc.filter((x, i) => i !== 3)).lv.filter(l => l).length;
    c('[data-tab=tester]'); await sleep(20);
    for (let i = 0; i < S.objects.length; i++) { c(`[data-obj="${i}"]`); await sleep(3); }
    const cond = d.querySelectorAll('.sortcols .good li:not(.empty)').length, ins = d.querySelectorAll('.sortcols .bad li:not(.empty)').length;
    c('[data-tab=faults]'); await sleep(20);
    let found = 0;
    for (let i = 0; i < FAULTS.length; i++) {
      c('[data-edge="v,1,0"]'); await sleep(3);
      const wrongOk = /Not there/.test(d.querySelector('#f-fb').textContent);
      c(`[data-edge="${FAULTS[i].ans}"]`); await sleep(3);
      c('#f-fix'); await sleep(3);
      const lit = solve((() => { const x = clone(FAULTS[i].comps); FAULTS[i].fix(x); return x; })()).lv.some(l => l);
      if (wrongOk && lit && /Found it/.test(d.querySelector('#f-fb').textContent)) found++;
      if (i < FAULTS.length - 1) c('#f-next');
      await sleep(3);
    }
    return `missions ${out.map(x => x ? 'Y' : 'n').join('')}; single bulb level ${single}, series ${series}, parallel ${pr}; after removing one parallel bulb ${one} still lit; house fig ${houseFig}; short warning ${warn} with ${dots} dot lines; diagram view ${sym}; tester ${cond} conductors / ${ins} insulators; faults fixed ${found}/${FAULTS.length}`;
  };
})();
