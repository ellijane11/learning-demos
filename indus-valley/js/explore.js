/* Indus Valley Time Travel: city walk, map, timeline, dig, seal maker and Fact, evidence or guess? kit.js calls render() and stop(). */
(() => {
  const S = window.SITE, A = window.ART;
  const $ = (s, r = document) => r.querySelector(s);
  const kit = () => window.KIT || { sfx() {} };
  const tabs = [['walk', 'City walk'], ['map', 'Map'], ['time', 'Timeline'], ['dig', 'Dig'], ['seal', 'Seal maker'], ['sort', 'Fact, evidence or guess?']];
  const COLS = 8, ROWS = 5, KIND = { evidence: 'Evidence', fact: 'Fact', guess: 'Guess' };
  const yearNow = new Date().getFullYear();
  const ago = y => { const a = yearNow - y; return a > 1000 ? `about ${(Math.round(a / 100) * 100).toLocaleString('en-GB')} years ago` : a > 1 ? `${a} years ago` : 'now'; };
  const yr = y => y < 0 ? `${Math.abs(y)} BCE` : `${y} CE`;
  let st, ex, sec;

  function hide() { // eight finds hidden in different squares
    const cells = [...Array(COLS * ROWS).keys()];
    for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
    return S.finds.map((f, i) => [cells[i], f.id]).reduce((m, [c, id]) => (m[c] = id, m), {});
  }
  function render(app, h, state) {
    st = state;
    ex = st.ex = Object.assign({ tab: 'walk', seen: [], wi: 0, wwrong: [], wok: false, wdone: false, city: null, cities: [], ev: 1, evs: [],
      hid: hide(), dug: {}, found: [], fsel: null, animal: 'unicorn', signs: [0, 3], stamped: false, ans: {} }, st.ex || {});
    app.innerHTML = `<section class="band"><div class="wrap">
      <p class="tag">${S.exploreLabel}</p>
      <h2 tabindex="-1">Travel back 4,500 years</h2>
      <p>Explore with Dr Kavya. <span id="x-seen"></span></p>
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
  function stop() {}
  function show() {
    if (!ex.seen.includes(ex.tab)) ex.seen.push(ex.tab);
    sec.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === ex.tab));
    $('#x-seen', sec).textContent = `You have tried ${ex.seen.length} of ${tabs.length}.`;
    ({ walk, map, time, dig, seal, sort })[ex.tab]($('#xp', sec));
  }

  /* ---------- city walk with Dr Kavya ---------- */
  function walk(box) {
    if (ex.wdone) {
      box.innerHTML = `<div class="panel endbox">${A.kavyaSvg(90)}<h3>Walk complete!</h3><p class="lead">You have seen a street, a house, the Great Bath, a workshop and a market.</p>
        <p>Everything Dr Kavya told you comes from evidence. Where she said "perhaps" or "we think", that part is a guess.</p><button data-wrestart>Walk again</button></div>`;
      return;
    }
    const s = S.walk[ex.wi];
    box.innerHTML = `<ol class="stops" aria-label="Stops on the walk">${S.walk.map((x, i) => `<li class="${i < ex.wi ? 'done' : i === ex.wi ? 'now' : ''}"${i === ex.wi ? ' aria-current="step"' : ''}><span>${i + 1}</span>${x.name}</li>`).join('')}</ol>
      <div class="wgrid">
        <figure class="scenefig">${A.walkScene(s.id)}</figure>
        <div class="panel guide">
          <div class="bubble">${A.kavyaSvg(60)}<div><p class="tag">Stop ${ex.wi + 1}: ${s.name}</p><p id="say-walk" class="say">${s.say}</p></div></div>
          <div class="voice" data-t="say-walk"></div>
          <div class="wq"><h3>Quick question</h3><p class="q">${s.q}</p>
            <div class="opts">${s.options.map((o, i) => `<button class="opt${ex.wwrong.includes(i) ? ' wrong' : ''}${ex.wok && i === s.answer ? ' right' : ''}" data-wopt="${i}"${ex.wok || ex.wwrong.includes(i) ? ' disabled' : ''}>${o}</button>`).join('')}</div>
            <p class="fb ${ex.wok ? 'good' : ex.wwrong.length ? 'try' : ''}" aria-live="polite">${ex.wok ? '<b>Correct!</b>' : ex.wwrong.length ? '<b>Not quite.</b> Read or listen to Dr Kavya again.' : ''}</p>
            ${ex.wok ? `<button class="main" id="w-next">${ex.wi < S.walk.length - 1 ? 'Walk on to: ' + S.walk[ex.wi + 1].name : 'Finish the walk'}</button>` : ''}</div>
        </div></div>`;
  }

  /* ---------- map ---------- */
  function map(box) {
    const c = S.cities.find(x => x.id === ex.city);
    box.innerHTML = `<p class="lead">Tap a city to find out what archaeologists found there.</p>
      <div class="wgrid">
        <div class="panel">${A.riverMap({ tap: true, pick: ex.city })}</div>
        <div class="panel citycard" aria-live="polite">${c ? `<p class="tag">${c.now}</p><h3>${c.name}</h3><p>${c.d}</p>` : `${A.kavyaSvg(70)}<h3>Six cities</h3><p>Indus cities grew up beside rivers, which gave water for drinking and farming, and a way to move goods by boat.</p>`}
          <p class="cap">You have visited ${ex.cities.length} of ${S.cities.length} cities.</p></div>
      </div>`;
  }

  /* ---------- timeline ---------- */
  function time(box) {
    // the Indus years get most of the width; the long gap before the rediscovery is squeezed
    const X = y => (y <= -1700 ? (y + 3500) / 1800 * 72 : y <= 1900 ? 72 + (y + 1700) / 3600 * 10 : 82 + (y - 1900) / 200 * 18).toFixed(2);
    const e = S.timeline[ex.ev];
    box.innerHTML = `<p class="lead">Tap an event. The orange band shows when the great Indus cities were at their height.</p>
      <div class="tline panel">
        <div class="track">
          <div class="band26" style="left:${X(-2600)}%;width:${(X(-1900) - X(-2600)).toFixed(2)}%"></div>
          ${[-3500, -3000, -2500, -2000, 1900, 2000].map(y => `<span class="tick" style="left:${X(y)}%">${yr(y)}</span>`).join('')}<span class="gap" style="left:${X(-1700)}%;width:${(X(1900) - X(-1700)).toFixed(2)}%">about 3,600 years</span>
          ${S.timeline.map((t, i) => `<button class="ev${i === ex.ev ? ' on' : ''}${t.other ? ' other' : ''}${t.indus ? ' indus' : ''}" style="left:${X(t.y)}%;--row:${i % 4}" data-ev="${i}" aria-pressed="${i === ex.ev}" aria-label="${yr(t.y)}: ${t.t}"><i></i><span>${t.t}</span></button>`).join('')}
        </div>
      </div>
      <div class="panel evcard" aria-live="polite"><p class="tag">${t2(e)}</p><h3>${e.t}</h3><p>${e.d}</p>${e.other ? '<p class="cap">Not part of the Indus story: shown to compare.</p>' : ''}</div>`;
    function t2(t) { return t.y < 0 ? `About ${yr(t.y)}, ${ago(t.y)}` : t.y === yearNow || t.y === 2026 ? 'Today' : `${yr(t.y)}, ${ago(t.y)}`; }
  }

  /* ---------- dig ---------- */
  function dig(box) {
    const fs = ex.fsel && S.finds.find(f => f.id === ex.fsel);
    const cells = [...Array(COLS * ROWS)].map((_, i) => {
      const d = ex.dug[i] || 0, f = ex.hid[i], x = (i % COLS) * 60, y = Math.floor(i / COLS) * 60;
      const col = ['#c9a274', '#a67a4c', '#7e5732'][d];
      return `<g class="cell" data-cell="${i}" role="button" tabindex="0" aria-label="Square ${i + 1}: ${d === 2 ? (f ? 'found ' + S.finds.find(x => x.id === f).name : 'nothing here') : d === 1 ? 'dug once, dig deeper' : 'not dug yet'}">
        <rect x="${x}" y="${y}" width="60" height="60" fill="${col}" stroke="#f3e6cc" stroke-width="2"/>
        ${d === 0 ? `<circle cx="${x + 18}" cy="${y + 20}" r="3" fill="#b38b5e"/><circle cx="${x + 40}" cy="${y + 38}" r="2.5" fill="#b38b5e"/>` : ''}
        ${d === 2 && f ? `<g transform="translate(${x + 30} ${y + 30}) scale(.5)" class="popin">${A.FIND[f]()}</g>` : ''}</g>`;
    }).join('');
    box.innerHTML = `<p class="lead">Tap a square to dig. Each square has two layers of soil. Find all ${S.finds.length} objects.</p>
      <div class="wgrid">
        <div class="panel"><svg viewBox="0 0 ${COLS * 60} ${ROWS * 60}" class="digsvg" role="group" aria-label="Dig site grid">${cells}</svg>
          <p class="cap">Found ${ex.found.length} of ${S.finds.length}. ${ex.found.length === S.finds.length ? 'Every object found!' : ''}</p><button data-redig>Start a new dig</button></div>
        <div class="panel">
          <h3>Finds tray</h3>
          <div class="tray">${S.finds.map(f => ex.found.includes(f.id) ? `<button data-fsel="${f.id}" aria-pressed="${ex.fsel === f.id}">${A.find(f.id, 56)}<span>${f.name}</span></button>` : '<span class="empty">?</span>').join('')}</div>
          <div class="findcard" aria-live="polite">${fs ? `<div class="row">${A.find(fs.id, 90)}<div><h3>${fs.name}</h3><p>${fs.d}</p></div></div><p class="tells"><b>What it tells us:</b> ${fs.tells}</p>` : '<p class="cap">Tap a find in the tray to study it.</p>'}</div>
        </div></div>`;
  }

  /* ---------- seal maker ---------- */
  function seal(box) {
    box.innerHTML = `<p class="lead">Design your own seal, then press it into clay.</p>
      <div class="wgrid">
        <div class="panel">
          <h3>1. Choose an animal</h3>
          <div class="chips">${S.animals.map(a => `<button data-animal="${a.id}" aria-pressed="${ex.animal === a.id}">${a.name}</button>`).join('')}</div>
          <h3>2. Add up to 5 signs</h3>
          <div class="signs">${A.SIGN.map((_, i) => `<button data-sign="${i}" aria-label="Sign ${i + 1}"${ex.signs.length >= 5 ? ' disabled' : ''}>${A.sign(i, 30)}</button>`).join('')}</div>
          <div class="row"><button data-sundo${ex.signs.length ? '' : ' disabled'}>Undo</button><button data-sclear${ex.signs.length ? '' : ' disabled'}>Clear</button><button class="main" data-stamp>Press into clay</button></div>
          <p class="cap">These are simplified shapes based on signs seen on real seals. Nobody knows what Indus signs meant, so your seal does not "say" anything we can read.</p>
        </div>
        <div class="panel">
          <div class="sealpair">${A.seal(ex.animal, ex.signs)}${ex.stamped ? `<div class="stamped">${A.seal(ex.animal, ex.signs, { impression: true })}</div>` : '<div class="claybox">Clay</div>'}</div>
          <div class="cappair"><span>Your seal, carved in stone</span><span>${ex.stamped ? 'The clay print' : 'Press to print'}</span></div>
          ${ex.stamped ? '<p class="fb good">Look: the print is the other way round. Real Indus seals were carved back to front, so their prints faced the right way.</p>' : ''}
        </div></div>`;
  }

  /* ---------- Fact, evidence or guess? ---------- */
  function sort(box) {
    const done = Object.keys(ex.ans).length, right = S.sort.filter((s, i) => ex.ans[i] === s.k).length;
    box.innerHTML = `<div class="defs"><p><b>Evidence:</b> something actually found.</p><p><b>Fact:</b> something we can be sure of because of the evidence.</p><p><b>Guess:</b> an idea that fits the evidence but cannot be proved yet.</p></div>
      <ol class="sortlist">${S.sort.map((s, i) => {
        const a = ex.ans[i];
        return `<li class="panel${a ? (a === s.k ? ' ok' : ' no') : ''}"><p>${s.s}</p>
          <div class="row" role="group" aria-label="Sort this statement">${Object.keys(KIND).map(k => `<button data-sort="${i}" data-k="${k}" aria-pressed="${a === k}"${a ? ' disabled' : ''} class="${a && k === s.k ? 'right' : a === k ? 'wrong' : ''}">${KIND[k]}</button>`).join('')}</div>
          ${a ? `<p class="fbline">${a === s.k ? 'Correct' : `It's ${s.k === 'evidence' ? 'evidence' : 'a ' + s.k}`}${s.k === 'guess' ? ': nobody can prove this.' : s.k === 'evidence' ? ': this was actually found.' : ': we can be sure of this from what was found.'}</p>` : ''}</li>`;
      }).join('')}</ol>
      <p class="lead" aria-live="polite">${done === S.sort.length ? `<b>${right} of ${S.sort.length} correct.</b> ${right >= 7 ? 'You weigh evidence like a real historian.' : 'Have another go: press Start again.'}` : `Sorted ${done} of ${S.sort.length}.`}</p>
      ${done ? '<button data-sortreset>Start again</button>' : ''}`;
  }

  /* ---------- clicks ---------- */
  function click(e) {
    const t = e.target.closest('button, [data-city], [data-cell]');
    if (!t) return;
    const d = t.dataset;
    if (d.tab) { ex.tab = d.tab; kit().sfx('click'); show(); return; }
    if (d.wopt !== undefined) { const i = +d.wopt, s = S.walk[ex.wi]; if (i === s.answer) { ex.wok = true; kit().sfx('ok'); } else { ex.wwrong.push(i); kit().sfx('bad'); } show(); return; }
    if (t.id === 'w-next') { if (ex.wi < S.walk.length - 1) ex.wi++; else { ex.wdone = true; kit().sfx('win'); } ex.wwrong = []; ex.wok = false; show(); return; }
    if (d.wrestart !== undefined) { ex.wi = 0; ex.wdone = false; ex.wwrong = []; ex.wok = false; show(); return; }
    if (d.city) { ex.city = d.city; if (!ex.cities.includes(d.city)) ex.cities.push(d.city); kit().sfx('pop'); show(); return; }
    if (d.ev !== undefined) { ex.ev = +d.ev; if (!ex.evs.includes(ex.ev)) ex.evs.push(ex.ev); kit().sfx('click'); show(); return; }
    if (d.cell !== undefined) {
      const i = +d.cell, dd = ex.dug[i] || 0;
      if (dd >= 2) { if (ex.hid[i]) { ex.fsel = ex.hid[i]; show(); } return; }
      ex.dug[i] = dd + 1;
      if (ex.dug[i] === 2 && ex.hid[i]) { ex.found.push(ex.hid[i]); ex.fsel = ex.hid[i]; kit().sfx(ex.found.length === S.finds.length ? 'win' : 'ok'); } else kit().sfx('step');
      show(); const c = sec.querySelector(`[data-cell="${i}"]`); if (c) c.focus({ preventScroll: true }); return;
    }
    if (d.redig !== undefined) { ex.hid = hide(); ex.dug = {}; ex.found = []; ex.fsel = null; show(); return; }
    if (d.fsel) { ex.fsel = d.fsel; show(); return; }
    if (d.animal) { ex.animal = d.animal; ex.stamped = false; kit().sfx('click'); show(); return; }
    if (d.sign !== undefined) { if (ex.signs.length < 5) { ex.signs.push(+d.sign); ex.stamped = false; kit().sfx('click'); show(); } return; }
    if (d.sundo !== undefined) { ex.signs.pop(); ex.stamped = false; show(); return; }
    if (d.sclear !== undefined) { ex.signs = []; ex.stamped = false; show(); return; }
    if (d.stamp !== undefined) { ex.stamped = true; kit().sfx('bump'); show(); return; }
    if (d.sort !== undefined) { const i = +d.sort; ex.ans[i] = d.k; kit().sfx(d.k === S.sort[i].k ? 'ok' : 'bad'); show(); return; }
    if (d.sortreset !== undefined) { ex.ans = {}; show(); }
  }

  window.EXPLORE = { ids: [], render, stop };

  /* automated test hook */
  window.TESTX = async (d, sleep) => {
    const c = s => d.querySelector(s).dispatchEvent(new MouseEvent('click', { bubbles: true }));
    const out = [];
    c('[data-tab=walk]'); await sleep(20);
    let stops = 0;
    for (const s of S.walk) {
      const lab = /Artist/.test(d.querySelector('.scenefig').textContent), voice = !!d.querySelector('.guide .voice button');
      c(`[data-wopt="${(s.answer + 1) % 3}"]`); c(`[data-wopt="${s.answer}"]`); await sleep(3);
      if (lab && voice && /Correct/.test(d.querySelector('.wq .fb').textContent)) stops++;
      c('#w-next'); await sleep(3);
    }
    out.push(`walk ${stops}/${S.walk.length} (labelled, voiced, answered); end ${!!d.querySelector('.endbox')}`);
    c('[data-tab=map]'); await sleep(20);
    for (const ci of S.cities) { c(`[data-city="${ci.id}"]`); await sleep(2); }
    out.push(`map cities ${ex.cities.length}, last card ${d.querySelector('.citycard h3').textContent}`);
    c('[data-tab=time]'); await sleep(20);
    for (let i = 0; i < S.timeline.length; i++) { c(`[data-ev="${i}"]`); await sleep(2); }
    c('[data-ev="1"]'); await sleep(2);
    out.push(`timeline: ${d.querySelector('.evcard .tag').textContent}`);
    c('[data-tab=dig]'); await sleep(20);
    for (let i = 0; i < COLS * ROWS; i++) { c(`[data-cell="${i}"]`); c(`[data-cell="${i}"]`); }
    await sleep(5);
    out.push(`dig found ${ex.found.length}/${S.finds.length}`);
    c('[data-tab=seal]'); await sleep(20);
    c('[data-animal="elephant"]'); c('[data-sclear]'); for (const k of [1, 5, 9, 2, 7, 4]) c(`[data-sign="${k}"]`); c('[data-stamp]'); await sleep(5);
    out.push(`seal signs ${ex.signs.length}, impression mirrored ${/scale\(-1 1\)/.test(d.querySelector('.seal.imp').innerHTML)}`);
    c('[data-tab=sort]'); await sleep(20);
    c(`[data-sort="0"][data-k="guess"]`); await sleep(2);
    for (let i = 1; i < S.sort.length; i++) c(`[data-sort="${i}"][data-k="${S.sort[i].k}"]`);
    await sleep(5);
    out.push(`sort: ${d.querySelector('#xp > .lead b').textContent}`);
    return out.join('; ');
  };
})();
