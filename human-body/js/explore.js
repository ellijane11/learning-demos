/* Inside the Human Body: body map, food journey, heart rate and organ puzzle. kit.js calls render() and stop(). */
(() => {
  const S = window.SITE, A = window.ART;
  const $ = (s, r = document) => r.querySelector(s);
  const kit = () => window.KIT || { sfx() {} };
  const tabs = [['map', 'Body map'], ['journey', 'Food journey'], ['heart', 'Heart rate'], ['puzzle', 'Organ puzzle']];
  const org = id => S.organs.find(o => o.id === id);
  const sys = id => S.systems.find(s => s.id === id);
  const PUZ = ['lungs', 'heart', 'liver', 'stomach', 'large', 'small', 'brain'];
  const WHERE = { brain: 'inside the head', lungs: 'in the chest, on both sides', heart: 'in the middle of the chest, a little to the body\'s left', liver: 'at the top of the belly, on the body\'s right',
    stomach: 'at the top of the belly, on the body\'s left', small: 'in the middle of the belly, all coiled up', large: 'around the edge of the small intestine' };
  let st, ex, sec, timer = null, pulse = { left: 0, bpm: null };

  function render(app, h, state) {
    st = state;
    ex = st.ex = Object.assign({ tab: 'map', seen: [], layers: ['dig', 'circ'], pick: null, looked: [],
      ji: 0, jp: 0, jwrong: [], jok: false, jdone: false, act: 'sit', acts: [], placed: [], sel: null, pmsg: '' }, st.ex || {});
    app.innerHTML = `<section class="band"><div class="wrap">
      <p class="tag">${S.exploreLabel}</p>
      <h2 tabindex="-1">Explore inside the body</h2>
      <p>Try all four activities. <span id="x-seen"></span></p>
      <div class="tabs scroll" role="tablist" aria-label="Body lab activities">${tabs.map(([k, l]) => `<button role="tab" data-tab="${k}" aria-selected="${ex.tab === k}">${l}</button>`).join('')}</div>
      <div id="xp" role="tabpanel"></div>
      <div class="navrow"><button data-go="lesson-${S.lessons.length}" id="back">Back</button><button class="main" data-act="toquiz" id="next">I'm ready for the quiz</button></div>
    </div></section>`;
    sec = app.firstElementChild;
    sec.addEventListener('click', click);
    sec.addEventListener('submit', e => { e.preventDefault(); const v = +$('#p-n', sec).value; if (v > 0 && v < 100) { pulse.bpm = v * 4; show(); } });
    sec.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button]')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
    });
    show();
  }
  function stop() { clearInterval(timer); timer = null; pulse = { left: 0, bpm: null }; }
  function show() {
    if (!ex.seen.includes(ex.tab)) ex.seen.push(ex.tab);
    sec.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === ex.tab));
    $('#x-seen', sec).textContent = `You have tried ${ex.seen.length} of 4.`;
    ({ map, journey, heart, puzzle })[ex.tab]($('#xp', sec));
  }

  /* ---------- body map with organ cards ---------- */
  function map(box) {
    const o = ex.pick && org(ex.pick), s = o && sys(o.sys);
    box.innerHTML = `<p class="lead">Switch body systems on and off, then tap an organ to find out about it.</p>
      <div class="chips sysbtns" role="group" aria-label="Body systems">${S.systems.map(x => `<button data-sys="${x.id}" aria-pressed="${ex.layers.includes(x.id)}" style="--c:${x.col}"><i></i>${x.name}</button>`).join('')}
        <button data-sys="all">${ex.layers.length === 5 ? 'Hide all' : 'Show all'}</button></div>
      <div class="mapgrid">
        <div class="mapbody">${A.body({ layers: ex.layers, tap: true, pick: ex.pick, label: 'Body map. Tap an organ.' })}</div>
        <div class="orgcard panel" aria-live="polite">${o ? `
          <div class="orghead">${A.organCard(o.id)}<div><p class="tag" style="color:${s.col}">${s.name} system</p><h3>${o.name}</h3>
            <p class="sayit">Say it: <b>${o.say}</b></p></div></div>
          <div id="say-org" class="say"><p><b>${o.name}.</b> ${o.job}</p><p class="fact"><b>Amazing fact:</b> ${o.fact}</p></div>
          <div class="voice" data-t="say-org"></div>`
        : `${A.niaSvg(110)}<h3>Tap an organ</h3><p>Every organ belongs to a system. Turn systems on with the buttons, then tap an organ to open its card.</p>`}
          <p class="cap">You have looked at ${ex.looked.length} of ${S.organs.length} organs.</p>
          ${ex.layers.length ? `<ul class="syslist">${ex.layers.map(id => `<li><b style="color:${sys(id).col}">${sys(id).name}:</b> ${sys(id).job}</li>`).join('')}</ul>` : ''}
        </div>
      </div>`;
  }

  /* ---------- the food journey ---------- */
  function journey(box) {
    if (ex.jdone) {
      box.innerHTML = `<div class="panel jend">${A.niaSvg(120)}<h3>Journey complete!</h3>
        <p class="lead">Your lunch travelled about 9 metres through your body.</p>
        <ol class="jsum">${S.stops.map(s => `<li><b>${s.name}:</b> ${s.done}</li>`).join('')}</ol>
        <button data-jrestart>Take the journey again</button></div>`;
      return;
    }
    const s = S.stops[ex.ji], p = Math.min(1, ex.jp / s.n), ready = ex.jp >= s.n;
    box.innerHTML = `<ol class="stops" aria-label="Stops on the journey">${S.stops.map((x, i) => `<li class="${i < ex.ji ? 'done' : i === ex.ji ? 'now' : ''}"${i === ex.ji ? ' aria-current="step"' : ''}><span>${i + 1}</span>${x.name}</li>`).join('')}</ol>
      <div class="jgrid">
        <div>${A.scene(s.id, p)}
          <div class="row"><button class="main big" id="j-act"${ready ? ' disabled' : ''}>${s.act}${ready ? '' : ` (${ex.jp} of ${s.n})`}</button>${ready ? `<span class="okline">${s.done}</span>` : ''}</div></div>
        <div class="guide panel">
          <div class="bubble">${A.niaSvg(70)}<div><p class="tag">Stop ${ex.ji + 1}: ${s.name}</p><p id="say-stop" class="say">${s.say}</p></div></div>
          <div class="voice" data-t="say-stop"></div>
          ${ready ? `<div class="jq"><h3>Quick task</h3><p class="q">${s.q}</p>
            <div class="opts">${s.options.map((o, i) => `<button class="opt${ex.jwrong.includes(i) ? ' wrong' : ''}${ex.jok && i === s.answer ? ' right' : ''}" data-jopt="${i}"${ex.jok || ex.jwrong.includes(i) ? ' disabled' : ''}>${o}</button>`).join('')}</div>
            <p class="fb ${ex.jok ? 'good' : ex.jwrong.length ? 'try' : ''}" aria-live="polite">${ex.jok ? '<b>Correct!</b>' : ex.jwrong.length ? '<b>Not quite.</b> Listen to Nia again and have another go.' : ''}</p>
            ${ex.jok ? `<button class="main" id="j-next">${ex.ji < S.stops.length - 1 ? 'Next stop: ' + S.stops[ex.ji + 1].name : 'Finish the journey'}</button>` : ''}</div>` : ''}
        </div>
      </div>`;
  }

  /* ---------- heart rate ---------- */
  function heart(box) {
    const a = S.activities.find(x => x.id === ex.act), max = 180;
    const why = { sleep: 'Asleep, your muscles need very little oxygen, so your heart slows right down.', sit: 'Sitting still, your heart beats at its normal resting rate.',
      walk: 'Walking makes your leg muscles work, so they need more oxygen and your heart speeds up.', run: 'Running, your muscles need lots more oxygen. Your heart pumps much faster and you breathe faster and deeper.',
      rest: 'After you stop, your heart rate comes back down slowly as your muscles recover.' }[a.id];
    box.innerHTML = `<p class="lead">Choose an activity and watch what happens to the heart and lungs.</p>
      <div class="chips" role="group" aria-label="Activity">${S.activities.map(x => `<button data-actv="${x.id}" aria-pressed="${ex.act === x.id}">${x.name}</button>`).join('')}</div>
      <div class="heartgrid">
        <div class="panel hbox" style="--dur:${(60 / a.bpm).toFixed(3)}s;--bdur:${(60 / a.br).toFixed(2)}s">
          <svg viewBox="130 190 62 62" class="bigheart" role="img" aria-label="A heart beating ${a.bpm} times a minute"><g class="beat">${A.ORG.heart()}</g></svg>
          <svg viewBox="88 164 124 108" class="biglungs" role="img" aria-label="Lungs breathing ${a.br} times a minute"><g class="breathe">${A.ORG.lungs()}</g></svg>
          <div class="nums"><p><b class="big-num">${a.bpm}</b> heartbeats a minute</p><p><b class="big-num">${a.br}</b> breaths a minute</p></div>
          <p>${why}</p>
        </div>
        <div class="panel">
          <h3>Heartbeats a minute</h3>
          <div class="bars">${S.activities.map(x => `<div class="brow${x.id === ex.act ? ' on' : ''}"><span class="nm">${x.name}</span><span class="bar"><i style="width:${x.bpm / max * 100}%"></i></span><b>${x.bpm}</b></div>`).join('')}</div>
          <p class="cap">Rough values for children aged 9 to 12. Everyone is a little different.</p>
          <h3>Measure your own pulse</h3>
          <p>Press two fingers gently on the inside of your wrist, below your thumb, or on the side of your neck. Start the timer and count the beats until it stops.</p>
          <div class="row"><button id="p-go"${timer ? ' disabled' : ''}>${timer ? `Counting… ${pulse.left} s` : 'Start a 15-second timer'}</button></div>
          <form class="row pform"><label for="p-n">Beats I counted</label><input id="p-n" type="number" min="1" max="99" inputmode="numeric"><button type="submit">Work it out</button></form>
          <p class="fb${pulse.bpm ? ' good' : ''}" aria-live="polite">${pulse.bpm ? `<b>${pulse.bpm} beats a minute.</b> 15 seconds is a quarter of a minute, so we multiplied by 4. This number stays on your screen only.` : ''}</p>
        </div>
      </div>`;
  }

  /* ---------- organ puzzle ---------- */
  function puzzle(box) {
    const left = PUZ.filter(id => !ex.placed.includes(id)), done = !left.length;
    const slots = PUZ.map(id => ex.placed.includes(id) ? `<g class="placed">${A.ORG[id]()}</g>`
      : `<g class="slot ghostorg" data-slot="${id}" role="button" tabindex="0" aria-label="Empty space ${WHERE[id]}">${A.ORG[id]()}</g>`).join('');
    box.innerHTML = `<p class="lead">Choose an organ, then tap where it belongs in the body.</p>
      <div class="mapgrid">
        <div class="mapbody">${A.body({ layers: [], label: 'Organ puzzle. Tap an empty space.', extra: slots })}</div>
        <div class="panel">
          <h3>${done ? 'All organs in place!' : 'Organs to place'}</h3>
          ${done ? `<p class="lead">Brilliant. You know where everything goes.</p><button data-preset>Play again</button>`
            : `<div class="tray">${left.map(id => `<button data-tray="${id}" aria-pressed="${ex.sel === id}">${A.organCard(id)}<span>${org(id).name}</span></button>`).join('')}</div>`}
          <p class="fb ${/^Yes/.test(ex.pmsg) ? 'good' : ex.pmsg ? 'try' : ''}" aria-live="polite">${ex.pmsg}</p>
          <p class="cap">${ex.placed.length} of ${PUZ.length} placed.</p>
        </div>
      </div>`;
  }

  /* ---------- clicks ---------- */
  function click(e) {
    const t = e.target.closest('button, [data-organ], [data-slot]');
    if (!t) return;
    const d = t.dataset;
    if (d.tab) { ex.tab = d.tab; kit().sfx('click'); show(); return; }
    if (d.sys) {
      if (d.sys === 'all') ex.layers = ex.layers.length === 5 ? [] : S.systems.map(s => s.id);
      else ex.layers = ex.layers.includes(d.sys) ? ex.layers.filter(x => x !== d.sys) : [...ex.layers, d.sys];
      if (ex.pick && !ex.layers.includes(org(ex.pick).sys)) ex.pick = null;
      kit().sfx('click'); show(); return;
    }
    if (d.organ) {
      ex.pick = d.organ;
      if (!ex.looked.includes(d.organ)) ex.looked.push(d.organ);
      kit().sfx('pop'); show();
      const c = sec.querySelector('.orgcard'); if (c && innerWidth < 900) c.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }
    if (t.id === 'j-act') { ex.jp++; kit().sfx(ex.jp >= S.stops[ex.ji].n ? 'ok' : 'step'); show(); if (ex.jp >= S.stops[ex.ji].n) { const q = sec.querySelector('.jq'); if (q) q.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } return; }
    if (d.jopt !== undefined) {
      const i = +d.jopt, s = S.stops[ex.ji];
      if (i === s.answer) { ex.jok = true; kit().sfx('ok'); } else { ex.jwrong.push(i); kit().sfx('bad'); }
      show(); return;
    }
    if (t.id === 'j-next') {
      if (ex.ji < S.stops.length - 1) { ex.ji++; } else { ex.jdone = true; kit().sfx('win'); }
      ex.jp = 0; ex.jwrong = []; ex.jok = false; show(); return;
    }
    if (d.jrestart !== undefined) { ex.ji = 0; ex.jp = 0; ex.jwrong = []; ex.jok = false; ex.jdone = false; show(); return; }
    if (d.actv) { ex.act = d.actv; if (!ex.acts.includes(d.actv)) ex.acts.push(d.actv); kit().sfx('click'); show(); return; }
    if (t.id === 'p-go') {
      pulse.left = 15; pulse.bpm = null; kit().sfx('click');
      timer = setInterval(() => {
        pulse.left--;
        const b = $('#p-go', sec);
        if (pulse.left <= 0) { clearInterval(timer); timer = null; kit().sfx('win'); if (b) { b.disabled = false; b.textContent = 'Start a 15-second timer'; } const n = $('#p-n', sec); if (n) n.focus(); }
        else if (b) b.textContent = `Counting… ${pulse.left} s`;
      }, 1000);
      show(); return;
    }
    if (d.tray) { ex.sel = d.tray; ex.pmsg = `Now tap where the ${org(d.tray).name.toLowerCase()} goes.`; kit().sfx('click'); show(); return; }
    if (d.slot) {
      if (!ex.sel) { ex.pmsg = 'Choose an organ from the list first.'; show(); return; }
      if (d.slot === ex.sel) { ex.placed.push(ex.sel); ex.pmsg = `Yes! The ${org(ex.sel).name.toLowerCase()} goes ${WHERE[ex.sel]}.`; ex.sel = null; kit().sfx(ex.placed.length === PUZ.length ? 'win' : 'ok'); }
      else { ex.pmsg = `Not there. Hint: the ${org(ex.sel).name.toLowerCase()} is ${WHERE[ex.sel]}.`; kit().sfx('bad'); }
      show(); return;
    }
    if (d.preset !== undefined) { ex.placed = []; ex.sel = null; ex.pmsg = ''; show(); }
  }

  window.EXPLORE = { ids: [], render, stop };

  /* automated test hook */
  window.TESTX = async (d, sleep) => {
    const c = s => d.querySelector(s).dispatchEvent(new MouseEvent('click', { bubbles: true }));
    c('[data-tab=map]'); await sleep(30);
    c('[data-sys=all]'); await sleep(10);
    let cards = 0;
    for (const o of S.organs) { c(`[data-organ="${o.id}"]`); await sleep(4); if (d.querySelector('.orgcard h3').textContent === o.name && d.querySelector('.orgcard .voice button')) cards++; }
    c('[data-tab=journey]'); await sleep(20);
    let stops = 0;
    for (const s of S.stops) {
      for (let k = 0; k < s.n; k++) { c('#j-act'); await sleep(3); }
      c(`[data-jopt="${(s.answer + 1) % s.options.length}"]`); await sleep(3);
      c(`[data-jopt="${s.answer}"]`); await sleep(3);
      if (/Correct/.test(d.querySelector('.jq .fb').textContent)) stops++;
      c('#j-next'); await sleep(5);
    }
    const end = !!d.querySelector('.jend');
    c('[data-tab=heart]'); await sleep(20);
    const rates = [];
    for (const a of S.activities) { c(`[data-actv="${a.id}"]`); await sleep(3); rates.push(d.querySelector('.nums .big-num').textContent); }
    d.querySelector('#p-n').value = 22; d.querySelector('.pform').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); await sleep(5);
    const pulseOut = d.querySelector('.heartgrid .fb b').textContent;
    c('[data-tab=puzzle]'); await sleep(20);
    c('[data-tray="heart"]'); c('[data-slot="brain"]'); await sleep(3);
    const hint = /Hint/.test(d.querySelector('#xp .fb').textContent);
    for (const id of PUZ) { c(`[data-tray="${id}"]`); c(`[data-slot="${id}"]`); await sleep(3); }
    return `organ cards ${cards}/${S.organs.length}; journey stops ${stops}/5, end screen ${end}; heart rates ${rates.join(',')}; pulse ${pulseOut}; wrong-place hint ${hint}; puzzle ${d.querySelector('#xp h3').textContent}`;
  };
})();
