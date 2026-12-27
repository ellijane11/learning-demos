/* Grammar Detective: five case files, before-and-after pictures, sentence line-up, the final case and a printable rule notebook.
   kit.js calls render() and stop(). */
(() => {
  const S = window.SITE, A = window.ART;
  const $ = (s, r = document) => r.querySelector(s);
  const kit = () => window.KIT || { sfx() {} };
  const tabs = [['cases', 'Case files'], ['pics', 'Before and after'], ['lineup', 'Sentence line-up'], ['final', 'Final case'], ['notebook', 'Rule notebook']];
  const ERRORS = S.final.parts.filter(p => p[1]).length;
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const join = ws => ws.reduce((s, w) => s + (/^[,.!?]$/.test(w) ? w : (s ? ' ' : '') + w), '');
  const said = (id, text, cls = '') => `<div class="said"><p id="${id}" class="ex ${cls}">${esc(text)}</p><div class="voice" data-t="${id}"></div></div>`;
  let st, ex, sec;

  function render(app, h, state) {
    st = state;
    ex = st.ex = Object.assign({ tab: 'cases', seen: [], ci: null, ii: 0, spot: false, miss: 0, fwrong: [], fok: false, prog: {}, solved: [],
      pi: 0, pwrong: false, pok: false, pdone: 0, li: 0, line: [], lres: null, ldone: 0, found: [], falses: 0, nope: null }, st.ex || {});
    app.innerHTML = `<section class="band"><div class="wrap">
      <p class="tag">${S.exploreLabel}</p>
      <h2 tabindex="-1">The detective's casebook</h2>
      <p>${S.exploreJourney}. <span id="x-seen"></span></p>
      <div class="tabs scroll" role="tablist" aria-label="Activities">${tabs.map(([k, l]) => `<button role="tab" data-tab="${k}" aria-selected="${ex.tab === k}">${l}</button>`).join('')}</div>
      <div id="xp" role="tabpanel"></div>
      <div class="navrow"><button data-go="lesson-${S.lessons.length}" id="back">Back</button><button class="main" data-act="toquiz" id="next">I'm ready for the quiz</button></div>
    </div></section>`;
    sec = app.firstElementChild;
    sec.addEventListener('click', click);
    show();
  }
  function stop() { document.documentElement.classList.remove('printnb'); }
  function show() {
    if (!ex.seen.includes(ex.tab)) ex.seen.push(ex.tab);
    sec.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === ex.tab));
    $('#x-seen', sec).textContent = `You have tried ${ex.seen.length} of ${tabs.length}.`;
    ({ cases, pics, lineup, final, notebook })[ex.tab]($('#xp', sec));
  }
  const bubble = (mood, html) => `<div class="bubble">${A.ashaSvg(96, mood)}<div class="speech">${html}</div></div>`;

  /* ---------- case files ---------- */
  function cases(box) {
    if (ex.ci === null) {
      box.innerHTML = `${bubble('think', `<p>Five grammar crimes have been reported. Pick a case file, Detective. You have solved <b>${ex.solved.length} of ${S.cases.length}</b>.</p>`)}
        <div class="casegrid">${S.cases.map((c, i) => `<button class="casebtn${ex.solved.includes(c.id) ? ' solved' : ''}" data-case="${i}">${A.caseCover(c, i, ex.solved.includes(c.id))}
          <b>${c.name}</b><span>${c.rule} · ${ex.prog[c.id] || 0} of ${c.items.length}</span></button>`).join('')}</div>`;
      return;
    }
    const c = S.cases[ex.ci];
    if ((ex.prog[c.id] || 0) >= c.items.length && ex.ii >= c.items.length) {
      box.innerHTML = `<div class="panel endbox">${A.duo('happy')}<h3>Case closed: ${c.name}</h3><p class="lead">You fixed all ${c.items.length} sentences. The rule is in your notebook.</p>
        <p class="rulebox"><b>${S.rules[ex.ci].name}:</b> ${S.rules[ex.ci].rule}</p><button class="main" data-allcases>Back to the case files</button></div>`;
      return;
    }
    const it = c.items[ex.ii], tok = it.tok || it.s.split(' ');
    box.innerHTML = `<div class="casehead"><button data-allcases>← All cases</button><p class="tag">Case ${ex.ci + 1}: ${c.rule}</p><h3>${c.name}</h3><p class="cap">Evidence ${ex.ii + 1} of ${c.items.length}</p></div>
      <div class="wgrid"><div class="panel evidence">
          <p class="etag">Exhibit ${'ABC'[ex.ii]}</p>
          <p class="toks" aria-label="The suspect sentence. Tap a word to examine it.">${tok.map((w, i) => `<button class="tok${ex.spot && it.at.includes(i) ? ' clue' : ''}${ex.nope === i ? ' nope' : ''}" data-tok="${i}"${ex.spot ? ' disabled' : ''}>${esc(w)}</button>`).join(' ')}</p>
          ${ex.spot ? `<div class="fixes"><h4>Which sentence fixes it?</h4>${it.fixes.map((f, j) => `<button class="opt${ex.fwrong.includes(j) ? ' wrong' : ''}${ex.fok && j === it.answer ? ' right' : ''}" data-fix="${j}"${ex.fok || ex.fwrong.includes(j) ? ' disabled' : ''}>${esc(f)}</button>`).join('')}</div>` : ''}
          ${ex.fok ? `<div class="hearboth"><h4>Hear the difference</h4>${said('cv-a', it.s, 'bad')}${said('cv-b', it.fixes[it.answer], 'good')}</div>
            <button class="main" data-nextev>${ex.ii < c.items.length - 1 ? 'Next exhibit' : 'Close the case'}</button>` : ''}
        </div>
        <div class="panel">${bubble(ex.fok ? 'happy' : ex.nope !== null || ex.fwrong.length ? 'oops' : 'think',
          `<p aria-live="polite">${ex.fok ? `<b>Solved!</b> ${it.why}` : ex.spot ? (ex.fwrong.length ? 'Not that one. Read each fix carefully.' : 'Good eye! That is the clue. Now pick the fix.')
            : ex.nope !== null ? `Hmm, that word looks innocent. ${ex.miss > 1 ? c.clue : 'Look again.'}` : c.clue}</p>`)}
          <div class="pipline">${A.pipSvg(56, ex.nope !== null && !ex.spot ? 'sad' : 'happy')}<span>Pip is sniffing for clues.</span></div></div></div>`;
  }

  /* ---------- before and after pictures ---------- */
  function pics(box) {
    if (ex.pi >= S.pairs.length) {
      box.innerHTML = `<div class="panel endbox">${A.duo('happy')}<h3>All ${S.pairs.length} picture pairs matched!</h3><p class="lead">Tiny changes, giant differences. Now try drawing your own funny pair.</p><button data-prestart>Look again</button></div>`;
      return;
    }
    const p = S.pairs[ex.pi], flip = ex.pi % 2 === 1, order = flip ? ['B', 'A'] : ['A', 'B'];
    box.innerHTML = `<p class="lead">Read or listen to the sentence. Which picture shows what it really says? <span class="cap">Pair ${ex.pi + 1} of ${S.pairs.length}</span></p>
      ${said('pv-a', p.a, 'big')}
      <div class="picpair">${order.map(k => `<button class="picbtn${ex.pok ? (k === 'A' ? ' right' : ' other') : ''}${ex.pwrong && k === 'B' ? ' wrong' : ''}" data-pic="${k}"${ex.pok ? ' disabled' : ''} aria-label="Picture: ${esc(A.scene(k === 'A' ? p.artA : p.artB).match(/aria-label="([^"]*)"/)[1])}">${A.scene(k === 'A' ? p.artA : p.artB)}
        ${ex.pok ? `<span class="pcap">${esc(k === 'A' ? p.a : p.b)}</span>` : ''}</button>`).join('')}</div>
      <p class="fb ${ex.pok ? 'good' : ex.pwrong ? 'try' : ''}" aria-live="polite">${ex.pok ? `<b>Yes!</b> ${p.note}` : ex.pwrong ? '<b>Not quite.</b> That picture matches a different sentence. Read it word by word.' : ''}</p>
      ${ex.pok ? `<h4>Now hear the other sentence</h4>${said('pv-b', p.b, 'big good')}<button class="main" data-pnext>${ex.pi < S.pairs.length - 1 ? 'Next pair' : 'Finish'}</button>` : ''}`;
  }

  /* ---------- sentence line-up ---------- */
  function lineup(box) {
    if (ex.li >= S.lineup.length) {
      box.innerHTML = `<div class="panel endbox">${A.duo('happy')}<h3>Line-up complete!</h3><p class="lead">You built all ${S.lineup.length} sentences, and you did not fall for the trap tiles.</p><button data-lrestart>Play again</button></div>`;
      return;
    }
    const L = S.lineup[ex.li], words = ex.line.map(i => L.tiles[i]);
    box.innerHTML = `<p class="lead">Tap the tiles in order to build a correct sentence. <span class="cap">Sentence ${ex.li + 1} of ${S.lineup.length}</span></p>
      <div class="panel">${bubble('think', `<p>${L.hint}</p>`)}
        <div class="line" aria-label="Your sentence">${words.length ? ex.line.map((ti, k) => `<button class="tile in${/^[,.!?]$/.test(L.tiles[ti]) ? ' punct' : ''}" data-lrm="${k}" aria-label="Remove ${esc(L.tiles[ti])}">${esc(L.tiles[ti])}</button>`).join('') : '<span class="cap">Your sentence appears here</span>'}</div>
        <p class="preview" aria-live="polite">${esc(join(words))}</p>
        <div class="pool" aria-label="Word tiles">${L.tiles.map((w, i) => ex.line.includes(i) ? '' : `<button class="tile${/^[,.!?]$/.test(w) ? ' punct' : ''}" data-tile="${i}">${esc(w)}</button>`).join('')}</div>
        <div class="row"><button class="main" data-lcheck${words.length ? '' : ' disabled'}>Check</button><button data-lclear>Clear</button></div>
        <p class="fb ${ex.lres === 'ok' ? 'good' : ex.lres ? 'try' : ''}" aria-live="polite">${ex.lres === 'ok' ? '<b>Perfect!</b> That sentence is correct.' : ex.lres === 'no' ? '<b>Not yet.</b> Check the order, the punctuation and the trap tile.' : ''}</p>
        ${ex.lres === 'ok' ? `${said('lv', join(words), 'good')}<button class="main" data-lnext>Next sentence</button>` : ''}</div>`;
  }

  /* ---------- the final case ---------- */
  function final(box) {
    const done = ex.found.length === ERRORS;
    const kinds = {}; S.final.parts.forEach((p, i) => { if (p[1] && ex.found.includes(i)) kinds[p[2]] = (kinds[p[2]] || 0) + 1; });
    box.innerHTML = `<div class="wgrid"><div class="panel note">
        <p class="etag">Exhibit Z</p><h3>${S.final.title}</h3>
        <p class="para">${S.final.parts.map((p, pi) => p[1] && ex.found.includes(pi) ? `<span class="fixed" title="${p[2]}">${esc(p[1])}<small>${p[2]}</small></span>`
          : p[0].split(' ').map((w, wi) => `<button class="fw${ex.nope === pi + ':' + wi ? ' nope' : ''}" data-fw="${pi}" data-wi="${wi}"${done ? ' disabled' : ''}>${esc(w)}</button>`).join(' ')).join(' ')}</p></div>
      <div class="panel">${bubble(done ? 'happy' : 'think', done ? `<p><b>Case closed!</b> You found all ${ERRORS} mistakes${ex.falses ? ` with ${ex.falses} false clue${ex.falses > 1 ? 's' : ''}` : ' with no false clues'}. Pip found the mangoes too.</p>`
          : '<p>Aunty Rosa\'s note has exactly <b>eight</b> grammar mistakes. Tap each one. Careful: false clues count against you!</p>')}
        <div class="meter"><b class="big-num">${ex.found.length}</b> of ${ERRORS} found <span class="cap">False clues: ${ex.falses}</span></div>
        <ul class="kinds">${S.rules.map(r => `<li>${r.name}: <b>${kinds[r.name] || 0}</b></li>`).join('')}</ul>
        ${done ? `<div class="pipline">${A.pipSvg(64)}<span>Woof! Mangoes found under the sofa.</span></div><button data-frestart>Try it again</button>` : ''}</div></div>`;
  }

  /* ---------- rule notebook ---------- */
  function notebook(box) {
    box.innerHTML = `<p class="lead">Every solved case adds a stamp. Print your notebook to keep the rules.</p>
      <div class="notebook panel"><h3>${A.pipSvg(40)} Detective's Rule Notebook</h3>
        <p class="cap">Cases solved: ${ex.solved.length} of ${S.cases.length}. Final case: ${ex.found.length === ERRORS ? 'closed' : 'open'}.</p>
        <ol class="rules">${S.rules.map(r => `<li class="${ex.solved.includes(r.case) ? 'stamped' : ''}"><h4>${r.name}${ex.solved.includes(r.case) ? ' <span class="stamp">SOLVED</span>' : ''}</h4><p>${esc(r.rule)}</p><p class="exl"><i>${esc(r.ex)}</i></p></li>`).join('')}</ol>
        <p class="cap">My own funny sentence: ________________________________________________</p></div>
      <button class="main" data-print>Print my notebook</button>`;
  }

  /* ---------- events ---------- */
  function click(e) {
    const t = e.target.closest('button');
    if (!t) return;
    const d = t.dataset;
    if (d.tab) { ex.tab = d.tab; ex.nope = null; kit().sfx('click'); show(); return; }
    if (d.case !== undefined) { ex.ci = +d.case; const c = S.cases[ex.ci], p = ex.prog[c.id] || 0; ex.ii = p >= c.items.length ? 0 : p; resetEv(); kit().sfx('click'); show(); return; }
    if (d.allcases !== undefined) { ex.ci = null; show(); return; }
    if (d.tok !== undefined) {
      const it = S.cases[ex.ci].items[ex.ii];
      if (it.at.includes(+d.tok)) { ex.spot = true; ex.nope = null; kit().sfx('pop'); } else { ex.nope = +d.tok; ex.miss++; kit().sfx('bad'); }
      show(); return;
    }
    if (d.fix !== undefined) {
      const c = S.cases[ex.ci], it = c.items[ex.ii], j = +d.fix;
      if (j === it.answer) { ex.fok = true; ex.prog[c.id] = Math.max(ex.prog[c.id] || 0, ex.ii + 1); kit().sfx('ok'); } else { ex.fwrong.push(j); kit().sfx('bad'); }
      show(); return;
    }
    if (d.nextev !== undefined) {
      const c = S.cases[ex.ci]; ex.ii++; resetEv();
      if (ex.ii >= c.items.length) { if (!ex.solved.includes(c.id)) ex.solved.push(c.id); ex.prog[c.id] = c.items.length; kit().sfx('win'); }
      show(); return;
    }
    if (d.pic) { if (d.pic === 'A') { ex.pok = true; ex.pdone = Math.max(ex.pdone, ex.pi + 1); kit().sfx('ok'); } else { ex.pwrong = true; kit().sfx('bad'); } show(); return; }
    if (d.pnext !== undefined) { ex.pi++; ex.pok = ex.pwrong = false; if (ex.pi >= S.pairs.length) kit().sfx('win'); show(); return; }
    if (d.prestart !== undefined) { ex.pi = 0; ex.pok = ex.pwrong = false; show(); return; }
    if (d.tile !== undefined) { if (ex.lres !== 'ok') { ex.line.push(+d.tile); ex.lres = null; kit().sfx('click'); show(); } return; }
    if (d.lrm !== undefined) { if (ex.lres !== 'ok') { ex.line.splice(+d.lrm, 1); ex.lres = null; show(); } return; }
    if (d.lclear !== undefined) { ex.line = []; ex.lres = null; show(); return; }
    if (d.lcheck !== undefined) { const L = S.lineup[ex.li], s = join(ex.line.map(i => L.tiles[i])); ex.lres = L.answers.includes(s) ? 'ok' : 'no'; kit().sfx(ex.lres === 'ok' ? 'ok' : 'bad'); show(); return; }
    if (d.lnext !== undefined) { ex.li++; ex.ldone = Math.max(ex.ldone, ex.li); ex.line = []; ex.lres = null; if (ex.li >= S.lineup.length) kit().sfx('win'); show(); return; }
    if (d.lrestart !== undefined) { ex.li = 0; ex.line = []; ex.lres = null; show(); return; }
    if (d.fw !== undefined) {
      const pi = +d.fw, p = S.final.parts[pi];
      if (p[1]) { ex.found.push(pi); ex.nope = null; kit().sfx(ex.found.length === ERRORS ? 'win' : 'ok'); } else { ex.falses++; ex.nope = pi + ':' + d.wi; kit().sfx('bad'); }
      show(); return;
    }
    if (d.frestart !== undefined) { ex.found = []; ex.falses = 0; ex.nope = null; show(); return; }
    if (d.print !== undefined) {
      const root = document.documentElement; root.classList.add('printnb');
      const off = () => { root.classList.remove('printnb'); window.removeEventListener('afterprint', off); };
      window.addEventListener('afterprint', off); window.print(); setTimeout(off, 1000);
    }
  }
  function resetEv() { ex.spot = false; ex.miss = 0; ex.fwrong = []; ex.fok = false; ex.nope = null; }

  window.TESTX = async (d, sleep) => {
    const c = s => { const el = d.querySelector(s); if (!el) throw new Error('missing ' + s); el.dispatchEvent(new MouseEvent('click', { bubbles: true })); };
    const out = [];
    c('[data-tab=cases]'); await sleep(10);
    let fixed = 0, heard = 0;
    for (let ci = 0; ci < S.cases.length; ci++) {
      c(`[data-case="${ci}"]`); await sleep(3);
      for (const it of S.cases[ci].items) {
        const n = (it.tok || it.s.split(' ')).length, wrongTok = [...Array(n).keys()].find(i => !it.at.includes(i));
        if (wrongTok !== undefined) { c(`[data-tok="${wrongTok}"]`); await sleep(2); }
        c(`[data-tok="${it.at[0]}"]`); await sleep(2);
        c(`[data-fix="${(it.answer + 1) % 3}"]`); await sleep(2); c(`[data-fix="${it.answer}"]`); await sleep(5);
        if (d.querySelector('.hearboth .voice button')) heard++;
        if (/Solved/.test(d.querySelector('.speech').textContent)) fixed++;
        c('[data-nextev]'); await sleep(3);
      }
      c('[data-allcases]'); await sleep(3);
    }
    out.push(`cases solved ${ex.solved.length}/${S.cases.length}, sentences fixed ${fixed}, with voice ${heard}, stamps ${d.querySelectorAll('.cover .stampin').length}`);
    c('[data-tab=pics]'); await sleep(10);
    let pairs = 0;
    for (let i = 0; i < S.pairs.length; i++) { c('[data-pic="B"]'); await sleep(2); c('[data-pic="A"]'); await sleep(3); if (d.querySelectorAll('.voice button[data-v=play]').length >= 2) pairs++; c('[data-pnext]'); await sleep(3); }
    out.push(`pictures matched ${pairs}/${S.pairs.length}`);
    c('[data-tab=lineup]'); await sleep(10);
    const firstTry = [];
    for (const L of S.lineup) {
      c(`[data-tile="${L.tiles.length - 1}"]`); c('[data-lcheck]'); await sleep(2); firstTry.push(ex.lres); c('[data-lclear]');
      const used = [];
      for (const w of L.answers[0].match(/[^\s,.!?]+|[,.!?]/g)) { const i = L.tiles.findIndex((x, k) => x === w && !used.includes(k)); used.push(i); c(`[data-tile="${i}"]`); }
      c('[data-lcheck]'); await sleep(3); firstTry.push(ex.lres); c('[data-lnext]'); await sleep(3);
    }
    out.push(`lineup done ${ex.ldone}/${S.lineup.length} (${firstTry.join(',')})`);
    c('[data-tab=final]'); await sleep(10);
    c('[data-fw="0"][data-wi="0"]'); await sleep(2);
    S.final.parts.forEach((p, i) => { if (p[1]) c(`[data-fw="${i}"][data-wi="0"]`); }); await sleep(5);
    out.push(`final found ${ex.found.length}/${ERRORS}, false clues ${ex.falses}, closed ${/Case closed/.test(d.querySelector('#xp').textContent)}`);
    c('[data-tab=notebook]'); await sleep(10);
    out.push(`notebook rules ${d.querySelectorAll('.rules li').length}, stamped ${d.querySelectorAll('.rules .stamp').length}`);
    return out.join(' | ');
  };

  window.EXPLORE = { ids: tabs.map(t => t[0]), render, stop };
})();
