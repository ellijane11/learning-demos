/* Fraction Kitchen: the main interactive. kit.js calls render() and stop(). */
(() => {
  const S = window.SITE, A = window.ART;
  const $ = (s, r = document) => r.querySelector(s);
  const kit = () => window.KIT || { sfx() {} };
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const lcm = (a, b) => a / gcd(a, b) * b;
  const simp = (n, d) => { const g = gcd(n, d) || 1; return [n / g, d / g]; };
  // stacked fraction for the screen; t() gives plain text for reading aloud and labels
  const fr = (n, d) => d === 1 ? `<span class="whole">${n}</span>` : `<span class="fr" aria-label="${n} over ${d}"><b>${n}</b><b>${d}</b></span>`;
  const mixed = (n, d) => {
    [n, d] = simp(n, d);
    if (!n) return '<span class="whole">0</span>';
    const w = Math.floor(n / d), r = n % d;
    return w ? (r ? `<span class="whole">${w}</span>${fr(r, d)}` : `<span class="whole">${w}</span>`) : fr(r, d);
  };
  const DS = [2, 3, 4, 5, 6, 8, 10, 12];
  const tabs = [['pizza', 'Pizza cutter'], ['wall', 'Fraction wall'], ['juice', 'Juice bar'], ['recipe', 'Recipe scaler'], ['shift', 'Restaurant shift']];
  let st, ex, sec;

  function render(app, h, state) {
    st = state;
    ex = st.ex = Object.assign({ tab: 'pizza', seen: [], pa: { d: 3, s: [0] }, pb: { d: 4, s: [0] }, wall: { n: 1, d: 2 },
      ja: [1, 2], jb: [1, 4], poured: false, people: 6, oi: 0, first: [], tries: 0, sel: [], fill: 0, served: false, over: false }, st.ex || {});
    app.innerHTML = `<section class="band"><div class="wrap">
      <p class="tag">${S.exploreLabel}</p>
      <h2 tabindex="-1">Welcome to the fraction kitchen</h2>
      <p>Try every station, then run a restaurant shift. <span id="x-seen"></span></p>
      <div class="tabs scroll" role="tablist" aria-label="Kitchen stations">${tabs.map(([k, l]) => `<button role="tab" data-tab="${k}" aria-selected="${ex.tab === k}">${l}</button>`).join('')}</div>
      <div id="xp" role="tabpanel"></div>
      <div class="navrow"><button data-go="lesson-${S.lessons.length}" id="back">Back</button><button class="main" data-act="toquiz" id="next">I'm ready for the quiz</button></div>
    </div></section>`;
    sec = app.firstElementChild;
    sec.addEventListener('click', click);
    sec.addEventListener('change', change);
    sec.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button]')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
    show();
  }
  function stop() {}
  function show() {
    if (!ex.seen.includes(ex.tab)) ex.seen.push(ex.tab);
    sec.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === ex.tab));
    $('#x-seen', sec).textContent = `You have tried ${ex.seen.length} of 5.`;
    ({ pizza, wall, juice, recipe, shift })[ex.tab]($('#xp', sec));
  }

  /* ---------- pizza cutter: compare two pizzas ---------- */
  function pizza(box) {
    const side = k => {
      const p = ex['p' + k];
      return `<div class="pz panel"><h3>Pizza ${k.toUpperCase()}</h3>
        <div class="dpick" role="group" aria-label="Cut pizza ${k.toUpperCase()} into">${DS.map(d => `<button data-cut="${k}${d}" aria-pressed="${p.d === d}">${d}</button>`).join('')}</div>
        ${A.pizza(p.d, p.s, { click: 'pz-' + k, lift: 1 })}
        <p class="frout">${fr(p.s.length, p.d)} <span>${p.s.length} of ${p.d} slices</span></p></div>`;
    };
    const a = ex.pa, b = ex.pb, an = a.s.length, bn = b.s.length, m = lcm(a.d, b.d);
    const ca = an * m / a.d, cb = bn * m / b.d, sign = ca > cb ? '&gt;' : ca < cb ? '&lt;' : '=';
    box.innerHTML = `<p class="lead">Cut each pizza, then tap slices to take them. Which pile is bigger?</p>
      <div class="pzs">${side('a')}<div class="vs-sign" aria-live="polite">${sign}</div>${side('b')}</div>
      <p class="working">${fr(an, a.d)} <b>${sign}</b> ${fr(bn, b.d)}
        <span class="cap">Make the bottoms match: ${fr(ca, m)} and ${fr(cb, m)}. ${ca === cb ? 'Same amount!' : (ca > cb ? 'Pizza A' : 'Pizza B') + ' has more.'}</span></p>`;
  }

  /* ---------- fraction wall ---------- */
  const ROWS = [1, 2, 3, 4, 5, 6, 8, 10, 12];
  function wall(box) {
    const v = ex.wall.n / ex.wall.d;
    const eq = ROWS.filter(d => Number.isInteger(+(v * d).toFixed(6)));
    box.innerHTML = `<p class="lead">Tap any piece. Every row that can make exactly the same amount lights up.</p>
      <div class="wall" style="--v:${(v * 100).toFixed(3)}%">${ROWS.map(d => {
        const k = Math.round(v * d), hit = eq.includes(d);
        return `<div class="wrow${hit ? ' eq' : ''}">${Array.from({ length: d }, (_, i) => `<button class="wcell${hit && i < k ? ' on' : ''}" data-wall="${i + 1}/${d}" aria-label="${i + 1} of ${d}">${d === 1 ? '1' : d <= 8 ? '1/' + d : ''}</button>`).join('')}</div>`;
      }).join('')}<span class="wline" aria-hidden="true"></span></div>
      <p class="working">${fr(ex.wall.n, ex.wall.d)} is the same as ${eq.filter(d => d !== ex.wall.d).map(d => fr(Math.round(v * d), d)).join(' ') || 'no other row here'}</p>`;
  }

  /* ---------- juice bar ---------- */
  const JD = [2, 3, 4, 6, 8];
  function juice(box) {
    const [an, ad] = ex.ja, [bn, bd] = ex.jb, m = lcm(ad, bd), sum = an * m / ad + bn * m / bd;
    const pick = (k, [nn, dd]) => `<div class="jpick"><label for="j-${k}n">Top<select id="j-${k}n">${Array.from({ length: dd }, (_, i) => `<option${i + 1 === nn ? ' selected' : ''}>${i + 1}</option>`).join('')}</select></label>
      <label for="j-${k}d">Bottom<select id="j-${k}d">${JD.map(x => `<option${x === dd ? ' selected' : ''}>${x}</option>`).join('')}</select></label></div>`;
    const glasses = Math.max(1, Math.ceil(sum / m));
    const cols = Array.from({ length: m }, (_, k) => k < an * m / ad ? '#f2a33a' : '#7fc8a9');
    box.innerHTML = `<p class="lead">Choose how much mango juice and how much lime juice to pour. Then pour them into the glass.</p>
      <div class="juice">
        <div class="panel jbox"><h3>Mango juice</h3>${A.jug(an / ad, '#f2a33a', ad)}<p class="frout">${fr(an, ad)}</p>${pick('a', ex.ja)}</div>
        <div class="plus" aria-hidden="true">+</div>
        <div class="panel jbox"><h3>Lime juice</h3>${A.jug(bn / bd, '#7fc8a9', bd)}<p class="frout">${fr(bn, bd)}</p>${pick('b', ex.jb)}</div>
        <div class="plus" aria-hidden="true">=</div>
        <div class="panel jbox"><h3>Your glass</h3><div class="glasses">${ex.poured
          ? Array.from({ length: glasses }, (_, g) => A.glass(Math.max(0, Math.min(m, sum - g * m)), m, { cols: cols.map((c, k) => (g * m + k) < an * m / ad ? '#f2a33a' : '#7fc8a9') })).join('')
          : A.glass(0, m)}</div>
          <button class="main" id="j-pour">${ex.poured ? 'Pour again' : 'Pour'}</button></div>
      </div>
      <p class="working" aria-live="polite">${ex.poured ? `${fr(an, ad)} + ${fr(bn, bd)} = ${ad !== bd ? `${fr(an * m / ad, m)} + ${fr(bn * m / bd, m)} = ` : ''}${fr(sum, m)}${simp(sum, m)[1] !== m || sum >= m ? ` = ${mixed(sum, m)}` : ''}
        <span class="cap">${sum > m ? 'That is more than one whole glass, so it needs a second glass.' : sum === m ? 'Exactly one full glass!' : `The glass is marked in ${m}ths so both juices fit the same marks.`}</span>` : 'Press Pour to add them up.'}</p>`;
  }

  /* ---------- recipe scaler ---------- */
  function recipe(box) {
    const R = S.recipe, p = ex.people, [fn, fd] = simp(p, R.serves);
    box.innerHTML = `<div class="split">
      <div class="panel recipe"><h3>${R.name}</h3>
        <div class="stepper"><button id="r-minus" aria-label="Fewer people"${p <= 1 ? ' disabled' : ''}>−</button><span><b id="r-n">${p}</b> ${p === 1 ? 'person' : 'people'}</span><button id="r-plus" aria-label="More people"${p >= 12 ? ' disabled' : ''}>+</button></div>
        <ul class="ing">${R.items.map(([n, d, unit, name]) => {
          const [sn, sd] = simp(n * p, d * R.serves);
          const plural = sn / sd > 1 && unit ? unit.replace(/^cup$/, 'cups').replace(/^teaspoon$/, 'teaspoons') : unit;
          return `<li><span class="amt">${mixed(sn, sd)}</span> <span>${plural} ${name}${!unit && sn / sd > 1 ? 's' : ''}</span><small>was ${mixed(n, d)}</small></li>`;
        }).join('')}</ul>
        <p class="cap">${R.items.some(([n, d, u]) => !u && (n * p / d / R.serves) % 1) ? 'Half an egg? Beat one egg and use half of it.' : 'The recipe started out for 4 people.'}</p></div>
      <div class="panel"><h3>The trick</h3>
        <p class="lead">The recipe is for ${R.serves}. You want ${p}. Multiply every amount by</p>
        <p class="bigfr">${fr(p, R.serves)}${fd !== R.serves ? ` = ${fr(fn, fd)}` : ''}${fn % fd && fn > fd ? ` = ${mixed(fn, fd)}` : ''}</p>
        <p>${p > R.serves ? 'More people, so every amount gets bigger.' : p < R.serves ? 'Fewer people, so every amount gets smaller.' : 'Same number of people, so nothing changes.'}</p>
        <p class="cap">Try 6 people: the 2/3 cup of milk becomes exactly 1 cup.</p></div></div>`;
  }

  /* ---------- restaurant shift ---------- */
  const tx = s => s; // text already plain
  function shift(box) {
    const O = S.orders;
    if (ex.over) {
      const got = ex.first.filter(Boolean).length, stars = got >= 9 ? 3 : got >= 6 ? 2 : 1;
      box.innerHTML = `<div class="panel shiftdone"><h3>Shift over!</h3>
        <p class="stars" aria-label="${stars} of 3 stars">${'★'.repeat(stars)}<span>${'★'.repeat(3 - stars)}</span></p>
        <p class="lead">${got} of ${O.length} customers got the right order first time.</p>
        <div class="faces">${S.customers.map(c => A.face(c, true)).join('')}</div>
        <button class="main" id="s-again">Start a new shift</button></div>`;
      return;
    }
    const o = O[ex.oi], c = S.customers[o.who];
    let work = '';
    if (o.type === 'pizza') work = `<p>Tap slices to serve them. The pizza is cut into ${o.d}.</p>${A.pizza(o.d, ex.sel, { click: 's-sl', lift: 1 })}<p class="frout">${fr(ex.sel.length, o.d)} <span>selected</span></p>`;
    else if (o.type === 'juice') work = `<p>Tap the glass to fill it. It is marked in ${o.d} equal parts.</p><div class="glasses">${A.glass(ex.fill, o.d, { click: 's-fill' })}</div><p class="frout">${fr(ex.fill, o.d)} <span>full</span></p>`;
    else work = `<div class="opts">${o.options.map((t, i) => `<button class="opt${ex.pick === i ? ' picked' : ''}" data-s-pick="${i}">${t}</button>`).join('')}</div>`;
    box.innerHTML = `<div class="shift">
      <div class="panel cust"><p class="tag">Order ${ex.oi + 1} of ${O.length}</p>${A.face(c, ex.served && ex.ok)}<h3>${c.name}</h3>
        <p class="say order" id="say-order">“${tx(o.say)}”</p><div class="voice" data-t="say-order"></div>
        <div class="tally">${O.map((_, i) => `<i class="${i < ex.oi ? (ex.first[i] ? 'ok' : 'no') : i === ex.oi ? 'now' : ''}"></i>`).join('')}</div></div>
      <div class="panel work">${work}
        <p class="fb" id="s-fb" aria-live="polite"></p>
        <div class="row">${ex.served && ex.ok ? `<button class="main" id="s-next">${ex.oi === O.length - 1 ? 'Finish the shift' : 'Next customer'}</button>` : `<button class="main" id="s-serve">Serve</button>`}</div></div></div>`;
    if (ex.served) feedback(o);
  }
  function feedback(o) {
    const fb = $('#s-fb');
    if (!fb) return;
    if (ex.ok) { fb.className = 'fb good'; fb.innerHTML = `<b>Thank you, chef!</b> ${o.why || 'That is exactly what I ordered.'}`; }
    else {
      fb.className = 'fb try';
      fb.innerHTML = o.type === 'pizza' ? `<b>Not quite.</b> I asked for ${o.n} out of ${o.d} slices.` :
        o.type === 'juice' ? `<b>Not quite.</b> Change both parts into ${o.d}ths first, then add the tops.` : '<b>Not quite.</b> Make the bottom numbers match, then compare the tops.';
    }
  }
  function serve() {
    const o = S.orders[ex.oi];
    const want = o.type === 'juice' ? o.parts.reduce((s, [n, d]) => s + n * o.d / d, 0) : 0;
    const ok = o.type === 'pizza' ? ex.sel.length === o.n : o.type === 'juice' ? ex.fill === want : ex.pick === o.answer;
    ex.tries++;
    if (ex.tries === 1) ex.first[ex.oi] = ok;
    ex.served = true; ex.ok = ok;
    kit().sfx(ok ? 'ok' : 'bad');
    shift($('#xp'));
  }

  /* ---------- events ---------- */
  function click(e) {
    const t = e.target.closest('button, [role=button]');
    if (!t) return;
    const ds = t.dataset;
    if (ds.tab) { ex.tab = ds.tab; show(); return; }
    if (ds.cut) { const p = ex['p' + ds.cut[0]]; p.d = +ds.cut.slice(1); p.s = p.s.filter(i => i < p.d); kit().sfx('click'); pizza($('#xp')); return; }
    for (const k of ['a', 'b']) if (ds['pz' + k.toUpperCase()] !== undefined) { const p = ex['p' + k], i = +ds['pz' + k.toUpperCase()]; p.s = p.s.includes(i) ? p.s.filter(x => x !== i) : [...p.s, i]; kit().sfx('pop'); pizza($('#xp')); return; }
    if (ds.wall) { const [nn, dd] = ds.wall.split('/').map(Number); ex.wall = { n: nn, d: dd }; kit().sfx('click'); wall($('#xp')); return; }
    if (t.id === 'j-pour') { ex.poured = true; kit().sfx('pop'); juice($('#xp')); return; }
    if (t.id === 'r-minus' || t.id === 'r-plus') { ex.people = Math.max(1, Math.min(12, ex.people + (t.id === 'r-plus' ? 1 : -1))); recipe($('#xp')); return; }
    if (ds['sSl'] !== undefined) { if (ex.served && ex.ok) return; const i = +ds.sSl; ex.sel = ex.sel.includes(i) ? ex.sel.filter(x => x !== i) : [...ex.sel, i]; ex.served = false; kit().sfx('pop'); shift($('#xp')); return; }
    if (ds['sFill'] !== undefined) { if (ex.served && ex.ok) return; const k = +ds.sFill; ex.fill = ex.fill === k ? k - 1 : k; ex.served = false; kit().sfx('pop'); shift($('#xp')); return; }
    if (ds['sPick'] !== undefined) { if (ex.served && ex.ok) return; ex.pick = +ds.sPick; serve(); return; }
    if (t.id === 's-serve') { serve(); return; }
    if (t.id === 's-next') {
      if (ex.oi === S.orders.length - 1) { ex.over = true; kit().sfx('win'); }
      else { ex.oi++; }
      ex.sel = []; ex.fill = 0; ex.pick = null; ex.served = false; ex.ok = false; ex.tries = 0;
      shift($('#xp')); return;
    }
    if (t.id === 's-again') { Object.assign(ex, { oi: 0, first: [], sel: [], fill: 0, pick: null, served: false, ok: false, tries: 0, over: false }); shift($('#xp')); }
  }
  function change(e) {
    const t = e.target;
    if (/^j-[ab][nd]$/.test(t.id)) {
      const k = 'j' + t.id[2], arr = ex[k];
      if (t.id[3] === 'n') arr[0] = +t.value; else { arr[1] = +t.value; arr[0] = Math.min(arr[0], arr[1]); }
      ex.poured = false; juice($('#xp'));
    }
  }

  window.EXPLORE = { ids: [], render, stop };
  // used by the automated click-through test only
  window.TESTX = async (d, sleep) => {
    const c = s => d.querySelector(s).click();
    c('[data-tab=shift]'); await sleep(80);
    let right = 0;
    for (let i = 0; i < S.orders.length; i++) {
      const o = S.orders[i];
      if (o.type === 'pizza') { for (let k = 0; k < o.n; k++) { d.querySelector(`[data-s-sl="${k}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true })); await sleep(5); } c('#s-serve'); }
      else if (o.type === 'juice') { const want = o.parts.reduce((s, [n, dd]) => s + n * o.d / dd, 0); d.querySelector(`[data-s-fill="${want}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true })); await sleep(5); c('#s-serve'); }
      else c(`[data-s-pick="${o.answer}"]`);
      await sleep(20);
      if (/Thank you/.test(d.querySelector('#s-fb').textContent)) right++;
      c('#s-next'); await sleep(20);
    }
    return `${right}/10 orders right; end screen: ${d.querySelector('.shiftdone') ? d.querySelector('.shiftdone .lead').textContent : 'missing'}`;
  };
})();
