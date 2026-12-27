/* Robot Maze: block programming with forward, turn, repeat and if wall ahead; Run, Step and Reset; twelve levels with stars;
   Show code in Python; a bug hunt; and a maze builder. kit.js calls render() and stop(). */
(() => {
  const S = window.SITE, A = window.ART;
  const $ = (s, r = document) => r.querySelector(s);
  const kit = () => window.KIT || { sfx() {} };
  const tabs = [['play', 'Mazes'], ['bugs', 'Bug hunt'], ['build', 'Maze builder']];
  const C = A.C, DIRS = A.DIRS, DX = A.DX, DY = A.DY;
  const LIM = { fwd: [1, 5], rep: [2, 30] }, MAXSTEPS = 400, SPEED = 340;
  const NAMES = { fwd: 'forward', L: 'turn left', R: 'turn right', rep: 'repeat', if: 'if wall ahead' };
  let st, ex, sec, nid = 1, R = null, timer = null;

  /* ---------- blocks ---------- */
  const mk = (k, o = {}) => Object.assign({ id: 'b' + nid++, k }, k === 'fwd' ? { n: 1 } : k === 'turn' ? { d: 'R' } : k === 'rep' ? { n: 3, body: [] } : { then: [], else: [] }, o);
  const fromSpec = sp => sp.map(s => s[0] === 'F' ? mk('fwd', { n: s[1] }) : s[0] === 'L' || s[0] === 'R' ? mk('turn', { d: s[0] })
    : s[0] === 'rep' ? mk('rep', { n: s[1], body: fromSpec(s[2]) }) : mk('if', { then: fromSpec(s[1]), else: fromSpec(s[2]) }));
  const kids = b => b.k === 'rep' ? [['body', b.body]] : b.k === 'if' ? [['then', b.then], ['else', b.else]] : [];
  const count = list => list.reduce((n, b) => n + 1 + kids(b).reduce((m, [, l]) => m + count(l), 0), 0);
  function find(list, id) { for (const [i, b] of list.entries()) { if (b.id === id) return { b, list, i }; for (const [, l] of kids(b)) { const r = find(l, id); if (r) return r; } } return null; }
  const prog = () => (ex.progs[ex.lv] = ex.progs[ex.lv] || []);
  function slotList(slot) { if (slot === 'root') return prog(); const [id, f] = slot.split(':'); const r = find(prog(), id); return r ? r.b[f] : null; }
  const py = (list, ind = '', dep = 0) => !list.length ? `${ind}pass\n` : list.map(b => b.k === 'fwd' ? `${ind}robot.forward(${b.n})\n` : b.k === 'turn' ? `${ind}robot.turn_${b.d === 'L' ? 'left' : 'right'}()\n`
    : b.k === 'rep' ? `${ind}for ${'ijk'[dep] || 'n'} in range(${b.n}):\n${py(b.body, ind + '    ', dep + 1)}` : `${ind}if robot.wall_ahead():\n${py(b.then, ind + '    ', dep)}${ind}else:\n${py(b.else, ind + '    ', dep)}`).join('');

  /* ---------- mazes and the interpreter ---------- */
  function parse(L) { let s, goal; L.grid.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === 'S') s = { x, y }; if (ch === 'G') goal = { x, y }; })); return { g: L.grid, start: { ...s, d: DIRS.indexOf(L.d) }, goal }; }
  const isWall = (g, x, y) => y < 0 || y >= g.length || x < 0 || x >= g[0].length || g[y][x] === '#';
  function* gen(list, s, g) {
    for (const b of list) {
      if (b.k === 'fwd') for (let i = 0; i < b.n; i++) yield { b, a: 'F' };
      else if (b.k === 'turn') yield { b, a: b.d };
      else if (b.k === 'rep') for (let i = 0; i < b.n; i++) yield* gen(b.body, s, g);
      else { const w = isWall(g, s.x + DX[s.d], s.y + DY[s.d]); yield { b, a: '?', w }; yield* gen(w ? b.then : b.else, s, g); }
    }
  }
  function apply(s, a, P) {
    if (a === 'L') s.d = (s.d + 3) % 4;
    else if (a === 'R') s.d = (s.d + 1) % 4;
    else if (a === 'F') {
      const nx = s.x + DX[s.d], ny = s.y + DY[s.d];
      if (isWall(P.g, nx, ny)) { s.bump = [nx, ny]; return 'bump'; }
      s.x = nx; s.y = ny; s.trail.push([nx, ny]);
      if (nx === P.goal.x && ny === P.goal.y) return 'goal';
    }
    return 'ok';
  }
  const fresh = P => ({ ...P.start, trail: [[P.start.x, P.start.y]] });
  function simulate(list, P) { const s = fresh(P); let n = 0; for (const step of gen(list, s, P.g)) { const r = apply(s, step.a, P); if (r !== 'ok') return { r, s }; if (++n > MAXSTEPS) return { r: 'long', s }; } return { r: 'end', s }; }
  const level = () => ex.lv === 'c' ? ex.custom : S.levels[ex.lv];
  const PAR = S.levels.map(L => count(fromSpec(L.sol)));
  const par = () => ex.lv === 'c' ? null : PAR[ex.lv];
  const starsFor = n => { const p = par(); return p == null ? 3 : n <= p ? 3 : n <= p + 2 ? 2 : 1; };

  function render(app, h, state) {
    st = state;
    ex = st.ex = Object.assign({ tab: 'play', seen: [], lv: 0, progs: {}, stars: {}, slot: 'root', code: false, custom: null,
      bi: 0, bwrong: [], bok: false, bdone: 0, bld: newBuild(), tool: '#', bmsg: '' }, st.ex || {});
    app.innerHTML = `<section class="band"><div class="wrap">
      <p class="tag">${S.exploreLabel}</p>
      <h2 tabindex="-1">Program Zip</h2>
      <p>${S.exploreJourney}. <span id="x-seen"></span></p>
      <div class="tabs scroll" role="tablist" aria-label="Activities">${tabs.map(([k, l]) => `<button role="tab" data-tab="${k}" aria-selected="${ex.tab === k}">${l}</button>`).join('')}</div>
      <div id="xp" role="tabpanel"></div>
      <div class="navrow"><button data-go="lesson-${S.lessons.length}" id="back">Back</button><button class="main" data-act="toquiz" id="next">I'm ready for the quiz</button></div>
    </div></section>`;
    sec = app.firstElementChild;
    sec.addEventListener('click', click);
    sec.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button]')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
    });
    show();
  }
  function stop() { clearInterval(timer); timer = null; R = null; }
  function show() {
    clearInterval(timer); timer = null;
    if (!ex.seen.includes(ex.tab)) ex.seen.push(ex.tab);
    sec.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === ex.tab));
    $('#x-seen', sec).textContent = `You have tried ${ex.seen.length} of ${tabs.length}.`;
    ({ play, bugs, build })[ex.tab]($('#xp', sec));
  }

  /* ---------- play ---------- */
  const starTxt = n => '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n);
  function play(box) {
    const L = level(), P = parse(L), p = par();
    box.innerHTML = `<div class="lvbar scroll" role="group" aria-label="Levels">${S.levels.map((l, i) => `<button class="lvbtn t-${l.theme}" data-lv="${i}" aria-pressed="${ex.lv === i}" aria-label="Level ${i + 1}: ${l.name}${ex.stars[i] ? `, ${ex.stars[i]} stars` : ''}"><b>${i + 1}</b><span>${ex.stars[i] ? starTxt(ex.stars[i]) : '·'}</span></button>`).join('')}
        ${ex.custom ? `<button class="lvbtn t-${ex.custom.theme}" data-lv="c" aria-pressed="${ex.lv === 'c'}" aria-label="Your maze"><b>✎</b><span>yours</span></button>` : ''}</div>
      <div class="lgrid">
        <div class="panel boardp"><div class="lhead"><h3>${ex.lv === 'c' ? 'Your maze' : `Level ${ex.lv + 1}: ${L.name}`}</h3>
            <p class="cap">${p != null ? `Three stars: ${p} block${p > 1 ? 's' : ''} or fewer.` : 'Get Zip to the goal.'}${L.max ? ` <b>Limit: ${L.max} blocks.</b>` : ''}</p></div>
          <div id="bwrap">${A.board(P.g, L.theme, { robot: { x: P.start.x, y: P.start.y, d: DIRS[P.start.d] }, live: true, label: `${L.name} maze, ${L.theme} theme. Zip starts facing ${{ N: 'north', E: 'east', S: 'south', W: 'west' }[L.d]}.` })}</div>
          <p id="status" class="fb" aria-live="polite">Build a program, then press Run or Step.</p>
          <div class="runrow"><button class="main big" data-run>▶ Run</button><button data-step>Step</button><button data-reset>Reset</button><button data-showcode aria-pressed="${ex.code}">Show code</button></div>
          <div id="result"></div></div>
        <div class="panel progp"><h3>Program <span id="bcount" class="cap"></span></h3><p class="cap tip">${L.tip}</p>
          <div class="palette" aria-label="Add a block">${['fwd', 'turn', 'rep', 'if'].filter(k => L.blocks.includes(k)).flatMap(k => k === 'turn' ? ['L', 'R'] : [k]).map(k => `<button class="pal k-${k === 'L' || k === 'R' ? 'turn' : k}" data-add="${k}">+ ${NAMES[k]}</button>`).join('')}</div>
          <div id="prog"></div><button data-clear class="clearbtn">Clear program</button>
          <div id="code"${ex.code ? '' : ' hidden'}></div></div>
      </div>`;
    reset(true);
  }
  function blk(b) {
    const now = R && R.cur === b.id ? ' now' : '';
    const num = `<button class="nb" data-n="${b.id}" data-dn="-1" aria-label="Smaller number">−</button><b class="num">${b.n}</b><button class="nb" data-n="${b.id}" data-dn="1" aria-label="Bigger number">+</button>`;
    const head = b.k === 'fwd' ? `<span>forward</span>${num}` : b.k === 'turn' ? `<span>turn</span><button class="pill" data-flip="${b.id}" aria-label="Turn ${b.d === 'L' ? 'left' : 'right'}. Tap to change.">${b.d === 'L' ? 'left ↺' : 'right ↻'}</button>`
      : b.k === 'rep' ? `<span>repeat</span>${num}<span>times</span>` : '<span>if wall ahead</span>';
    return `<li class="blk k-${b.k}${now}" data-id="${b.id}"><div class="bhead">${head}<span class="sp"></span><button class="x" data-up="${b.id}" aria-label="Move up">↑</button><button class="x" data-del="${b.id}" aria-label="Delete block">✕</button></div>
      ${kids(b).map(([f, l]) => `<div class="inner">${b.k === 'if' ? `<span class="ilabel">${f === 'then' ? 'then' : 'otherwise'}</span>` : ''}<ol class="blist">${l.map(blk).join('')}</ol>${slotBtn(b.id + ':' + f)}</div>`).join('')}</li>`;
  }
  const slotBtn = slot => `<button class="slot${ex.slot === slot ? ' on' : ''}" data-slot="${slot}" aria-pressed="${ex.slot === slot}">${ex.slot === slot ? '▸ new blocks go here' : '+ put new blocks here'}</button>`;
  function paintProg() {
    if (!slotList(ex.slot)) ex.slot = 'root';
    const list = prog(), n = count(list), L = level();
    $('#prog', sec).innerHTML = `<ol class="blist root" aria-label="Your program">${list.map(blk).join('')}</ol>${slotBtn('root')}`;
    $('#bcount', sec).textContent = `· ${n} block${n === 1 ? '' : 's'}`;
    const over = L.max && n > L.max;
    $('[data-run]', sec).disabled = $('[data-step]', sec).disabled = !n || over;
    if (over) setStatus(`Too many blocks! The limit is ${L.max}. Try a loop or the sensor.`, 'try');
    $('#code', sec).innerHTML = `<p class="cap">Your program in Python:</p><pre class="py"><code>${py(list).replace(/</g, '&lt;')}</code></pre>`;
  }
  const setStatus = (msg, cls = '') => { const el = $('#status', sec); if (el) { el.className = 'fb ' + cls; el.innerHTML = msg; } };
  function paintBot(mood) {
    const b = $('#bot', sec); if (!b || !R) return;
    b.style.transform = `translate(${R.s.x * C + C / 2}px,${R.s.y * C + C / 2}px)`;
    $('.botin', b).innerHTML = A.robot(DIRS[R.s.d], mood) + (mood ? '' : A.facing(DIRS[R.s.d]));
    const tr = $('#trail', sec); if (tr) tr.setAttribute('points', R.s.trail.map(([x, y]) => `${x * C + C / 2},${y * C + C / 2}`).join(' '));
  }
  function mark() { sec.querySelectorAll('.blk.now').forEach(e => e.classList.remove('now')); if (R && R.cur) { const e = sec.querySelector(`.blk[data-id="${R.cur}"]`); if (e) e.classList.add('now'); } }
  function reset(quiet) {
    clearInterval(timer); timer = null;
    const P = parse(level());
    R = { P, s: fresh(P), it: null, status: 'idle', cur: null, n: 0 };
    paintProg(); paintBot(''); mark();
    const res = $('#result', sec); if (res) res.innerHTML = '';
    if (!quiet) setStatus('Reset. Zip is back at the start.');
    else if (!(level().max && count(prog()) > level().max)) setStatus(prog().length ? 'Press Run to watch, or Step to go one block at a time.' : 'Add blocks to build a program.');
  }
  function stepOnce() {
    if (!R || ['goal', 'bump', 'end', 'long'].includes(R.status)) reset(true);
    if (!R.it) { R.it = gen(prog(), R.s, R.P.g); R.status = 'running'; }
    const nx = R.it.next();
    if (nx.done) return finish('end');
    const { b, a, w } = nx.value; R.cur = b.id; mark();
    const r = apply(R.s, a, R.P);
    if (a === '?') { setStatus(`Sensor: wall ahead? <b>${w ? 'Yes' : 'No'}</b>, so Zip does the <b>${w ? 'then' : 'otherwise'}</b> part.`); kit().sfx('pop'); }
    else if (a === 'F') { setStatus(`forward: Zip moves 1 square.`); kit().sfx(r === 'bump' ? 'bump' : 'step'); }
    else { setStatus(`turn ${a === 'L' ? 'left' : 'right'}: Zip turns on the spot.`); kit().sfx('click'); }
    paintBot(r === 'bump' ? 'oops' : '');
    if (r !== 'ok') return finish(r);
    if (++R.n > MAXSTEPS) return finish('long');
  }
  function finish(r) {
    clearInterval(timer); timer = null; R.status = r;
    const n = count(prog()), res = $('#result', sec);
    if (r === 'goal') {
      const s = starsFor(n), k = ex.lv; ex.stars[k] = Math.max(ex.stars[k] || 0, s); paintBot('party'); kit().sfx('win');
      setStatus(`<b>Goal!</b> Zip made it using ${n} block${n === 1 ? '' : 's'}.`, 'good');
      const next = ex.lv === 'c' ? null : ex.lv + 1 < S.levels.length ? ex.lv + 1 : null;
      res.innerHTML = `<div class="winbox"><span class="stars" aria-label="${s} stars">${starTxt(s)}</span><p>${s === 3 ? 'Perfect program!' : `Can you do it in ${par()} blocks? ${level().blocks.includes('if') ? 'Let the sensor do more work.' : 'Look for a pattern to loop.'}`}</p>
        <div class="row">${next != null ? `<button class="main" data-lv="${next}">Next level →</button>` : ex.lv === 'c' ? '<button data-tab="build">Build another maze</button>' : '<b>You finished all 12 levels!</b>'}</div></div>`;
      const lb = sec.querySelector(`.lvbtn[data-lv="${ex.lv}"] span`); if (lb && ex.lv !== 'c') lb.textContent = starTxt(ex.stars[ex.lv]);
    } else if (r === 'bump') { setStatus('<b>Bump!</b> Zip hit a wall. The highlighted block is where it went wrong. Press Reset and fix it.', 'try'); const bi = $('#bot .botin', sec); if (bi) { bi.classList.remove('bumping'); void bi.getBoundingClientRect(); bi.classList.add('bumping'); } }
    else if (r === 'end') { paintBot('oops'); kit().sfx('bad'); setStatus('Zip ran out of blocks before reaching the goal. Add more blocks.', 'try'); }
    else { paintBot('oops'); setStatus('Zip took over 400 steps. Is a repeat number too big?', 'try'); }
  }

  /* ---------- bug hunt ---------- */
  function flat(spec, dep = 0, out = []) { for (const s of spec) { out.push({ s, dep, text: s[0] === 'F' ? `forward ${s[1]}` : s[0] === 'L' ? 'turn left' : s[0] === 'R' ? 'turn right' : s[0] === 'rep' ? `repeat ${s[1]} times` : 'if wall ahead', k: s[0] === 'F' ? 'fwd' : s[0] === 'rep' ? 'rep' : s[0] === 'if' ? 'if' : 'turn' }); if (s[0] === 'rep') flat(s[2], dep + 1, out); } return out; }
  function fixSpec(spec, bad, fix) { let i = 0; const walk = sp => sp.map(s => { const me = i++; if (me === bad) return fix; return s[0] === 'rep' ? ['rep', s[1], walk(s[2])] : s; }); return walk(spec); }
  function bugs(box) {
    if (ex.bi >= S.bugs.length) {
      box.innerHTML = `<div class="panel endbox">${A.robotSvg('S', 'party', 120)}<h3>All ${S.bugs.length} bugs squashed!</h3><p class="lead">That is debugging: find the first block that goes wrong, fix it, test again.</p><button data-brestart>Hunt again</button></div>`;
      return;
    }
    const B = S.bugs[ex.bi], L = { grid: B.grid, d: B.d, theme: 'factory' }, P = parse(L);
    const spec = ex.bok ? fixSpec(B.prog, B.bad, B.fix) : B.prog, res = simulate(fromSpec(spec), P), lines = flat(spec);
    const end = res.s;
    box.innerHTML = `<p class="lead">Each program has one bug. Watch where Zip goes wrong, then tap the block with the bug. <span class="cap">Bug ${ex.bi + 1} of ${S.bugs.length}</span></p>
      <div class="lgrid"><div class="panel">${A.board(P.g, 'factory', { robot: { x: end.x, y: end.y, d: DIRS[end.d], mood: res.r === 'goal' ? 'happy' : 'oops' }, trail: end.trail, trailCol: res.r === 'goal' ? '#2f9e44' : '#fa5252', trailCls: res.r === 'goal' ? '' : 'bad', bump: res.r === 'bump' ? end.bump : null,
          label: res.r === 'goal' ? 'The fixed program takes Zip to the goal.' : res.r === 'bump' ? 'Zip bumps into a wall.' : 'Zip stops before the goal.' })}
          <p class="cap">${res.r === 'goal' ? 'Fixed! Zip reaches the goal.' : res.r === 'bump' ? 'Zip follows the red path, then bumps into a wall.' : 'Zip follows the red path and stops before the goal.'}</p></div>
        <div class="panel"><h3>${ex.bok ? 'Fixed program' : 'Buggy program'}</h3>
          <ol class="code-list">${lines.map((ln, i) => `<li style="--dep:${ln.dep}"><button class="kb ${ln.k}${ex.bwrong.includes(i) ? ' wrong' : ''}${ex.bok && i === B.bad ? ' fixedline' : ''}" data-bline="${i}"${ex.bok || ex.bwrong.includes(i) ? ' disabled' : ''}>${ln.text}</button></li>`).join('')}</ol>
          <p class="fb ${ex.bok ? 'good' : ex.bwrong.length ? 'try' : ''}" aria-live="polite">${ex.bok ? `<b>Bug found!</b> ${B.why}` : ex.bwrong.length ? '<b>That block is fine.</b> Find the first block where Zip does something unexpected.' : ''}</p>
          ${ex.bok ? `<button class="main" data-bnext>${ex.bi < S.bugs.length - 1 ? 'Next bug' : 'Finish'}</button>` : ''}</div></div>`;
  }

  /* ---------- maze builder ---------- */
  function newBuild() { const g = [...Array(6)].map((_, y) => [...Array(8)].map((_, x) => x === 0 || y === 0 || x === 7 || y === 5 ? '#' : '.')); g[1][1] = 'S'; g[4][6] = 'G'; return { g, d: 1, theme: 'factory' }; }
  function reachable(b) { const g = b.g, q = []; let s, goal; g.forEach((r, y) => r.forEach((c, x) => { if (c === 'S') s = [x, y]; if (c === 'G') goal = [x, y]; })); if (!s || !goal) return false;
    const seen = new Set([s + '']); q.push(s); while (q.length) { const [x, y] = q.shift(); if (x === goal[0] && y === goal[1]) return true; for (let d = 0; d < 4; d++) { const nx = x + DX[d], ny = y + DY[d], k = nx + ',' + ny; if (!seen.has(k) && g[ny] && g[ny][nx] && g[ny][nx] !== '#') { seen.add(k); q.push([nx, ny]); } } } return false; }
  function build(box) {
    const b = ex.bld, grid = b.g.map(r => r.join('')), P = parse({ grid, d: DIRS[b.d] });
    box.innerHTML = `<p class="lead">Design a maze, then test it with your own program. Tap squares to change them.</p>
      <div class="lgrid"><div class="panel">${A.board(grid, b.theme, { tap: true, robot: P.start.x != null ? { x: P.start.x, y: P.start.y, d: DIRS[b.d] } : null, botId: 'bbot', label: 'Your maze. Tap a square to change it.' })}
          <p class="fb ${ex.bmsg ? 'try' : ''}" aria-live="polite">${ex.bmsg}</p></div>
        <div class="panel"><h3>Tools</h3>
          <div class="seg" role="group" aria-label="Tool">${[['#', 'Wall'], ['.', 'Floor'], ['S', 'Start'], ['G', 'Goal']].map(([k, l]) => `<button data-tool="${k}" aria-pressed="${ex.tool === k}">${l}</button>`).join('')}</div>
          <button data-bturn>Turn Zip (facing ${{ N: 'north', E: 'east', S: 'south', W: 'west' }[DIRS[b.d]]})</button>
          <h3>Theme</h3><div class="seg" role="group" aria-label="Theme">${['space', 'jungle', 'factory'].map(k => `<button data-btheme="${k}" aria-pressed="${b.theme === k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</div>
          <div class="row"><button class="main" data-btest>Test my maze</button><button data-bclear>Start again</button></div>
          <p class="cap">Your maze is not saved. Ask a partner to solve it on this screen.</p></div></div>`;
  }

  /* ---------- events ---------- */
  function edit(fn) { fn(); if (R && R.status !== 'idle') reset(true); else paintProg(); kit().sfx('click'); }
  function click(e) {
    const t = e.target.closest('button, [data-bcell]');
    if (!t) return;
    const d = t.dataset;
    if (d.tab) { ex.tab = d.tab; kit().sfx('click'); show(); return; }
    if (d.lv !== undefined) { ex.lv = d.lv === 'c' ? 'c' : +d.lv; ex.slot = 'root'; kit().sfx('click'); show(); return; }
    if (d.add) { edit(() => { const list = slotList(ex.slot) || prog(); list.push(d.add === 'L' || d.add === 'R' ? mk('turn', { d: d.add }) : mk(d.add));
      const nb = list[list.length - 1]; if (nb.k === 'rep') ex.slot = nb.id + ':body'; else if (nb.k === 'if') ex.slot = nb.id + ':then'; }); return; }
    if (d.slot) { ex.slot = d.slot; paintProg(); return; }
    if (d.del) { edit(() => { const r = find(prog(), d.del); if (r) r.list.splice(r.i, 1); }); return; }
    if (d.up) { edit(() => { const r = find(prog(), d.up); if (r && r.i > 0) [r.list[r.i - 1], r.list[r.i]] = [r.list[r.i], r.list[r.i - 1]]; }); return; }
    if (d.n) { edit(() => { const r = find(prog(), d.n); if (r) { const [lo, hi] = LIM[r.b.k]; r.b.n = Math.max(lo, Math.min(hi, r.b.n + +d.dn)); } }); return; }
    if (d.flip) { edit(() => { const r = find(prog(), d.flip); if (r) r.b.d = r.b.d === 'L' ? 'R' : 'L'; }); return; }
    if (d.clear !== undefined) { edit(() => { ex.progs[ex.lv] = []; ex.slot = 'root'; }); return; }
    if (d.showcode !== undefined) { ex.code = !ex.code; t.setAttribute('aria-pressed', ex.code); $('#code', sec).hidden = !ex.code; return; }
    if (d.reset !== undefined) { reset(false); return; }
    if (d.step !== undefined) { clearInterval(timer); timer = null; stepOnce(); return; }
    if (d.run !== undefined) {
      if (timer) return;
      reset(true); setStatus('Running…');
      timer = setInterval(() => { stepOnce(); if (R.status !== 'running') { clearInterval(timer); timer = null; } }, SPEED);
      return;
    }
    if (d.bline !== undefined) { const i = +d.bline; if (i === S.bugs[ex.bi].bad) { ex.bok = true; ex.bdone = Math.max(ex.bdone, ex.bi + 1); kit().sfx('ok'); } else { ex.bwrong.push(i); kit().sfx('bad'); } show(); return; }
    if (d.bnext !== undefined) { ex.bi++; ex.bwrong = []; ex.bok = false; if (ex.bi >= S.bugs.length) kit().sfx('win'); show(); return; }
    if (d.brestart !== undefined) { ex.bi = 0; ex.bwrong = []; ex.bok = false; show(); return; }
    if (d.tool) { ex.tool = d.tool; show(); return; }
    if (d.btheme) { ex.bld.theme = d.btheme; show(); return; }
    if (d.bturn !== undefined) { ex.bld.d = (ex.bld.d + 1) % 4; kit().sfx('click'); show(); return; }
    if (d.bclear !== undefined) { ex.bld = newBuild(); ex.bmsg = ''; show(); return; }
    if (d.bcell) {
      const [x, y] = d.bcell.split(',').map(Number), g = ex.bld.g, cur = g[y][x];
      ex.bmsg = '';
      if ((cur === 'S' || cur === 'G') && ex.tool !== cur) ex.bmsg = 'Move the start or goal by choosing that tool and tapping a new square.';
      else if (ex.tool === 'S' || ex.tool === 'G') { g.forEach(r => r.forEach((c, i) => { if (c === ex.tool) r[i] = '.'; })); g[y][x] = ex.tool; }
      else g[y][x] = ex.tool;
      kit().sfx('pop'); show(); return;
    }
    if (d.btest !== undefined) {
      if (!reachable(ex.bld)) { ex.bmsg = 'Zip cannot reach the goal in this maze. Open a path first.'; kit().sfx('bad'); show(); return; }
      ex.custom = { name: 'Your maze', theme: ex.bld.theme, d: DIRS[ex.bld.d], blocks: ['fwd', 'turn', 'rep', 'if'], grid: ex.bld.g.map(r => r.join('')), tip: 'Can you solve your own maze? Then challenge a partner.' };
      ex.progs.c = []; ex.lv = 'c'; ex.tab = 'play'; ex.slot = 'root'; kit().sfx('ok'); show();
    }
  }

  window.TESTX = async (d, sleep) => {
    const c = s => { const el = d.querySelector(s); if (!el) throw new Error('missing ' + s); el.dispatchEvent(new MouseEvent('click', { bubbles: true })); };
    const out = [];
    try {
    c('[data-tab=play]'); await sleep(10);
    // build level 2 by hand with the palette
    c('[data-lv="1"]'); await sleep(5);
    c('[data-add="fwd"]'); c('[data-dn="1"]'); c('[data-add="L"]'); c('[data-add="fwd"]');
    const ids = prog().map(b => b.id);
    c(`[data-flip="${ids[1]}"]`); for (let i = 0; i < 2; i++) c(`[data-n="${ids[2]}"][data-dn="1"]`); await sleep(5);
    const built = JSON.stringify(prog().map(b => [b.k, b.n || b.d]));
    c('[data-run]'); await sleep(SPEED * 9);
    out.push(`hand-built level 2 ${built} → ${R.status}, stars ${ex.stars[1]}, trail ${R.s.trail.length}`);
    // every level with its known solution, stepped
    const res = [];
    for (let i = 0; i < S.levels.length; i++) {
      c(`[data-lv="${i}"]`); await sleep(3); ex.progs[i] = fromSpec(S.levels[i].sol); paintProg();
      let guard = 0; c('[data-step]'); while (R.status === 'running' && guard++ < 500) stepOnce();
      res.push(`${i + 1}:${R.status === 'goal' ? ex.stars[i] + '★' : R.status}`);
    }
    out.push(`levels ${res.join(' ')}`);
    c('[data-lv="5"]'); await sleep(3); ex.progs[5] = fromSpec([['F', 1], ['R'], ['F', 1], ['L'], ['F', 1], ['R'], ['F', 1]]); paintProg();
    out.push(`limit on level 6 blocks run ${d.querySelector('[data-run]').disabled}`);
    c('[data-lv="6"]'); await sleep(3); c('[data-showcode]'); await sleep(3);
    out.push(`python: ${d.querySelector('#code code').textContent.trim().replace(/\n/g, ' / ')}`);
    c('[data-lv="0"]'); await sleep(3); ex.progs[0] = fromSpec([['F', 2], ['L'], ['F', 1]]); paintProg(); c('[data-step]'); c('[data-step]'); c('[data-step]'); c('[data-step]');
    const bumped = R.status; ex.progs[0] = fromSpec([['F', 2]]); c('[data-reset]'); c('[data-run]'); await sleep(SPEED * 4);
    out.push(`bump ${bumped}, short program ${R.status}`);
    const six = simulate(fromSpec([['rep', 3, [['F', 2]]]]), parse({ grid: ['##########', '#S......G#', '##########'], d: 'E' })).s.x - 1;
    out.push(`repeat 3 × forward 2 = ${six} squares`);
    c('[data-tab=bugs]'); await sleep(10);
    for (const B of S.bugs) { if (flat(B.prog).length > 1) { c(`[data-bline="${B.bad === 0 ? 1 : 0}"]`); await sleep(2); } c(`[data-bline="${B.bad}"]`); await sleep(3); if (!/Fixed/.test(d.querySelector('#xp').textContent)) out.push('bug fix did not reach goal'); c('[data-bnext]'); await sleep(3); }
    out.push(`bugs fixed ${ex.bdone}/${S.bugs.length}`);
    c('[data-tab=build]'); await sleep(10);
    c('[data-tool="#"]'); for (let y = 1; y <= 4; y++) c(`[data-bcell="3,${y}"]`); c('[data-btest]'); await sleep(3);
    const blocked = /cannot reach/.test(d.querySelector('#xp').textContent);
    c('[data-tool="."]'); c('[data-bcell="3,4"]'); c('[data-btheme="space"]'); c('[data-btest]'); await sleep(10);
    ex.progs.c = fromSpec([['R'], ['F', 3], ['L'], ['F', 5]]); paintProg(); c('[data-step]'); let g = 0; while (R.status === 'running' && g++ < 100) stepOnce();
    out.push(`builder: blocked maze refused ${blocked}, custom maze solved ${R.status}`);
    } catch (err) { out.push('FAILED ' + err.message + ' @ ' + (err.stack || '').split('\n')[1]); }
    return out.join(' | ');
  };

  window.EXPLORE = { ids: tabs.map(t => t[0]), render, stop };
})();
