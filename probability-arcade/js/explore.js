/* Probability Arcade: coin flipper, dice roller, spinner maker, mystery bag and Fair or unfair? kit.js calls render() and stop(). */
(() => {
  const S = window.SITE, A = window.ART;
  const $ = (s, r = document) => r.querySelector(s);
  const kit = () => window.KIT || { sfx() {} };
  const CAP = 1000, FCAP = 500;
  const tabs = [['coin', 'Coin flipper'], ['dice', 'Dice roller'], ['spin', 'Spinner maker'], ['bag', 'Mystery bag'], ['fair', 'Fair or unfair?']];
  const pct = (a, n) => n ? Math.round(a / n * 100) : 0;
  const pick = p => { let r = Math.random(), i = 0; for (; i < p.length - 1; i++) { r -= p[i]; if (r < 0) break; } return i; };
  const fmt = n => n.toLocaleString('en-GB');
  let st, ex, sec, spinT = null, anim = '';

  function newMix() {
    let m;
    do { m = [0, 0, 0, 0]; for (let i = 0; i < 10; i++) m[Math.floor(Math.random() * 4)]++; } while (m.filter(x => x).length < 2 || Math.max(...m) > 6);
    return m;
  }
  function render(app, h, state) {
    st = state;
    ex = st.ex = Object.assign({ tab: 'coin', seen: [],
      coin: { h: 0, t: 0, last: [], pts: [], run: 0, face: null, best: 0, bestFace: null },
      dice: { mode: 1, c: {}, n: 0, last: [] },
      sp: { secs: [0, 1, 2, 3], res: [0, 0, 0, 0], n: 0, rot: 0, last: null, busy: false },
      bag: { mix: newMix(), d: [0, 0, 0, 0], n: 0, guess: [0, 0, 0, 0], shown: false, last: null },
      fair: { r: 0, c: [], n: 0, picked: null, score: 0, done: false } }, st.ex || {});
    app.innerHTML = `<section class="band"><div class="wrap">
      <p class="tag">${S.exploreLabel}</p>
      <h2 tabindex="-1">Welcome to the chance lab</h2>
      <p>Every machine here is an experiment. Nothing to win or lose, just results to explain. <span id="x-seen"></span></p>
      <div class="tabs scroll" role="tablist" aria-label="Arcade machines">${tabs.map(([k, l]) => `<button role="tab" data-tab="${k}" aria-selected="${ex.tab === k}">${l}</button>`).join('')}</div>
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
  function stop() { clearTimeout(spinT); spinT = null; if (ex) ex.sp.busy = false; }
  function show() {
    if (!ex.seen.includes(ex.tab)) ex.seen.push(ex.tab);
    sec.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === ex.tab));
    $('#x-seen', sec).textContent = `You have tried ${ex.seen.length} of 5.`;
    ({ coin, dice, spin, bag, fair })[ex.tab]($('#xp', sec));
    anim = '';
  }
  const runBtns = (act, n, cap, verb) => `<div class="row runbtns">${[1, 10, 100, 1000].map(k => `<button class="${k === 1 ? 'main' : ''}" data-${act}="${k}"${n >= cap ? ' disabled' : ''}>${verb} ${k === 1 ? 'once' : fmt(k) + ' times'}</button>`).join('')}
    <button class="ghost" data-reset="${act}"${n ? '' : ' disabled'}>Reset</button></div>
    <p class="cap">Trials: <b>${fmt(n)}</b> of ${fmt(cap)}${n >= cap ? '. That is the limit: press Reset to start a new experiment.' : '.'}</p>`;

  /* ---------- coin flipper ---------- */
  function flip(k) {
    const c = ex.coin, n0 = c.h + c.t;
    k = Math.min(k, CAP - n0);
    for (let i = 0; i < k; i++) {
      const f = Math.random() < .5 ? 'H' : 'T';
      f === 'H' ? c.h++ : c.t++;
      c.run = f === c.face ? c.run + 1 : 1; c.face = f;
      if (c.run > c.best) { c.best = c.run; c.bestFace = f; }
      c.last.push(f); if (c.last.length > 30) c.last.shift();
      const n = c.h + c.t;
      if (n <= 100 || n % 5 === 0) c.pts.push([n, c.h / n]);
    }
    return k;
  }
  function coin(box) {
    const c = ex.coin, n = c.h + c.t;
    const cap = n === 0 ? 'Press a button to flip. Watch the pink line as the flips add up.' : n < 30 ? 'With only a few flips, the proportion of heads can be a long way from 50%.'
      : n < 400 ? 'Keep going. Notice how the swings get smaller as the number of flips grows.' : 'After hundreds of flips, the proportion of heads settles close to 50%, even though the numbers of heads and tails are rarely exactly equal.';
    box.innerHTML = `<div class="agrid">
      <div class="panel machine">
        <div class="coinbox">${c.face ? A.coin(c.face, 120, anim === 'coin' ? 'flipping' : '') : A.coin('H', 120, 'idle')}</div>
        ${runBtns('flip', n, CAP, 'Flip')}
        <div class="stats"><p><b class="big-num">${fmt(c.h)}</b> heads <span class="mut">(${pct(c.h, n)}%)</span></p><p><b class="big-num">${fmt(c.t)}</b> tails <span class="mut">(${pct(c.t, n)}%)</span></p></div>
        <p class="lastrow" aria-label="Most recent flips">${c.last.map(f => `<i class="${f}">${f}</i>`).join('')}</p>
        ${c.best >= 3 ? `<p class="streak">Longest run so far: <b>${c.best} ${c.bestFace === 'H' ? 'heads' : 'tails'} in a row</b>. Runs like this happen just by chance, and the next flip is still 50:50.</p>` : ''}
      </div>
      <div class="panel">
        <h3>Proportion of heads</h3>
        ${A.lineChart(c.pts, { label: `Proportion of heads after ${n} flips: ${pct(c.h, n)}%. Expected 50%.` })}
        <p class="cap" aria-live="polite">${cap}</p>
      </div></div>`;
  }

  /* ---------- dice roller ---------- */
  const outs = m => m === 1 ? [1, 2, 3, 4, 5, 6] : [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const ways = t => 6 - Math.abs(t - 7);
  function roll(k) {
    const d = ex.dice;
    k = Math.min(k, CAP - d.n);
    for (let i = 0; i < k; i++) {
      const a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 6), v = d.mode === 1 ? a : a + b;
      d.c[v] = (d.c[v] || 0) + 1; d.n++; d.last = d.mode === 1 ? [a] : [a, b];
    }
    return k;
  }
  function dice(box) {
    const d = ex.dice, o = outs(d.mode), act = o.map(v => d.c[v] || 0), exp = o.map(v => d.n * (d.mode === 1 ? 1 / 6 : ways(v) / 36));
    const top = d.n ? o[act.indexOf(Math.max(...act))] : null;
    box.innerHTML = `<div class="seg" role="group" aria-label="Number of dice"><button data-mode="1" aria-pressed="${d.mode === 1}">One dice</button><button data-mode="2" aria-pressed="${d.mode === 2}">Two dice, added</button></div>
      <div class="agrid">
        <div class="panel machine">
          <div class="dicebox">${(d.last.length ? d.last : d.mode === 1 ? [6] : [3, 4]).map((v, i) => A.die(v, 96, i ? '#ff5fa2' : '#fff', i ? '#fff' : '#2a2150', anim === 'dice' ? 'rolling' : '')).join('')}</div>
          ${d.last.length && d.mode === 2 ? `<p class="lead center">${d.last[0]} + ${d.last[1]} = <b>${d.last[0] + d.last[1]}</b></p>` : ''}
          ${runBtns('roll', d.n, CAP, 'Roll')}
          <p>${d.mode === 1 ? 'Each number has a 1 in 6 chance.' : 'Totals in the middle can be made in more ways, so they come up more often. 7 can be made 6 ways out of 36.'}</p>
        </div>
        <div class="panel">
          <h3>${d.mode === 1 ? 'Each number' : 'Each total'}: actual and expected</h3>
          ${A.barChart(o.map(String), act, exp, { label: d.mode === 1 ? 'Rolls of one dice' : 'Totals of two dice' })}
          <p class="cap" aria-live="polite">${d.n ? `Most common so far: <b>${top}</b>. ${d.n < 100 ? 'With few rolls the bars are uneven. Roll more!' : 'The bars are getting close to the expected lines.'}` : 'Roll to start the chart.'}</p>
        </div></div>`;
  }

  /* ---------- spinner maker ---------- */
  function spinRes(i) { const s = ex.sp; s.res[s.secs[i]]++; s.n++; s.last = i; }
  function spin(box) {
    const s = ex.sp, k = s.secs.length, used = [0, 1, 2, 3].filter(c => s.secs.includes(c));
    const frac = c => { const m = s.secs.filter(x => x === c).length; return `${m}/${k}`; };
    box.innerHTML = `<div class="agrid">
      <div class="panel machine">
        <svg viewBox="-150 -150 300 300" class="wheel" role="group" aria-label="Spinner with ${k} equal sections. Tap a section to change its colour.">
          <g id="wheel" style="transform:rotate(${s.busy ? s.from : s.rot}deg)">${A.wheelG(s.secs, 120, { tap: !s.busy })}</g>${A.pointer(120)}</svg>
        <div class="row center"><button data-secs="-1"${k <= 2 || s.busy ? ' disabled' : ''} aria-label="Fewer sections">−</button><span><b>${k}</b> equal sections</span><button data-secs="1"${k >= 8 || s.busy ? ' disabled' : ''} aria-label="More sections">+</button></div>
        <div class="row center"><button class="main" id="s-spin"${s.busy || s.n >= CAP ? ' disabled' : ''}>Spin</button><button data-spin100${s.busy || s.n >= CAP ? ' disabled' : ''}>Spin 100 times</button><button class="ghost" data-reset="spin"${s.n && !s.busy ? '' : ' disabled'}>Reset</button></div>
        <p class="cap center" aria-live="polite">${s.busy ? 'Spinning…' : s.last !== null ? `Last spin: <b>${S.colours[s.secs[s.last]].name}</b>.` : 'Tap the sections to colour your spinner, then spin it.'} Spins: ${fmt(s.n)}.</p>
      </div>
      <div class="panel">
        <h3>Chances</h3>
        <ul class="probs">${used.map(c => `<li>${A.marble(c, 28)} <b>${S.colours[c].name}</b>: ${frac(c)} = ${Math.round(s.secs.filter(x => x === c).length / k * 100)}%</li>`).join('')}</ul>
        ${A.barChart(used.map(c => S.colours[c].name), used.map(c => s.res[c]), used.map(c => s.n * s.secs.filter(x => x === c).length / k), { cols: used.map(c => S.colours[c].col), label: 'Spinner results' })}
        <p class="cap">Changing the spinner starts a new experiment.</p>
      </div></div>`;
  }

  /* ---------- mystery bag ---------- */
  function draw(k) {
    const b = ex.bag;
    k = Math.min(k, CAP - b.n);
    for (let i = 0; i < k; i++) { const c = pick(b.mix.map(x => x / 10)); b.d[c]++; b.n++; b.last = c; }
    return k;
  }
  function bag(box) {
    const b = ex.bag, sum = b.guess.reduce((x, y) => x + y, 0);
    const right = b.shown ? b.guess.filter((g, i) => g === b.mix[i]).length : 0;
    box.innerHTML = `<p class="lead">This bag holds 10 marbles, but you cannot see inside. Take one out, note its colour and put it back. Do this many times, then guess what is in the bag.</p>
      <div class="agrid">
        <div class="panel machine">
          <svg viewBox="0 0 260 200" class="bagsvg" role="img" aria-label="${b.shown ? 'The open bag' : 'A closed mystery bag'}">
            <path d="M50 70Q34 190 130 190Q226 190 210 70Z" fill="#b48ad8" stroke="#7a4fa3" stroke-width="4"/><path d="M44 70Q130 ${b.shown ? 40 : 86} 216 70" fill="none" stroke="#7a4fa3" stroke-width="8" stroke-linecap="round"/>
            ${b.shown ? b.mix.flatMap((m, c) => Array(m).fill(c)).map((c, i) => A.marbleG(c, 13, 82 + (i % 4) * 32, 112 + Math.floor(i / 4) * 28)).join('') : '<text x="130" y="140" text-anchor="middle" font-size="44" font-weight="800" fill="#fff" fill-opacity=".85" font-family="Lexend,sans-serif">?</text>'}
            ${b.last !== null && !b.shown ? `<g class="${anim === 'bag' ? 'popout' : ''}">${A.marbleG(b.last, 18, 222, 34)}</g>` : ''}</svg>
          ${runBtns('draw', b.n, CAP, 'Take')}
        </div>
        <div class="panel">
          <h3>Results</h3>
          ${A.barChart(S.colours.map(c => c.name), b.d, b.shown ? b.mix.map(m => b.n * m / 10) : [0, 0, 0, 0], { cols: S.colours.map(c => c.col), label: 'Marbles taken from the bag' })}
          <ul class="probs">${S.colours.map((c, i) => `<li>${A.marble(i, 26)} ${c.name}: ${b.d[i]} <span class="mut">(${pct(b.d[i], b.n)}% of draws)</span></li>`).join('')}</ul>
          <h3>Your guess: how many of each in the bag?</h3>
          <div class="guess">${S.colours.map((c, i) => `<div>${A.marble(i, 26)}<button data-g="${i}" data-d="-1" aria-label="One fewer ${c.name}"${b.shown || !b.guess[i] ? ' disabled' : ''}>−</button><b>${b.guess[i]}</b><button data-g="${i}" data-d="1" aria-label="One more ${c.name}"${b.shown || sum >= 10 ? ' disabled' : ''}>+</button></div>`).join('')}</div>
          <p class="cap">Your guess adds up to ${sum} of 10.</p>
          ${b.shown ? `<p class="fb ${right === 4 ? 'good' : 'shown'}"><b>The bag held ${b.mix.map((m, i) => `${m} ${S.colours[i].name.toLowerCase()}`).join(', ')}.</b> You got ${right} of 4 colours exactly right. ${b.n < 50 ? 'More draws would give you better evidence.' : 'The more draws, the closer the proportions get to the real mix.'}</p><button class="main" data-newbag>Try a new bag</button>`
            : `<button class="main" data-reveal${sum === 10 && b.n >= 10 ? '' : ' disabled'}>Open the bag</button><p class="cap">${b.n < 10 ? 'Take at least 10 marbles first.' : sum !== 10 ? 'Make your guess add up to 10.' : 'Ready when you are.'}</p>`}
        </div></div>`;
  }

  /* ---------- Fair or unfair? ---------- */
  const labs = k => k === 'coin' ? ['Heads', 'Tails'] : k === 'die' ? ['1', '2', '3', '4', '5', '6'] : S.colours.map(c => c.name);
  const isFair = r => r.p.every(x => Math.abs(x - 1 / r.p.length) < .001);
  function fair(box) {
    const f = ex.fair;
    if (f.done) {
      box.innerHTML = `<div class="panel fairend">${A.bitSvg(f.score >= 4 ? 'wow' : 'happy', 120)}<h3>You checked all ${S.rounds.length} machines</h3>
        <p class="lead">You judged <b>${f.score} of ${S.rounds.length}</b> correctly.</p>
        <p>Chance can fool you with a few trials. The more evidence you collect, the more sure you can be.</p><button class="main" data-fairagain>Play again</button></div>`;
      return;
    }
    const r = S.rounds[f.r], L = labs(r.kind), c = L.map((_, i) => f.c[i] || 0), fairExp = L.map(() => f.n / L.length);
    const mood = f.picked !== null ? ((f.picked === 'fair') === isFair(r) ? 'wow' : 'think') : f.n >= 100 ? 'happy' : 'think';
    const say = f.picked !== null ? ((f.picked === 'fair') === isFair(r) ? 'Well spotted!' : 'Tricky! Chance fooled us there.')
      : !f.n ? `Is the ${r.name.toLowerCase()} fair? Test it, then decide.` : f.n < 50 ? `${f.n} trials is not much evidence yet. Small samples can look odd just by chance.` : f.n < 150 ? 'That is a fair amount of evidence. Compare the bars with the lines.' : 'That is plenty of evidence. What do you think?';
    const pic = r.kind === 'coin' ? A.coin('H', 90) : r.kind === 'die' ? A.die(6, 80) : `<svg viewBox="-80 -80 160 160" width="100" height="100" aria-hidden="true">${A.wheelG([0, 1, 2, 3], 64)}${A.pointer(64)}</svg>`;
    box.innerHTML = `<p class="tag">Machine ${f.r + 1} of ${S.rounds.length}. Score: ${f.score}</p>
      <div class="agrid">
        <div class="panel machine">
          <div class="host">${A.bitSvg(mood, 96)}<div class="speech" aria-live="polite">${say}</div></div>
          <div class="center">${pic}<h3>${r.name}</h3><p>If it is fair, each of the ${L.length} outcomes has a 1 in ${L.length} chance.</p></div>
          <div class="row center"><button class="main" data-test="10"${f.picked !== null || f.n >= FCAP ? ' disabled' : ''}>Test 10 times</button><button data-test="50"${f.picked !== null || f.n >= FCAP ? ' disabled' : ''}>Test 50 times</button></div>
          <p class="cap center">Trials: ${f.n} of ${FCAP}</p>
        </div>
        <div class="panel">
          ${A.barChart(L, c, fairExp, { label: `Results for the ${r.name}` })}
          <p class="cap">The blue lines show what a fair machine would give on average.</p>
          ${f.picked === null ? `<div class="row decide"><button class="big" data-pickfair="fair"${f.n >= 10 ? '' : ' disabled'}>It's fair</button><button class="big" data-pickfair="unfair"${f.n >= 10 ? '' : ' disabled'}>It's unfair</button></div>${f.n < 10 ? '<p class="cap">Test at least 10 times before you decide.</p>' : ''}`
            : `<p class="fb ${(f.picked === 'fair') === isFair(r) ? 'good' : 'shown'}"><b>It was ${isFair(r) ? 'fair' : 'unfair'}.</b> ${isFair(r) ? `Every outcome had a 1 in ${L.length} chance.` : `It was weighted: ${L[r.p.indexOf(Math.max(...r.p))]} came up ${Math.round(Math.max(...r.p) * 100)}% of the time instead of ${Math.round(100 / L.length)}%.`}</p>
              <button class="main" data-nextmachine>${f.r < S.rounds.length - 1 ? 'Next machine' : 'See my score'}</button>`}
        </div></div>`;
  }

  /* ---------- clicks ---------- */
  function click(e) {
    const t = e.target.closest('button, [data-sec]');
    if (!t) return;
    const d = t.dataset;
    if (d.tab) { ex.tab = d.tab; kit().sfx('click'); show(); return; }
    if (d.flip) { const k = flip(+d.flip); if (k) { anim = k === 1 ? 'coin' : ''; kit().sfx(k === 1 ? 'pop' : 'step'); } show(); return; }
    if (d.roll) { const k = roll(+d.roll); if (k) { anim = 'dice'; kit().sfx(k === 1 ? 'bump' : 'step'); } show(); return; }
    if (d.draw) { const k = draw(+d.draw); if (k) { anim = 'bag'; kit().sfx('pop'); } show(); return; }
    if (d.reset) {
      if (d.reset === 'flip') ex.coin = { h: 0, t: 0, last: [], pts: [], run: 0, face: null, best: 0, bestFace: null };
      if (d.reset === 'roll') ex.dice = { mode: ex.dice.mode, c: {}, n: 0, last: [] };
      if (d.reset === 'draw') Object.assign(ex.bag, { d: [0, 0, 0, 0], n: 0, last: null });
      if (d.reset === 'spin') Object.assign(ex.sp, { res: [0, 0, 0, 0], n: 0, last: null });
      kit().sfx('click'); show(); return;
    }
    if (d.mode) { ex.dice = { mode: +d.mode, c: {}, n: 0, last: [] }; kit().sfx('click'); show(); return; }
    if (d.sec !== undefined) {
      if (ex.sp.busy) return;
      const i = +d.sec; ex.sp.secs[i] = (ex.sp.secs[i] + 1) % 4; Object.assign(ex.sp, { res: [0, 0, 0, 0], n: 0, last: null });
      kit().sfx('click'); show(); const el = sec.querySelector(`[data-sec="${i}"]`); if (el) el.focus(); return;
    }
    if (d.secs) {
      const s = ex.sp, k = s.secs.length + +d.secs;
      if (k < 2 || k > 8) return;
      if (+d.secs > 0) s.secs.push(s.secs.length % 4); else s.secs.pop();
      Object.assign(s, { res: [0, 0, 0, 0], n: 0, last: null }); kit().sfx('click'); show(); return;
    }
    if (t.id === 's-spin') {
      const s = ex.sp, k = s.secs.length, i = Math.floor(Math.random() * k);
      const target = 360 - (i + .5) * 360 / k;
      s.from = s.rot;
      s.rot = s.rot - ((s.rot % 360) + 360) % 360 + 1440 + target;
      s.busy = true; kit().sfx('click');
      show();
      requestAnimationFrame(() => requestAnimationFrame(() => { const w = $('#wheel', sec); if (w) { w.classList.add('spinning'); w.style.transform = `rotate(${s.rot}deg)`; } }));
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      spinT = setTimeout(() => { s.busy = false; spinRes(i); kit().sfx('pop'); if (ex.tab === 'spin') show(); }, reduce ? 50 : 2300);
      return;
    }
    if (d.spin100 !== undefined) { const s = ex.sp, k = Math.min(100, CAP - s.n); for (let j = 0; j < k; j++) spinRes(Math.floor(Math.random() * s.secs.length)); kit().sfx('step'); show(); return; }
    if (d.g !== undefined) { const b = ex.bag, i = +d.g, v = b.guess[i] + +d.d, sum = b.guess.reduce((x, y) => x + y, 0) + +d.d; if (v >= 0 && sum <= 10) { b.guess[i] = v; kit().sfx('click'); show(); } return; }
    if (d.reveal !== undefined) { ex.bag.shown = true; const r = ex.bag.guess.filter((g, i) => g === ex.bag.mix[i]).length; kit().sfx(r === 4 ? 'win' : 'ok'); show(); return; }
    if (d.newbag !== undefined) { ex.bag = { mix: newMix(), d: [0, 0, 0, 0], n: 0, guess: [0, 0, 0, 0], shown: false, last: null }; show(); return; }
    if (d.test) {
      const f = ex.fair, r = S.rounds[f.r], k = Math.min(+d.test, FCAP - f.n);
      for (let j = 0; j < k; j++) { const o = pick(r.p); f.c[o] = (f.c[o] || 0) + 1; f.n++; }
      kit().sfx('step'); show(); return;
    }
    if (d.pickfair) { const f = ex.fair, ok = (d.pickfair === 'fair') === isFair(S.rounds[f.r]); f.picked = d.pickfair; if (ok) f.score++; kit().sfx(ok ? 'ok' : 'bad'); show(); return; }
    if (d.nextmachine !== undefined) { const f = ex.fair; if (f.r < S.rounds.length - 1) Object.assign(f, { r: f.r + 1, c: [], n: 0, picked: null }); else { f.done = true; kit().sfx('win'); } show(); return; }
    if (d.fairagain !== undefined) { ex.fair = { r: 0, c: [], n: 0, picked: null, score: 0, done: false }; show(); }
  }

  window.EXPLORE = { ids: [], render, stop };

  /* automated test hook */
  window.TESTX = async (d, sleep) => {
    const c = s => d.querySelector(s).dispatchEvent(new MouseEvent('click', { bubbles: true }));
    const out = [];
    c('[data-tab=coin]'); await sleep(20);
    c('[data-flip="1"]'); c('[data-flip="1000"]'); await sleep(10);
    out.push(`coin ${ex.coin.h}+${ex.coin.t}=${ex.coin.h + ex.coin.t}, heads ${pct(ex.coin.h, 1000)}%, buttons off ${d.querySelector('[data-flip="1"]').disabled}, chart ${!!d.querySelector('.chart path')}`);
    c('[data-tab=dice]'); await sleep(20); c('[data-mode="2"]'); c('[data-roll="1000"]'); await sleep(10);
    const dc = ex.dice.c, most = Object.keys(dc).sort((a, b) => dc[b] - dc[a])[0];
    out.push(`two dice n=${ex.dice.n}, most common ${most}, 2s ${dc[2] || 0} 12s ${dc[12] || 0}`);
    c('[data-tab=spin]'); await sleep(20); c('[data-secs="1"]'); c('[data-sec="0"]'); c('[data-spin100]'); await sleep(10);
    out.push(`spinner ${ex.sp.secs.length} sections, ${ex.sp.n} spins`);
    c('#s-spin'); await sleep(2500);
    out.push(`after animated spin ${ex.sp.n}`);
    c('[data-tab=bag]'); await sleep(20); c('[data-draw="100"]'); await sleep(5);
    const est = ex.bag.d.map(x => Math.round(x / ex.bag.n * 10));
    let diff = 10 - est.reduce((a, b) => a + b, 0);
    est[est.indexOf(Math.max(...est))] += diff;
    for (let i = 0; i < 4; i++) for (let k = 0; k < est[i]; k++) { c(`[data-g="${i}"][data-d="1"]`); await sleep(1); }
    c('[data-reveal]'); await sleep(5);
    out.push(`bag ${ex.bag.mix.join('')} guessed ${ex.bag.guess.join('')}: ${d.querySelector('#xp .fb').textContent.match(/got \d of 4/)}`);
    c('[data-tab=fair]'); await sleep(20);
    for (let i = 0; i < S.rounds.length; i++) {
      c('[data-test="50"]'); c('[data-test="50"]'); await sleep(3);
      c(`[data-pickfair="${isFair(S.rounds[i]) ? 'fair' : 'unfair'}"]`); await sleep(3);
      c('[data-nextmachine]'); await sleep(3);
    }
    out.push(`fair game ${d.querySelector('.fairend b').textContent}`);
    return out.join('; ');
  };
})();
