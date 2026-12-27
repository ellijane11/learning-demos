/* Shared lesson engine for the demo learning sites.
   Flow: opening question → prediction → lessons with quick checks → explore → final quiz → results → teacher page.
   Reads window.SITE (content), window.ART (pictures) and window.EXPLORE (the main interactive).
   Optional SITE settings: voice:false (sound effects only), voiceLessons:false (voice only in the explore step), exploreLabel, journey, safety, winLine, predict.art.
   Lesson checks and quiz questions may name a picture with fig: 'artName' (a function in ART).
   Nothing is saved or sent: progress lives in this page only. */
(() => {
  const S = window.SITE, A = window.ART, X = window.EXPLORE;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const app = $('#app');
  const L = S.lessons.length, N = S.quiz.length;
  const EXL = S.exploreLabel || 'Explore';
  const steps = [['start', 'Start'], ['predict', 'Predict'], ...S.lessons.map((l, i) => ['lesson-' + (i + 1), 'Lesson ' + (i + 1)]),
    ['explore', EXL], ['quiz', 'Quiz'], ['results', 'Results']];
  const fig = f => f && A[f] ? `<figure class="qfig">${A[f]()}</figure>` : '';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  let st = { pred: null, checks: {}, qi: 0, qa: [], qord: [], qshuf: null, res: null, replay: null, proj: false, muted: false, ex: {} };
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => st);

  /* ---------- sound effects: short tones made in the browser, silenced by Mute ---------- */
  let AC = null;
  const TONES = { ok: [[660, .09], [880, .14]], bad: [[220, .18]], click: [[520, .04]], step: [[400, .05]], bump: [[140, .12]],
    win: [[523, .1], [659, .1], [784, .1], [1047, .22]], pop: [[900, .05]], buzz: [[180, .3]] };
  function sfx(name) {
    if (st.muted || !TONES[name]) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      let t = AC.currentTime;
      TONES[name].forEach(([f, d]) => {
        const o = AC.createOscillator(), g = AC.createGain();
        o.type = name === 'buzz' ? 'sawtooth' : 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d);
        o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + .02);
        t += d * .9;
      });
    } catch (e) { /* no sound on this device */ }
  }

  /* ---------- celebrations: confetti bursts and rain, skipped when the device asks for reduced motion ---------- */
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cv = null, cx = null, bits = [], raf = 0;
  function confetti(from, n = 28, rain = false) {
    if (calm()) return;
    if (!cv) {
      cv = document.createElement('canvas'); cv.className = 'confetti'; cv.setAttribute('aria-hidden', 'true');
      document.body.appendChild(cv); cx = cv.getContext('2d');
    }
    const dpr = window.devicePixelRatio || 1;
    if (cv.width !== innerWidth * dpr || cv.height !== innerHeight * dpr) { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; }
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cs = getComputedStyle(document.documentElement);
    const cols = ['--acc', '--sel', '--ok'].map(v => cs.getPropertyValue(v).trim()).filter(Boolean).concat('#ffd84d', '#ffffff');
    const r = from && from.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const a = rain ? Math.PI / 2 : -Math.PI / 2 + (Math.random() - .5) * 2, sp = rain ? 1 + Math.random() * 3 : 5 + Math.random() * 7;
      bits.push({
        x: rain || !r ? Math.random() * innerWidth : r.left + r.width / 2 + (Math.random() - .5) * r.width * .5,
        y: rain || !r ? -10 - Math.random() * innerHeight * .6 : r.top + r.height / 2,
        vx: Math.cos(a) * sp + (rain ? (Math.random() - .5) * 2 : 0), vy: Math.sin(a) * sp,
        w: 6 + Math.random() * 6, h: 5 + Math.random() * 5, rot: Math.random() * 6, vr: (Math.random() - .5) * .35,
        c: cols[i % cols.length], life: rain ? 320 : 100
      });
    }
    if (!raf) raf = requestAnimationFrame(fly);
  }
  function fly() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    bits = bits.filter(p => p.life-- > 0 && p.y < innerHeight + 30);
    for (const p of bits) {
      p.vy = Math.min(p.vy + .22, 5.5); p.vx *= .985; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.globalAlpha = Math.min(1, p.life / 25);
      cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -p.h / 2, p.w, Math.max(1, p.h * Math.abs(Math.cos(p.rot * 1.7)))); cx.restore();
    }
    raf = bits.length ? requestAnimationFrame(fly) : 0;
    if (!raf) cx.clearRect(0, 0, innerWidth, innerHeight);
  }
  // count a number up from 0, so a score lands with a little drama
  function countUp(el, to) {
    if (!el || calm() || to < 1) return;
    let n = 0;
    el.textContent = '0';
    const t = setInterval(() => { el.textContent = ++n; sfx('pop'); if (n >= to) clearInterval(t); }, Math.min(140, 900 / to));
  }

  /* ---------- voice: only ever starts when someone presses Play ---------- */
  const VOICE = S.voice !== false;
  const VO = { ok: VOICE && 'speechSynthesis' in window, bar: null };
  const pickVoice = () => {
    const v = speechSynthesis.getVoices();
    return v.find(x => /en[-_]IN/i.test(x.lang)) || v.find(x => /en[-_]GB/i.test(x.lang)) || v.find(x => /^en/i.test(x.lang));
  };
  function voiceReset() {
    if (VO.bar) {
      $('[data-v=play]', VO.bar).textContent = 'Play voice';
      $('[data-v=pause]', VO.bar).disabled = true;
      $('[data-v=pause]', VO.bar).textContent = 'Pause';
      $('.vs', VO.bar).textContent = '';
    }
    VO.bar = null;
  }
  function voiceStop() { if (VO.ok) speechSynthesis.cancel(); voiceReset(); }
  function voicePlay(bar) {
    const vs = $('.vs', bar);
    if (st.muted) { vs.textContent = 'The voice is muted. Press Unmute at the top to hear it.'; return; }
    const el = document.getElementById(bar.dataset.t);
    if (!el) return;
    voiceStop();
    const u = new SpeechSynthesisUtterance(el.textContent.replace(/\s+/g, ' ').trim());
    const v = pickVoice();
    if (v) { u.voice = v; u.lang = v.lang; }
    u.rate = .92;
    u.onend = u.onerror = () => { if (VO.bar === bar) voiceReset(); };
    VO.bar = bar;
    $('[data-v=play]', bar).textContent = 'Play again';
    $('[data-v=pause]', bar).disabled = false;
    vs.textContent = 'Playing';
    speechSynthesis.speak(u);
  }
  function voicePause(bar) {
    if (VO.bar !== bar) return;
    const b = $('[data-v=pause]', bar);
    if (speechSynthesis.paused) { speechSynthesis.resume(); b.textContent = 'Pause'; $('.vs', bar).textContent = 'Playing'; }
    else { speechSynthesis.pause(); b.textContent = 'Resume'; $('.vs', bar).textContent = 'Paused'; }
  }
  // fill every empty .voice placeholder with its buttons
  function fillVoice() {
    if (!VOICE) return;
    $$('.voice:empty', app).forEach(b => {
      b.innerHTML = VO.ok
        ? '<button data-v="play">Play voice</button><button data-v="pause" disabled>Pause</button><span class="vs" aria-live="polite"></span>'
        : '<span class="vs">This browser cannot read aloud. The words are all on the screen.</span>';
    });
  }
  new MutationObserver(fillVoice).observe(app, { childList: true, subtree: true });
  const vbar = id => VOICE && S.voiceLessons !== false ? `<div class="voice" data-t="${id}"></div>` : '';
  function setMute() {
    const b = $('#mute');
    b.textContent = VOICE ? (st.muted ? 'Unmute' : 'Mute') : (st.muted ? 'Sound on' : 'Sound off');
    b.setAttribute('aria-pressed', st.muted);
    b.title = st.muted ? 'Sound is off' : 'Turn sound off';
  }

  /* ---------- routing ---------- */
  function go(h) { if (location.hash.slice(1) === h) route(); else location.hash = h; }
  function route() {
    let h = decodeURIComponent(location.hash.slice(1)) || 'start';
    X.stop();
    voiceStop();
    if (h === 'teacher') teacher();
    else if (h === 'predict') predict();
    else if (/^lesson-\d+$/.test(h) && +h.slice(7) >= 1 && +h.slice(7) <= L) lesson(+h.slice(7) - 1);
    else if (h === 'explore' || X.ids.includes(h)) X.render(app, h, st);
    else if (h === 'quiz') quiz();
    else if (h === 'results') results();
    else { h = 'start'; start(); }
    document.body.dataset.view = X.ids.includes(h) ? 'explore' : h;
    nav(X.ids.includes(h) ? 'explore' : h);
    window.scrollTo(0, 0);
    // after a move, put keyboard and screen-reader focus on the new heading
    const hd = $('h1, h2', app);
    if (hd && booted) hd.focus({ preventScroll: true });
    booted = true;
  }
  let booted = false;
  function nav(cur) {
    const i = steps.findIndex(s => s[0] === cur);
    $('.top').style.setProperty('--prog', Math.max(0, i) / (steps.length - 1));
    $('#steps').innerHTML = steps.map(([id, label], j) =>
      `<a href="#${id}" class="${id === cur ? 'on' : j < i ? 'done' : ''}"${id === cur ? ' aria-current="step"' : ''}>${label}</a>`).join('');
    const on = $('#steps .on');
    if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  const navRow = (back, next, label = 'Next', off = false) =>
    `<div class="navrow">${back ? `<button data-go="${back}" id="back">Back</button>` : '<span></span>'}${next ? `<button class="main" data-go="${next}" id="next"${off ? ' disabled' : ''}>${label}</button>` : ''}</div>`;

  /* ---------- views ---------- */
  function start() {
    app.innerHTML = `<section class="hero band"><div class="wrap hero-grid">
      <div class="hero-txt">
        <p class="tag">${S.subject} for ages ${S.ages}, about ${S.minutes} minutes</p>
        <h1 tabindex="-1">${S.opening.q}</h1>
        <p class="lead say" id="say-open">${S.opening.lead}</p>
        ${vbar('say-open')}
        <div class="row"><button class="main big" data-go="predict">Start exploring</button><a class="btn ghost" href="#teacher">For teachers</a></div>
      </div>
      <figure class="hero-art">${A.hero()}</figure>
    </div></section>
    <section class="band strip"><div class="wrap">
      <h2>Your journey</h2>
      <ol class="journey">${(S.journey || ['Make a prediction', `${L} short lessons with quick checks`, S.exploreJourney || 'Explore and experiment', `${N}-question quiz`, 'Earn your badge'])
        .map(t => `<li>${t}</li>`).join('')}</ol>
    </div></section>`;
  }

  function predict() {
    const p = S.predict;
    app.innerHTML = `<section class="band"><div class="wrap two">
      <div>
        <p class="tag">Before you start</p>
        <h2 tabindex="-1">Make a prediction</h2>
        <p class="lead say" id="say-pred">${p.q} Choose an answer, then tell a partner why you think so. You will find out after lesson ${p.revealAfter + 1}.</p>
        ${vbar('say-pred')}
        <div class="opts big" role="group" aria-label="Your prediction">${p.options.map((o, i) =>
          `<button class="opt${st.pred === i ? ' picked' : ''}" data-pred="${i}" aria-pressed="${st.pred === i}">${o}</button>`).join('')}</div>
        <p class="fb" id="pfb" aria-live="polite">${st.pred !== null ? `You chose “${p.options[st.pred]}”. Let's find out!` : ''}</p>
      </div>
      <figure class="art">${A[p.art || 'hero']()}</figure>
    </div><div class="wrap">${navRow('start', 'lesson-1', 'Start lesson 1', st.pred === null)}</div></section>`;
  }

  function lessonNext(i) {
    if (st.replay) {
      const j = st.replay.indexOf(i);
      if (j > -1) return j < st.replay.length - 1 ? 'lesson-' + (st.replay[j + 1] + 1) : 'quiz';
    }
    return i < L - 1 ? 'lesson-' + (i + 2) : 'explore';
  }
  function lesson(i) {
    const l = S.lessons[i], c = l.check, s = st.checks[i];
    const rep = st.replay && st.replay.includes(i);
    const nx = lessonNext(i);
    app.innerHTML = `<section class="band"><div class="wrap two">
      <div>
        <p class="tag">${rep ? `Replay: lesson ${st.replay.indexOf(i) + 1} of ${st.replay.length}` : `Lesson ${i + 1} of ${L}`}</p>
        <h2 tabindex="-1">${l.title}</h2>
        <div class="say" id="say-l${i}">${l.body}</div>
        ${vbar('say-l' + i)}
      </div>
      <figure class="art">${A[l.art]()}</figure>
    </div>
    <div class="wrap">
      <div class="check" data-k="${i}">
        <h3>Quick check</h3>
        <p class="q">${c.q}</p>${fig(c.fig)}
        <div class="opts">${c.options.map((o, j) => `<button class="opt" data-i="${j}">${o}</button>`).join('')}</div>
        <p class="fb" aria-live="polite"></p>
      </div>
      <div id="reveal"></div>
      ${navRow(i ? 'lesson-' + i : 'predict', nx, nx === 'quiz' ? 'Back to the quiz' : nx === 'explore' ? 'Start exploring' : 'Next lesson', !(s && s.done))}
    </div></section>`;
    paintCheck($('.check', app), c, s || { tries: 0, wrong: [] });
    reveal(i);
  }
  function reveal(i) {
    const p = S.predict, s = st.checks[i];
    if (i !== p.revealAfter || !s || !s.done) return;
    $('#reveal').innerHTML = `<div class="reveal"><h3>Back to the opening question</h3>
      <p class="say" id="say-rev"><b>${p.q}</b> ${p.answer} ${p.explain}</p>${vbar('say-rev')}
      ${st.pred !== null ? `<p class="cap">You predicted “${p.options[st.pred]}”.</p>` : ''}</div>`;
  }
  function answerCheck(o) {
    const box = o.closest('.check'), k = +box.dataset.k, c = S.lessons[k].check, i = +o.dataset.i;
    const s = st.checks[k] || (st.checks[k] = { tries: 0, done: false, wrong: [], got: false });
    if (s.done || s.wrong.includes(i)) return;
    s.tries++;
    if (i === c.answer) { s.done = true; s.got = true; sfx('ok'); confetti(o); }
    else { s.wrong.push(i); if (s.tries >= 2) s.done = true; sfx('bad'); }
    paintCheck(box, c, s);
    if (s.done) { const n = $('#next'); if (n) n.disabled = false; reveal(k); }
  }
  function paintCheck(box, c, s) {
    $$('.opt', box).forEach((b, j) => {
      b.classList.toggle('wrong', s.wrong.includes(j));
      b.classList.toggle('right', !!s.done && j === c.answer);
      b.disabled = !!s.done || s.wrong.includes(j);
    });
    const fb = $('.fb', box);
    fb.className = 'fb ' + (s.done ? (s.got ? 'good' : 'shown') : s.tries ? 'try' : '');
    fb.innerHTML = !s.tries ? '' : s.done
      ? (s.got ? `<b>Correct!</b> ${c.explain}` : `<b>The answer is: ${c.options[c.answer]}.</b> ${c.explain}`)
      : `<b>Not quite.</b> Hint: ${c.hint} Have another go.`;
  }

  /* ---------- final quiz ---------- */
  function resetQuiz() { st.qi = 0; st.qa = []; st.qord = []; st.qshuf = null; st.res = null; st.replay = null; }
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function quiz() {
    if (st.res) { resetQuiz(); }
    const q = S.quiz[st.qi];
    app.innerHTML = `<section class="band"><div class="wrap narrow">
      <p class="tag">Final quiz: question ${st.qi + 1} of ${N}</p>
      <div class="qdots" aria-hidden="true">${S.quiz.map((_, i) => `<i class="${st.qa[i] ? (st.qa[i].ok ? 'ok' : 'no') : i === st.qi ? 'now' : ''}"></i>`).join('')}</div>
      <h2 tabindex="-1">${q.q}</h2>
      ${fig(q.fig)}
      <div id="qbody"></div>
      <p class="fb" id="qfb" aria-live="polite"></p>
      <div class="navrow"><button class="ghost" data-act="qrestart">Start the quiz again</button>
        <button class="main" id="next" data-act="qnext"${st.qa[st.qi] ? '' : ' disabled'}>${st.qi === N - 1 ? 'See my results' : 'Next question'}</button></div>
    </div></section>`;
    paintQ();
  }
  function paintQ() {
    const q = S.quiz[st.qi], a = st.qa[st.qi], body = $('#qbody'), fb = $('#qfb');
    if (q.type === 'order') {
      if (!st.qshuf) { st.qshuf = shuffle(q.items); while (st.qshuf.join() === q.items.join()) st.qshuf = shuffle(q.items); }
      const seq = a ? a.seq : st.qord;
      body.innerHTML = `<ol class="slots">${q.items.map((it, i) => {
        const v = seq[i];
        return `<li class="${v ? 'filled' : ''}${a ? (v === it ? ' right' : ' wrong') : ''}">${v || ''}</li>`;
      }).join('')}</ol>
        <div class="pool">${st.qshuf.filter(x => !seq.includes(x)).map(x => `<button class="opt" data-ord="${x}">${x}</button>`).join('')}</div>
        ${a ? '' : `<div class="row"><button data-act="qundo"${seq.length ? '' : ' disabled'}>Undo</button><button data-act="qclear"${seq.length ? '' : ' disabled'}>Clear</button>
        <button class="main" data-act="qcheck"${seq.length === q.items.length ? '' : ' disabled'}>Check my order</button></div>`}`;
    } else {
      body.innerHTML = `<div class="opts">${q.options.map((o, i) =>
        `<button class="opt${a ? (i === q.answer ? ' right' : i === a.pick ? ' wrong' : '') : ''}" data-q="${i}"${a ? ' disabled' : ''}>${o}</button>`).join('')}</div>`;
    }
    // a streak counts correct answers in a row, ending at this question
    let run = 0;
    for (let j = st.qi; j >= 0 && st.qa[j] && st.qa[j].ok; j--) run++;
    fb.className = 'fb ' + (a ? (a.ok ? 'good' : 'shown') : '');
    fb.innerHTML = a ? (a.ok ? `<b>Correct!</b> ${run >= 2 ? `<span class="streak">${run} in a row</span> ` : ''}${q.explain}` : `<b>Not this time.</b> ${q.explain}`) : '';
    $('#next').disabled = !a;
  }
  function finishQuiz() {
    const missed = st.qa.map((a, i) => a && a.ok ? -1 : i).filter(i => i > -1);
    st.res = { score: N - missed.length, missed, date: today() };
    go('results');
  }

  function results() {
    if (!st.res) {
      app.innerHTML = `<section class="band"><div class="wrap narrow"><h2 tabindex="-1">No results yet</h2><p>Take the final quiz to see your score and earn your badge.</p>
        <button class="main" data-go="quiz">Go to the quiz</button></div></section>`;
      return;
    }
    const { score, missed, date } = st.res, p = S.predict;
    const per = {};
    missed.forEach(i => { const l = S.quiz[i].lesson; per[l] = (per[l] || 0) + 1; });
    const ls = Object.keys(per).map(Number).sort((a, b) => a - b);
    const worst = ls.slice().sort((a, b) => per[b] - per[a] || a - b)[0];
    let top;
    if (score >= 7) top = `<div class="badge">${(A.badge || badge)(S.badge, 'Earned ' + date)}</div>
      <div><h2 tabindex="-1">You earned the ${S.badge} badge!</h2><p class="lead">${score === N ? 'A perfect score. ' : ''}${S.winLine || 'Brilliant work.'}</p>
      ${missed.length ? `<p>Have a look at the question you missed below, then explore some more.</p>` : ''}
      <div class="row"><button data-go="explore">Explore some more</button><button class="ghost" data-act="toquiz">Take the quiz again</button></div></div>`;
    else if (score >= 5) top = `<div><h2 tabindex="-1">Nearly there!</h2>
      <p class="lead">Revisit lesson ${worst + 1}, “${S.lessons[worst].title}”, then try the quiz again. You need 7 to earn the badge.</p>
      <div class="row"><button class="main" data-act="replay" data-ls="${worst}">Revisit lesson ${worst + 1}</button><button data-act="toquiz">Try the quiz again</button></div></div>`;
    else top = `<div><h2 tabindex="-1">Let's go over a few things</h2>
      <p class="lead">You will replay ${ls.length === 1 ? 'the lesson' : 'the lessons'} behind the questions you missed: ${ls.map(l => `lesson ${l + 1}`).join(', ').replace(/, ([^,]*)$/, ' and $1')}. Then you can take the quiz again.</p>
      <div class="row"><button class="main" data-act="replay" data-ls="${ls.join(',')}">Replay ${ls.length === 1 ? 'the lesson' : `${ls.length} lessons`}</button></div></div>`;
    app.innerHTML = `<section class="band"><div class="wrap">
      <p class="tag">Your results</p>
      <div class="result-top"><div class="scorebox"><span class="score">${score}</span><span>out of ${N}</span></div>${top}</div>
      <div class="two res-low">
        <div><h3>Every question</h3><ol class="review">${S.quiz.map((q, i) => {
          const ok = !missed.includes(i);
          return `<li class="${ok ? 'ok' : 'no'}"><span class="chipmark">${ok ? 'Right' : 'Missed'}</span> ${esc(q.q)}${ok ? '' : `<small>${q.explain}</small>`}</li>`;
        }).join('')}</ol></div>
        <div class="reveal"><h3>Back to the opening question</h3>
          <p><b>${p.q}</b> ${p.answer} ${p.explain}</p>
          ${st.pred !== null ? `<p class="cap">You predicted “${p.options[st.pred]}”.</p>` : ''}</div>
      </div>
    </div></section>`;
    $('.score', app).setAttribute('aria-label', score + ' out of ' + N);
    countUp($('.score', app), score);
    if (score >= 7) { sfx('win'); confetti(null, 170, true); }
  }

  // standard badge: a medal in the site's colours, with the site's icon in the middle (ART.icon, drawn in a 100-unit box)
  function badge(name, date) {
    const cs = getComputedStyle(document.documentElement), c = v => cs.getPropertyValue(v).trim();
    return `<svg viewBox="0 0 240 300" role="img" aria-label="${name} badge">
      <defs><path id="barc" d="M37 120A83 83 0 0 1 203 120"/><path id="barc2" d="M34 120A86 86 0 0 0 206 120"/></defs>
      <path d="M78 190L58 292L92 274L110 296L120 200Z" fill="${c('--sel')}"/><path d="M162 190L182 292L148 274L130 296L120 200Z" fill="${c('--sel')}" opacity=".8"/>
      <circle cx="120" cy="120" r="94" fill="${c('--acc')}"/><circle cx="120" cy="120" r="88" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
      <circle cx="120" cy="120" r="72" fill="${c('--pan')}"/>
      <g transform="translate(120 122) scale(.9)">${A.icon ? A.icon() : ''}</g>
      <text font-size="15" font-weight="700" fill="${c('--acc-ink')}" font-family="Lexend,system-ui,sans-serif"><textPath href="#barc" startOffset="50%" text-anchor="middle">${name}</textPath></text>
      <text font-size="12" font-weight="600" fill="${c('--acc-ink')}" font-family="Lexend,system-ui,sans-serif"><textPath href="#barc2" startOffset="50%" text-anchor="middle">${date}</textPath></text></svg>`;
  }

  /* ---------- teacher page ---------- */
  function teacher() {
    const T = S.teacher, sm = T.sample;
    const total = Object.entries(sm.scores).reduce((s, [k, v]) => s + k * v, 0);
    const badges = Object.entries(sm.scores).filter(([k]) => k >= 7).reduce((s, [, v]) => s + v, 0);
    const worstQ = sm.correct.indexOf(Math.min(...sm.correct));
    app.innerHTML = `<section class="band"><div class="wrap">
      <p class="tag noprint">For teachers</p>
      <h2 tabindex="-1" class="noprint">${S.title}: teacher guide</h2>
      <p class="lead noprint">A ${S.minutes}-minute lesson for ages ${S.ages}. Students need no login, and the site collects no student data.</p>
      <div class="scroll tnav noprint"><a href="#t-goals" data-jump>Learning goals</a><a href="#t-plan" data-jump>Lesson plan</a><a href="#t-sheet" data-jump>Worksheet</a><a href="#t-dash" data-jump>Class dashboard</a><a href="#t-proj" data-jump>Projector mode</a></div>

      <section class="tsec noprint" id="t-goals"><h3>Learning goals</h3><p>By the end, students can:</p><ul class="goals">${T.goals.map(g => `<li>${g}</li>`).join('')}</ul></section>

      <section class="tsec noprint" id="t-plan"><h3>${S.minutes}-minute lesson plan</h3>
        <div class="plan">${T.plan.map((s, i) => {
          const from = T.plan.slice(0, i).reduce((a, b) => a + b.m, 0);
          return `<div style="--m:${s.m}"><b>${from}–${from + s.m} min</b><strong>${s.t}</strong><span>${s.d}</span></div>`;
        }).join('')}</div></section>

      <section class="tsec" id="t-sheet"><div class="row noprint"><h3>Printable worksheet</h3>
        <button id="t-ans" aria-pressed="false">Show answers</button><button class="main" id="t-print">Print worksheet</button></div>
        <p class="cap noprint" id="t-pnote">Prints the worksheet only. If nothing happens, press Ctrl+P (or Cmd+P on a Mac).</p>
        <div class="sheet" id="sheet">
          <h3>${S.title}: worksheet</h3>
          <p class="namebar"><span>Name ____________________</span><span>Date ____________</span></p>
          <ol>${T.worksheet.map(w => `<li><p>${w.q}</p><div class="lines"></div><div class="lines"></div><p class="ans">Answer: ${w.a}</p></li>`).join('')}</ol>
        </div></section>

      <section class="tsec noprint" id="t-dash"><h3>Class dashboard</h3>
        <p class="cap">Sample data, made up to show what a class summary could look like. This site does not collect or store any student results.</p>
        <div class="kpis"><div class="kpi"><b>${sm.students}</b>students</div><div class="kpi"><b>${(total / sm.students).toFixed(1)}</b>average score out of ${N}</div>
          <div class="kpi"><b>${badges}</b>badges earned (7 or 8)</div><div class="kpi"><b>Q${worstQ + 1}</b>most missed question</div></div>
        <h4>Correct answers by question</h4>
        <div class="bars">${sm.correct.map((c, i) => {
          const pc = Math.round(c / sm.students * 100);
          return `<div class="brow dash${i === worstQ ? ' worst' : ''}"><span class="nm">Q${i + 1} <small>Lesson ${S.quiz[i].lesson + 1}</small></span><span class="bar"><i style="width:${pc}%"></i></span><b>${pc}%</b></div>`;
        }).join('')}</div>
        <p class="lead">Next step: reteach lesson ${S.quiz[worstQ].lesson + 1}, “${S.lessons[S.quiz[worstQ].lesson].title}”. Q${worstQ + 1} asked: ${esc(S.quiz[worstQ].q)}</p>
        <h4>Scores across the class</h4>
        <div class="bars">${[8, 7, 6, 5, 4, 3, 2, 1, 0].filter(k => sm.scores[k]).map(k =>
          `<div class="brow dash"><span class="nm">${k} out of ${N}</span><span class="bar"><i style="width:${sm.scores[k] / sm.students * 100 * 2.5}%"></i></span><b>${sm.scores[k]}</b></div>`).join('')}</div>
      </section>

      <section class="tsec noprint" id="t-proj"><h3>Projector mode</h3>
        <p>Makes all text and buttons bigger for a projector or smartboard. A clicker's Page Down and Page Up keys move to the next and previous screen.</p>
        <button class="main" id="t-projbtn" aria-pressed="${st.proj}">${st.proj ? 'Turn projector mode off' : 'Turn projector mode on'}</button></section>

      <section class="tsec noprint"><h3>Notes</h3><ul class="goals">${T.notes.map(n => `<li>${n}</li>`).join('')}</ul></section>
    </div></section>`;
  }
  function setProj() {
    document.documentElement.classList.toggle('proj', st.proj);
    $('#projx').hidden = !st.proj;
    const b = $('#t-projbtn');
    if (b) { b.textContent = st.proj ? 'Turn projector mode off' : 'Turn projector mode on'; b.setAttribute('aria-pressed', st.proj); }
  }

  /* ---------- events ---------- */
  document.addEventListener('click', e => {
    const t = e.target.closest('button, a');
    if (!t) return;
    if (t.dataset.v) { const bar = t.closest('.voice'); t.dataset.v === 'play' ? voicePlay(bar) : voicePause(bar); return; }
    if (t.id === 'mute') { st.muted = !st.muted; voiceStop(); setMute(); return; }
    if (t.id === 'projx' || t.id === 't-projbtn') { st.proj = !st.proj; setProj(); return; }
    if (t.dataset.jump !== undefined) { e.preventDefault(); const s = $(t.getAttribute('href')); if (s) s.scrollIntoView({ behavior: 'smooth' }); return; }
    if (t.dataset.go) { go(t.dataset.go); return; }
    if (t.dataset.pred) {
      st.pred = +t.dataset.pred;
      $$('[data-pred]').forEach(b => { b.classList.toggle('picked', b === t); b.setAttribute('aria-pressed', b === t); });
      $('#pfb').textContent = `You chose “${S.predict.options[st.pred]}”. Let's find out!`;
      $('#next').disabled = false;
      return;
    }
    if (t.closest('.check') && t.classList.contains('opt')) { answerCheck(t); return; }
    const q = S.quiz[st.qi];
    if (t.dataset.q) {
      const i = +t.dataset.q; st.qa[st.qi] = { pick: i, ok: i === q.answer }; sfx(i === q.answer ? 'ok' : 'bad'); paintQ();
      if (i === q.answer) confetti($(`[data-q="${i}"]`, app));
      return;
    }
    if (t.dataset.ord) { st.qord.push(t.dataset.ord); sfx('click'); paintQ(); return; }
    const act = t.dataset.act;
    if (act === 'qundo') { st.qord.pop(); paintQ(); }
    if (act === 'qclear') { st.qord = []; paintQ(); }
    if (act === 'qcheck') { const ok = st.qord.join() === q.items.join(); st.qa[st.qi] = { seq: st.qord.slice(), ok }; sfx(ok ? 'ok' : 'bad'); paintQ(); if (ok) confetti($('.slots', app)); }
    if (act === 'qnext') { if (st.qi < N - 1) { st.qi++; st.qord = []; st.qshuf = null; quiz(); window.scrollTo(0, 0); } else finishQuiz(); }
    if (act === 'qrestart') { resetQuiz(); quiz(); }
    if (act === 'toquiz') { resetQuiz(); go('quiz'); }
    if (act === 'replay') {
      const ls = t.dataset.ls.split(',').map(Number);
      ls.forEach(l => delete st.checks[l]);
      resetQuiz();
      st.replay = ls;
      go('lesson-' + (ls[0] + 1));
    }
    if (t.id === 't-ans') { const on = $('#sheet').classList.toggle('show'); t.setAttribute('aria-pressed', on); t.textContent = on ? 'Hide answers' : 'Show answers'; }
    if (t.id === 't-print') { try { window.print(); } catch (err) { $('#t-pnote').textContent = 'Printing is blocked here. Open the site in its own tab, then press Ctrl+P (or Cmd+P on a Mac).'; } }
  });
  // clickers send Page Down / Page Up
  document.addEventListener('keydown', e => {
    if (!['PageDown', 'PageUp'].includes(e.key) || e.target.matches('input, select, textarea')) return;
    const b = $(e.key === 'PageDown' ? '#next' : '#back');
    if (b && !b.disabled) { e.preventDefault(); b.click(); }
  });
  addEventListener('hashchange', route);

  /* ---------- start ---------- */
  if (A.bg) document.body.style.backgroundImage = A.bg();
  if (A.logo) $('#brand-logo').innerHTML = A.logo();
  if (S.safety) $('.top').insertAdjacentHTML('afterend', `<p class="safety" role="note">${S.safety}</p>`);
  window.KIT = { sfx, go, state: () => st, confetti };
  function boot(d) {
    if (d && typeof d === 'object' && d.checks) Object.assign(st, d);
    setMute(); setProj(); route();
  }
  if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data);
})();
