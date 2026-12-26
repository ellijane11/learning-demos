/* Geometry Studio: triangle lab, area builder, Pythagoras and missions. kit.js calls render() and stop(). */
(() => {
  const S = window.SITE, A = window.ART;
  const $ = (s, r = document) => r.querySelector(s);
  const kit = () => window.KIT || { sfx() {} };
  const tabs = [['tri', 'Triangle lab'], ['area', 'Area builder'], ['pyth', 'Pythagoras'], ['missions', 'Missions']];
  const L = ['A', 'B', 'C'], COL = A.COL, INK = '#1d2433';
  const TRIPLES = ['3,4', '6,8', '5,12', '9,12'];
  let st, ex, sec, drag = null;

  function render(app, h, state) {
    st = state;
    ex = st.ex = Object.assign({ tab: 'tri', seen: [], v: [[120, 340], [480, 340], [260, 110]], torn: false, rights: false,
      mode: 'rect', w: 6, h: 4, t: 2, pa: 3, pb: 4, triples: [], mi: 0, gw: 2, gtried: [2], mdone: [], mwrong: {}, mhint: {} }, st.ex || {});
    app.innerHTML = `<section class="band"><div class="wrap">
      <p class="tag">${S.exploreLabel}</p>
      <h2 tabindex="-1">The geometry studio</h2>
      <p>Drag, build and measure, then solve the missions. <span id="x-seen"></span></p>
      <div class="tabs scroll" role="tablist" aria-label="Studio areas">${tabs.map(([k, l]) => `<button role="tab" data-tab="${k}" aria-selected="${ex.tab === k}">${l}</button>`).join('')}</div>
      <div id="xp" role="tabpanel"></div>
      <div class="navrow"><button data-go="lesson-${S.lessons.length}" id="back">Back</button><button class="main" data-act="toquiz" id="next">I'm ready for the quiz</button></div>
    </div></section>`;
    sec = app.firstElementChild;
    sec.addEventListener('click', click);
    sec.addEventListener('input', input);
    sec.addEventListener('submit', submit);
    sec.addEventListener('pointerdown', down);
    sec.addEventListener('keydown', key);
    show();
  }
  function stop() { drag = null; }
  function show() {
    if (!ex.seen.includes(ex.tab)) ex.seen.push(ex.tab);
    sec.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === ex.tab));
    $('#x-seen', sec).textContent = `You have tried ${ex.seen.length} of 4 and solved ${ex.mdone.length} of ${S.missions.length} missions.`;
    ({ tri, area, pyth, missions })[ex.tab]($('#xp', sec));
  }

  /* ---------- triangle lab ---------- */
  function angles() {
    const [P, Q, R] = ex.v;
    const raw = [A.angAt(P, Q, R), A.angAt(Q, R, P), A.angAt(R, P, Q)];
    const area2 = Math.abs((Q[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Q[1] - P[1]));
    const a = Math.round(raw[0]), b = Math.round(raw[1]);
    return { raw, shown: [a, b, 180 - a - b], flat: area2 < 400 };
  }
  function sides() { const [P, Q, R] = ex.v, d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) / 20; return [d(Q, R), d(R, P), d(P, Q)]; }
  function tornTf(i, raw, startNow) {
    const s = 180 + raw.slice(0, i).reduce((x, y) => x + y, 0);
    const r = s + 360 * Math.round((startNow - s) / 360);
    return `translate(300px,490px) rotate(${r.toFixed(2)}deg)`;
  }
  function triG() {
    const { raw, shown, flat } = angles(), v = ex.v;
    const wedges = v.map((P, i) => {
      const Q = v[(i + 1) % 3], R = v[(i + 2) % 3], s0 = A.startAt(P, Q, R);
      const tf = ex.torn ? tornTf(i, raw, s0) : `translate(${P[0]}px,${P[1]}px) rotate(${s0.toFixed(2)}deg)`;
      return `<path class="wedge" data-w="${i}" data-s="${s0.toFixed(2)}" d="${A.wedge(40, raw[i])}" fill="${COL[i]}" fill-opacity=".8" style="transform:${tf}"/>`;
    }).join('');
    const labels = v.map((P, i) => {
      const Q = v[(i + 1) % 3], R = v[(i + 2) % 3], m = [(Q[0] + R[0]) / 2 - P[0], (Q[1] + R[1]) / 2 - P[1]], n = Math.hypot(...m) || 1;
      const x = P[0] + m[0] / n * 62, y = P[1] + m[1] / n * 62;
      const right = shown[i] === 90 ? (() => {
        const u = [(Q[0] - P[0]), (Q[1] - P[1])], w = [(R[0] - P[0]), (R[1] - P[1])], nu = Math.hypot(...u), nw = Math.hypot(...w), k = 16;
        const a1 = [P[0] + u[0] / nu * k, P[1] + u[1] / nu * k], a2 = [P[0] + w[0] / nw * k, P[1] + w[1] / nw * k], c = [a1[0] + w[0] / nw * k, a1[1] + w[1] / nw * k];
        return `<polyline points="${a1.join(',')} ${c.join(',')} ${a2.join(',')}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
      })() : '';
      return `${right}<text x="${x}" y="${y + 6}" text-anchor="middle" font-size="18" font-weight="800" fill="${COL[i]}" font-family="Lexend,sans-serif" stroke="#fff" stroke-width="4" paint-order="stroke">${flat ? '' : shown[i] + '°'}</text>`;
    }).join('');
    const handles = v.map((P, i) => `<g class="vh" data-v="${i}" role="slider" tabindex="0" aria-label="Corner ${L[i]}" aria-valuetext="Angle ${shown[i]} degrees. Use the arrow keys to move this corner." aria-valuenow="${shown[i]}" aria-valuemin="0" aria-valuemax="180">
      <circle cx="${P[0]}" cy="${P[1]}" r="22" fill="transparent"/><circle cx="${P[0]}" cy="${P[1]}" r="11" fill="#fff" stroke="${COL[i]}" stroke-width="4"/>
      <text x="${P[0] + (P[0] < 300 ? -22 : 22)}" y="${P[1] + (P[1] > 250 ? 28 : -16)}" text-anchor="middle" font-size="16" font-weight="800" fill="${INK}" font-family="Lexend,sans-serif">${L[i]}</text></g>`).join('');
    return `<polygon points="${v.map(p => p.join(',')).join(' ')}" fill="#ffffffcc" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      ${wedges}${labels}
      <line x1="160" x2="440" y1="490" y2="490" stroke="${INK}" stroke-width="3" opacity="${ex.torn ? 1 : .25}"/>
      <text x="300" y="514" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}" font-family="Lexend,sans-serif" opacity="${ex.torn ? 1 : 0}">${flat ? '' : `${shown.join('° + ')}° = 180°, a straight line`}</text>${handles}`;
  }
  function triInfo() {
    const { shown, flat } = angles(), s = sides();
    if (flat) return { sum: 'The corners are in a line, so this is not a triangle any more.', kind: '', cap: 'Drag a corner away from the line.' };
    const rt = shown.filter(a => a === 90).length, ob = shown.some(a => a > 90);
    const eq = (x, y) => Math.abs(x - y) / Math.max(x, y) < .025;
    const sk = eq(s[0], s[1]) && eq(s[1], s[2]) ? 'equilateral' : eq(s[0], s[1]) || eq(s[1], s[2]) || eq(s[0], s[2]) ? 'isosceles' : 'scalene';
    const kind = `${rt ? 'Right-angled' : ob ? 'Obtuse' : 'Acute'}, ${sk}`;
    let cap = 'Drag any corner. However you change the triangle, the three angles still add up to 180°.';
    if (rt) cap = 'That is one right angle. Try to make a second one, and watch the third angle shrink towards 0°.';
    if (ob) cap = 'One angle is obtuse, more than 90°, so the other two must share less than 90°.';
    return { sum: `${shown[0]}° + ${shown[1]}° + ${shown[2]}° = <b>180°</b>`, kind, cap };
  }
  function tri(box) {
    const inf = triInfo();
    box.innerHTML = `<div class="trigrid">
      <div class="panel canvas">
        <svg viewBox="0 0 600 520" class="trisvg" id="t-svg" role="group" aria-label="Triangle lab. Drag the three corners.">
          <rect width="600" height="520" rx="16" fill="#f7f8fc"/>${A.grid(600, 520, 20, '#e3e8f3')}<g id="t-g">${triG()}</g></svg>
      </div>
      <div class="panel">
        <h3>Angles</h3>
        <p class="anglesum" id="t-sum" aria-live="polite">${inf.sum}</p>
        <p class="kind" id="t-kind">${inf.kind}</p>
        <p class="cap" id="t-cap">${inf.cap}</p>
        <div class="row"><button class="main" id="t-tear">${ex.torn ? 'Put the corners back' : 'Tear off the corners'}</button><button id="t-reset">Reset</button></div>
        <h3>Shortcuts</h3>
        <div class="row"><button data-preset="right">Right-angled</button><button data-preset="equi">Equilateral</button><button data-preset="obtuse">Obtuse</button></div>
      </div></div>`;
  }
  function redrawTri() {
    const g = $('#t-g', sec);
    if (!g) return;
    g.innerHTML = triG();
    const inf = triInfo();
    $('#t-sum', sec).innerHTML = inf.sum; $('#t-kind', sec).textContent = inf.kind; $('#t-cap', sec).textContent = inf.cap;
  }

  /* ---------- area builder ---------- */
  const U = 34, OX = 24, OY = 24 + 9 * U;
  const P = (x, y) => `${OX + x * U},${OY - y * U}`;
  function areaG() {
    const { w, h, t } = ex;
    if (ex.mode === 'rect') {
      return `<rect x="${OX}" y="${OY - h * U}" width="${w * U}" height="${h * U}" fill="${COL[1]}" fill-opacity=".28" stroke="${COL[1]}" stroke-width="3.5"/>
        <g class="dh" data-h="rect" role="slider" tabindex="0" aria-label="Top corner. Width ${w}, height ${h}. Use arrow keys." aria-valuenow="${w * h}"><circle cx="${OX + w * U}" cy="${OY - h * U}" r="22" fill="transparent"/><circle cx="${OX + w * U}" cy="${OY - h * U}" r="11" fill="#fff" stroke="${COL[1]}" stroke-width="4"/></g>
        <text x="${OX + w * U / 2}" y="${OY + 24}" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}" font-family="Lexend,sans-serif">${w}</text>
        <text x="${OX + w * U + 18}" y="${OY - h * U / 2 + 5}" font-size="15" font-weight="700" fill="${INK}" font-family="Lexend,sans-serif">${h}</text>`;
    }
    return `<rect x="${OX}" y="${OY - h * U}" width="${w * U}" height="${h * U}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="7 6" opacity=".5"/>
      <polygon points="${P(0, 0)} ${P(w, 0)} ${P(t, h)}" fill="${COL[0]}" fill-opacity=".3" stroke="${COL[0]}" stroke-width="3.5" stroke-linejoin="round"/>
      <line x1="${OX + t * U}" y1="${OY - h * U}" x2="${OX + t * U}" y2="${OY}" stroke="${INK}" stroke-width="2" stroke-dasharray="5 5"/>
      <g class="dh" data-h="apex" role="slider" tabindex="0" aria-label="Top corner of the triangle. Height ${h}. Use arrow keys to slide it." aria-valuenow="${t}"><circle cx="${OX + t * U}" cy="${OY - h * U}" r="22" fill="transparent"/><circle cx="${OX + t * U}" cy="${OY - h * U}" r="11" fill="#fff" stroke="${COL[0]}" stroke-width="4"/></g>
      <g class="dh" data-h="base" role="slider" tabindex="0" aria-label="Right end of the base. Base ${w}. Use arrow keys." aria-valuenow="${w}"><circle cx="${OX + w * U}" cy="${OY}" r="22" fill="transparent"/><circle cx="${OX + w * U}" cy="${OY}" r="11" fill="#fff" stroke="${COL[0]}" stroke-width="4"/></g>
      <text x="${OX + w * U / 2}" y="${OY + 24}" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}" font-family="Lexend,sans-serif">base ${w}</text>
      <text x="${OX + t * U + 8}" y="${OY - h * U / 2}" font-size="15" font-weight="700" fill="${INK}" font-family="Lexend,sans-serif">height ${h}</text>`;
  }
  function areaText() {
    const { w, h } = ex;
    return ex.mode === 'rect' ? `Area = ${w} × ${h} = <b>${w * h} squares</b>. Perimeter = ${w} + ${h} + ${w} + ${h} = ${2 * (w + h)}.`
      : `Area = ½ × ${w} × ${h} = <b>${w * h / 2} squares</b>, exactly half of the ${w} × ${h} rectangle.`;
  }
  function area(box) {
    box.innerHTML = `<div class="trigrid">
      <div class="panel canvas"><svg viewBox="0 0 480 360" class="areasvg" id="a-svg" role="group" aria-label="Area builder grid">
        <rect width="480" height="360" rx="16" fill="#f7f8fc"/><g transform="translate(${OX} ${OY - 9 * U})">${A.grid(12 * U, 9 * U, U, '#cfd7ea')}</g><g id="a-g">${areaG()}</g></svg></div>
      <div class="panel">
        <div class="seg" role="group" aria-label="Shape"><button data-mode="rect" aria-pressed="${ex.mode === 'rect'}">Rectangle</button><button data-mode="tri" aria-pressed="${ex.mode === 'tri'}">Triangle</button></div>
        <p class="anglesum" id="a-out" aria-live="polite">${areaText()}</p>
        <div class="rng"><label for="a-w">${ex.mode === 'rect' ? 'Width' : 'Base'}: <b id="a-wv">${ex.w}</b></label><input type="range" id="a-w" min="1" max="12" value="${ex.w}"></div>
        <div class="rng"><label for="a-h">Height: <b id="a-hv">${ex.h}</b></label><input type="range" id="a-h" min="1" max="9" value="${ex.h}"></div>
        ${ex.mode === 'tri' ? `<div class="rng"><label for="a-t">Slide the top corner: <b id="a-tv">${ex.t}</b></label><input type="range" id="a-t" min="0" max="${ex.w}" value="${ex.t}"></div>` : ''}
        <p class="cap">${ex.mode === 'rect' ? 'Drag the top corner, or use the sliders. Count the squares to check.' : 'Slide the top corner sideways. The area stays the same, because the base and the height do not change.'}</p>
      </div></div>`;
  }
  function redrawArea() {
    const g = $('#a-g', sec);
    if (!g) return;
    g.innerHTML = areaG();
    $('#a-out', sec).innerHTML = areaText();
    [['w', 'a-w'], ['h', 'a-h'], ['t', 'a-t']].forEach(([k, id]) => { const i = $('#' + id, sec); if (i) { i.value = ex[k]; if (k === 'w' && $('#a-t', sec)) $('#a-t', sec).max = ex.w; $('#' + id + 'v', sec).textContent = ex[k]; } });
  }

  /* ---------- Pythagoras ---------- */
  function pyth(box) {
    const a = ex.pa, b = ex.pb, c2 = a * a + b * b, c = Math.sqrt(c2), whole = Number.isInteger(c);
    const key = [Math.min(a, b), Math.max(a, b)].join(',');
    if (whole && TRIPLES.includes(key) && !ex.triples.includes(key)) { ex.triples.push(key); kit().sfx('ok'); }
    box.innerHTML = `<div class="trigrid">
      <div class="panel canvas">${A.pyth(a, b)}</div>
      <div class="panel">
        <div class="rng"><label for="p-a">Short side a: <b>${a}</b></label><input type="range" id="p-a" min="1" max="12" value="${a}"></div>
        <div class="rng"><label for="p-b">Short side b: <b>${b}</b></label><input type="range" id="p-b" min="1" max="12" value="${b}"></div>
        <p class="eq" aria-live="polite"><span style="color:${COL[0]}">${a}²</span> + <span style="color:${COL[1]}">${b}²</span> = <span style="color:${COL[2]}">c²</span><br>
          ${a * a} + ${b * b} = <b>${c2}</b><br>c = √${c2} = <b>${whole ? c : c.toFixed(2)}</b></p>
        <p class="cap">The orange and blue squares together cover exactly the same area as the green square.</p>
        <h3>Whole-number triangles</h3>
        <p>Some right-angled triangles have three whole-number sides. There are ${TRIPLES.length} with short sides up to 12. Can you find them all?</p>
        <div class="chips">${TRIPLES.map(t => ex.triples.includes(t) ? `<span class="chip on">${t.replace(',', ', ')}, ${Math.hypot(...t.split(',').map(Number))}</span>` : '<span class="chip">?</span>').join('')}</div>
      </div></div>`;
  }

  /* ---------- missions ---------- */
  function missions(box) {
    const m = S.missions[ex.mi], done = ex.mdone.includes(m.id);
    let body;
    if (m.id === 'garden') {
      const w = ex.gw, l = 12 - w, best = Math.max(...ex.gtried.map(x => x * (12 - x)));
      body = `<div class="trigrid">
        <div class="panel canvas">${A.garden(w, l)}</div>
        <div class="panel">
          <div class="rng"><label for="g-w">Width: <b>${w} m</b>, so the length is ${l} m</label><input type="range" id="g-w" min="1" max="11" value="${w}"></div>
          <p class="anglesum">Fence: ${w} + ${l} + ${w} + ${l} = 24 m. Area: ${w} × ${l} = <b>${w * l} m²</b></p>
          <h3>Areas you have tried</h3>
          <div class="bars">${[...Array(11)].map((_, i) => i + 1).filter(x => ex.gtried.includes(x)).map(x => `<div class="brow${x === w ? ' on' : ''}"><span class="nm">${x} × ${12 - x}</span><span class="bar"><i style="width:${x * (12 - x) / 36 * 100}%"></i></span><b>${x * (12 - x)}</b></div>`).join('')}</div>
          <p class="fb${done ? ' good' : ''}" aria-live="polite">${done ? '<b>Mission complete!</b> 6 m × 6 m gives 36 m², the most. For a fixed perimeter, a square encloses the largest area.' : `Best so far: ${best} m². Keep trying widths.`}</p>
        </div></div>`;
    } else {
      const wrong = ex.mwrong[m.id] || 0;
      body = `<div class="trigrid">
        <div class="panel canvas">${A[m.art]()}</div>
        <div class="panel">
          <p class="lead">${m.d}</p>
          ${done ? `<p class="fb good"><b>Correct: ${m.ans} ${m.unit}.</b> ${m.why}</p>` : `<form class="row mform" data-m="${m.id}"><label for="m-in">Answer</label><input id="m-in" type="number" step="any" inputmode="decimal"><span>${m.unit}</span><button class="main" type="submit">Check</button></form>
          <p class="fb${wrong ? ' try' : ''}" aria-live="polite">${wrong ? '<b>Not quite.</b> Check your working and try again.' : ''}</p>
          <button data-hint="${m.id}" aria-expanded="${!!ex.mhint[m.id]}">${ex.mhint[m.id] ? 'Hide the hint' : 'Show a hint'}</button>${ex.mhint[m.id] ? `<p class="hintp">${m.hint}</p>` : ''}`}
        </div></div>`;
    }
    box.innerHTML = `<ol class="mlist row">${S.missions.map((x, i) => `<li><button data-mi="${i}" aria-pressed="${ex.mi === i}" class="${ex.mdone.includes(x.id) ? 'done' : ''}"><span class="mn">${ex.mdone.includes(x.id) ? '✓' : i + 1}</span>${x.t}</button></li>`).join('')}</ol>
      <h3>${m.t}</h3>${m.id === 'garden' ? `<p class="lead">${m.d}</p>` : ''}${body}
      ${done && ex.mi < S.missions.length - 1 ? `<button class="main" data-mi="${ex.mi + 1}">Next mission</button>` : ''}`;
  }

  /* ---------- dragging corners and handles ---------- */
  function toSvg(svg, e) { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); }
  function down(e) {
    const h = e.target.closest('[data-v], [data-h]');
    if (!h) return;
    const svg = h.ownerSVGElement;
    e.preventDefault();
    drag = { svg, v: h.dataset.v, h: h.dataset.h, id: e.pointerId };
    svg.setPointerCapture(e.pointerId);
    svg.addEventListener('pointermove', move);
    svg.addEventListener('pointerup', up);
    svg.addEventListener('pointercancel', up);
  }
  function move(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const p = toSvg(drag.svg, e);
    if (drag.v !== undefined) {
      const x = Math.max(20, Math.min(580, Math.round(p.x / 10) * 10)), y = Math.max(20, Math.min(400, Math.round(p.y / 10) * 10));
      const o = ex.v[drag.v];
      if (o[0] !== x || o[1] !== y) { ex.v[drag.v] = [x, y]; redrawTri(); }
    } else {
      const gx = Math.round((p.x - OX) / U), gy = Math.round((OY - p.y) / U);
      const c = (v, a, b) => Math.max(a, Math.min(b, v));
      const before = [ex.w, ex.h, ex.t].join();
      if (drag.h === 'rect') { ex.w = c(gx, 1, 12); ex.h = c(gy, 1, 9); }
      if (drag.h === 'base') { ex.w = c(gx, 1, 12); ex.t = Math.min(ex.t, ex.w); }
      if (drag.h === 'apex') { ex.t = c(gx, 0, ex.w); ex.h = c(gy, 1, 9); }
      if (before !== [ex.w, ex.h, ex.t].join()) { kit().sfx('step'); redrawArea(); }
    }
  }
  function up() {
    if (!drag) return;
    drag.svg.removeEventListener('pointermove', move); drag.svg.removeEventListener('pointerup', up); drag.svg.removeEventListener('pointercancel', up);
    const v = drag.v, h = drag.h;
    drag = null;
    const el = sec.querySelector(v !== undefined ? `[data-v="${v}"]` : `[data-h="${h}"]`);
    if (el) el.focus({ preventScroll: true });
  }
  function key(e) {
    const ks = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    const h = e.target.closest('[data-v], [data-h]');
    if (!ks || !h) return;
    e.preventDefault();
    if (h.dataset.v !== undefined) {
      const i = +h.dataset.v, s = e.shiftKey ? 40 : 10, o = ex.v[i];
      ex.v[i] = [Math.max(20, Math.min(580, o[0] + ks[0] * s)), Math.max(20, Math.min(400, o[1] + ks[1] * s))];
      redrawTri();
      sec.querySelector(`[data-v="${i}"]`).focus();
    } else {
      const k = h.dataset.h, c = (v, a, b) => Math.max(a, Math.min(b, v));
      if (k === 'rect') { ex.w = c(ex.w + ks[0], 1, 12); ex.h = c(ex.h - ks[1], 1, 9); }
      if (k === 'base') { ex.w = c(ex.w + ks[0], 1, 12); ex.t = Math.min(ex.t, ex.w); }
      if (k === 'apex') { ex.t = c(ex.t + ks[0], 0, ex.w); ex.h = c(ex.h - ks[1], 1, 9); }
      redrawArea();
      sec.querySelector(`[data-h="${k}"]`).focus();
    }
  }

  /* ---------- clicks, sliders and answers ---------- */
  const PRESET = { right: [[140, 360], [440, 360], [140, 140]], equi: [[160, 360], [440, 360], [300, 118]], obtuse: [[80, 360], [500, 360], [160, 260]] };
  function click(e) {
    const t = e.target.closest('button');
    if (!t) return;
    const d = t.dataset;
    if (d.tab) { ex.tab = d.tab; kit().sfx('click'); show(); return; }
    if (t.id === 't-tear') {
      ex.torn = !ex.torn;
      const { raw } = angles();
      sec.querySelectorAll('.wedge').forEach(w => {
        const i = +w.dataset.w, P = ex.v[i];
        w.style.transform = ex.torn ? tornTf(i, raw, +w.dataset.s) : `translate(${P[0]}px,${P[1]}px) rotate(${w.dataset.s}deg)`;
      });
      const ln = sec.querySelector('#t-g line'), tx = sec.querySelector('#t-g > text:last-of-type');
      if (ln) ln.setAttribute('opacity', ex.torn ? 1 : .25);
      sec.querySelectorAll('#t-g > text').forEach(x => { if (/straight line/.test(x.textContent)) x.setAttribute('opacity', ex.torn ? 1 : 0); });
      t.textContent = ex.torn ? 'Put the corners back' : 'Tear off the corners';
      kit().sfx(ex.torn ? 'win' : 'click');
      return;
    }
    if (t.id === 't-reset') { ex.v = [[120, 340], [480, 340], [260, 110]]; ex.torn = false; show(); return; }
    if (d.preset) { ex.v = PRESET[d.preset].map(p => p.slice()); kit().sfx('click'); redrawTri(); return; }
    if (d.mode) { ex.mode = d.mode; ex.t = Math.min(ex.t, ex.w); kit().sfx('click'); show(); return; }
    if (d.mi !== undefined) { ex.mi = +d.mi; kit().sfx('click'); show(); return; }
    if (d.hint) { ex.mhint[d.hint] = !ex.mhint[d.hint]; show(); }
  }
  function input(e) {
    const id = e.target.id, v = +e.target.value;
    if (id === 'a-w') { ex.w = v; ex.t = Math.min(ex.t, v); redrawArea(); }
    if (id === 'a-h') { ex.h = v; redrawArea(); }
    if (id === 'a-t') { ex.t = v; redrawArea(); }
    if (id === 'p-a' || id === 'p-b') { ex[id === 'p-a' ? 'pa' : 'pb'] = v; show(); const s = $('#' + id, sec); if (s) s.focus(); }
    if (id === 'g-w') {
      ex.gw = v;
      if (!ex.gtried.includes(v)) ex.gtried.push(v);
      if (v === 6 && !ex.mdone.includes('garden')) { ex.mdone.push('garden'); kit().sfx('win'); }
      show(); const s = $('#g-w', sec); if (s) s.focus();
    }
  }
  function submit(e) {
    e.preventDefault();
    const f = e.target.closest('.mform');
    if (!f) return;
    const m = S.missions.find(x => x.id === f.dataset.m), v = parseFloat($('#m-in', sec).value);
    if (Number.isNaN(v)) return;
    if (Math.abs(v - m.ans) < .01) { ex.mdone.push(m.id); kit().sfx('win'); }
    else { ex.mwrong[m.id] = (ex.mwrong[m.id] || 0) + 1; kit().sfx('bad'); }
    show();
  }

  window.EXPLORE = { ids: [], render, stop };

  /* automated test hook */
  window.TESTX = async (d, sleep) => {
    const c = s => d.querySelector(s).dispatchEvent(new MouseEvent('click', { bubbles: true }));
    const out = [];
    c('[data-tab=tri]'); await sleep(30);
    c('[data-preset=right]'); await sleep(5);
    out.push('right: ' + d.querySelector('#t-kind').textContent + ' / ' + d.querySelector('#t-sum').textContent);
    c('[data-preset=equi]'); await sleep(5);
    out.push('equi: ' + d.querySelector('#t-kind').textContent);
    d.querySelector('[data-v="2"]').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true })); await sleep(5);
    out.push('after key: ' + d.querySelector('#t-sum').textContent);
    c('#t-tear'); await sleep(5);
    out.push('torn wedge ' + /translate\(300px, ?490px\)/.test(d.querySelector('.wedge').style.transform));
    c('[data-tab=area]'); await sleep(20);
    const setR = async (id, v) => { const i = d.querySelector('#' + id); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); await sleep(5); };
    await setR('a-w', 7); await setR('a-h', 4);
    out.push('rect: ' + d.querySelector('#a-out b').textContent);
    c('[data-mode=tri]'); await sleep(5); await setR('a-w', 10); await setR('a-h', 6);
    const t1 = d.querySelector('#a-out b').textContent; await setR('a-t', 9);
    out.push('tri: ' + t1 + ' then ' + d.querySelector('#a-out b').textContent);
    c('[data-tab=pyth]'); await sleep(20);
    await setR('p-a', 3); await setR('p-b', 4);
    out.push('pyth 3,4 -> ' + d.querySelector('.eq b:last-child').textContent);
    await setR('p-a', 6); await setR('p-b', 8); await setR('p-a', 5); await setR('p-b', 12); await setR('p-a', 9);
    out.push('triples ' + ex.triples.length);
    c('[data-tab=missions]'); await sleep(20);
    for (const w of [3, 8, 6]) await setR('g-w', w);
    for (let i = 1; i < S.missions.length; i++) {
      c(`[data-mi="${i}"]`); await sleep(5);
      d.querySelector('#m-in').value = 1; d.querySelector('.mform').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); await sleep(5);
      d.querySelector('#m-in').value = S.missions[i].ans; d.querySelector('.mform').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); await sleep(5);
    }
    out.push('missions ' + ex.mdone.length + '/' + S.missions.length);
    return out.join('; ');
  };
})();
