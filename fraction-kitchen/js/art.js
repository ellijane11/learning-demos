/* Fraction Kitchen artwork, drawn as SVG strings. Light comes from the upper left. */
(() => {
  const S = window.SITE;
  const { PI, cos, sin } = Math;
  const F = 'font-family="Baloo 2,Lexend,system-ui,sans-serif"';
  let n = 0;
  const nid = () => 'k' + (++n);

  /* ---------- pizza: d equal slices; slices in sel are full colour, the rest are dimmed ---------- */
  function pizzaG(d, sel = [], o = {}) {
    const r = 100, out = [];
    const pep = (cx, cy, s = 1) => `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${9 * s}" fill="#c8402c"/><circle cx="${(cx - 2.5 * s).toFixed(1)}" cy="${(cy - 2.5 * s).toFixed(1)}" r="${3 * s}" fill="#e2664d"/>`;
    for (let i = 0; i < d; i++) {
      const a0 = (-90 + i * 360 / d) * PI / 180, a1 = (-90 + (i + 1) * 360 / d) * PI / 180, mid = (a0 + a1) / 2;
      const on = sel.includes(i);
      const path = d === 1 ? `M0 ${-r}A${r} ${r} 0 1 1 0 ${r}A${r} ${r} 0 1 1 0 ${-r}Z`
        : `M0 0L${(r * cos(a0)).toFixed(2)} ${(r * sin(a0)).toFixed(2)}A${r} ${r} 0 ${360 / d > 180 ? 1 : 0} 1 ${(r * cos(a1)).toFixed(2)} ${(r * sin(a1)).toFixed(2)}Z`;
      const tops = d === 1 ? [[-40, -30], [35, -40], [0, 10], [-45, 45], [45, 40]].map(([x, y]) => pep(x, y)).join('')
        : d <= 6 ? pep(48 * cos(mid - .12), 48 * sin(mid - .12)) + pep(76 * cos(mid + .1), 76 * sin(mid + .1), .85)
          : pep(64 * cos(mid), 64 * sin(mid), d > 10 ? .7 : .85);
      const lift = on && o.lift ? 6 : 0;
      const attrs = o.click ? ` data-${o.click}="${i}" role="button" tabindex="0" aria-pressed="${on}" aria-label="Slice ${i + 1} of ${d}"` : '';
      out.push(`<g class="slice${on ? ' on' : ''}"${attrs} transform="translate(${(lift * cos(mid)).toFixed(1)} ${(lift * sin(mid)).toFixed(1)})">
        <path d="${path}" fill="#ffd36b" stroke="#d48a35" stroke-width="7" stroke-linejoin="round"/>${tops}
        ${on ? '' : `<path d="${path}" fill="#fffaf3" opacity=".62"/>`}</g>`);
    }
    return `<circle r="112" fill="#fff" stroke="#e8dccb" stroke-width="3"/><circle r="104" fill="#f3e8d8"/>${out.join('')}`;
  }
  const pizza = (d, sel, o = {}) => `<svg class="pizza" viewBox="-116 -116 232 232" role="img" aria-label="Pizza cut into ${d} equal slices, ${sel.length} coloured">${pizzaG(d, sel, o)}</svg>`;

  /* ---------- fraction strips ---------- */
  function strip(x, y, w, h, d, shade, col = '#e8432e', label = '') {
    let s = '';
    for (let i = 0; i < d; i++) s += `<rect x="${(x + i * w / d).toFixed(1)}" y="${y}" width="${(w / d).toFixed(1)}" height="${h}" fill="${i < shade ? (Array.isArray(col) ? col[i] : col) : '#fff'}" stroke="#7a4b2a" stroke-width="2"/>`;
    return s + (label ? `<text x="${x - 12}" y="${y + h / 2 + 7}" text-anchor="end" font-size="20" font-weight="700" fill="var(--ink)" ${F}>${label}</text>` : '');
  }
  const strips = () => `<svg viewBox="0 0 340 196" role="img" aria-label="Strips showing one half, two quarters and four eighths are the same length">
    ${strip(70, 10, 260, 36, 1, 0, '', '1')}${strip(70, 56, 260, 36, 2, 1, '#e8432e', '1/2')}${strip(70, 102, 260, 36, 4, 2, '#f2a33a', '2/4')}${strip(70, 148, 260, 36, 8, 4, '#1f7a8c', '4/8')}
    <path d="M200 6V190" stroke="var(--ink)" stroke-width="3" stroke-dasharray="6 6"/></svg>`;
  const adding = () => `<svg viewBox="0 0 340 176" role="img" aria-label="One quarter is two eighths; add one eighth to make three eighths">
    ${strip(120, 12, 210, 40, 8, 2, '#f2a33a', '1/4 = 2/8')}${strip(120, 68, 210, 40, 8, 1, '#1f7a8c', '+ 1/8')}
    ${strip(120, 124, 210, 40, 8, 3, ['#f2a33a', '#f2a33a', '#1f7a8c'], '= 3/8')}</svg>`;

  const pizzaPair = () => `<svg viewBox="0 0 340 214" role="img" aria-label="One slice of a pizza cut into three is bigger than one slice of a pizza cut into four">
    <g transform="translate(82 92) scale(.66)">${pizzaG(3, [0], { lift: 1 })}</g><g transform="translate(258 92) scale(.66)">${pizzaG(4, [0], { lift: 1 })}</g>
    <text x="170" y="104" text-anchor="middle" font-size="40" font-weight="800" fill="var(--acc)" ${F}>&gt;</text>
    <text x="82" y="200" text-anchor="middle" font-size="26" font-weight="800" fill="var(--ink)" ${F}>1/3</text>
    <text x="258" y="200" text-anchor="middle" font-size="26" font-weight="800" fill="var(--ink)" ${F}>1/4</text></svg>`;
  const quizPizza = () => pizza(8, [0, 1, 2, 3, 4]);

  /* ---------- measuring cup, jug and glass ---------- */
  function cup(x, y, frac, label) {
    const u = nid(), top = y, h = 90, lvl = top + h - h * Math.min(1, frac);
    return `<defs><clipPath id="c${u}"><path d="M${x - 40} ${top}L${x - 32} ${top + h}H${x + 32}L${x + 40} ${top}Z"/></clipPath></defs>
      <rect x="${x - 50}" y="${lvl}" width="100" height="${top + h - lvl}" fill="#fff4dc" clip-path="url(#c${u})"/>
      <path d="M${x - 40} ${top}L${x - 32} ${top + h}H${x + 32}L${x + 40} ${top}" fill="none" stroke="#1f7a8c" stroke-width="5" stroke-linejoin="round"/>
      <path d="M${x + 40} ${top + 18}h14a10 10 0 0 1 0 30h-12" fill="none" stroke="#1f7a8c" stroke-width="5"/>
      ${[1, 2].map(k => `<path d="M${x - 37 + k * 2} ${top + h - h * k / 3}h12" stroke="#1f7a8c" stroke-width="2"/>`).join('')}
      <text x="${x}" y="${top + h + 30}" text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)" ${F}>${label}</text>`;
  }
  const recipeCard = () => `<svg viewBox="0 0 340 236" role="img" aria-label="Two thirds of a cup of milk for 4 people becomes 1 cup for 6 people">
    <text x="70" y="26" text-anchor="middle" font-size="17" fill="var(--mut)" ${F}>For 4 people</text>
    <text x="268" y="26" text-anchor="middle" font-size="17" fill="var(--mut)" ${F}>For 6 people</text>
    ${cup(70, 46, 2 / 3, '2/3 cup')}${cup(268, 46, 1, '1 cup')}
    <path d="M132 100H198" stroke="var(--acc)" stroke-width="5"/><path d="M190 90L204 100L190 110" fill="none" stroke="var(--acc)" stroke-width="5"/>
    <text x="166" y="84" text-anchor="middle" font-size="22" font-weight="800" fill="var(--acc)" ${F}>× 3/2</text>
    <text x="170" y="226" text-anchor="middle" font-size="15" fill="var(--mut)" ${F}>Same multiplier for every ingredient</text></svg>`;

  function jug(frac, col, d) {
    const u = nid(), lvl = 150 - 112 * Math.min(1, frac);
    return `<svg class="jug" viewBox="0 0 130 160" role="img" aria-label="Jug filled to ${Math.round(frac * 100)} percent">
      <defs><clipPath id="j${u}"><path d="M22 38Q20 30 30 30H86Q96 30 94 38L100 150H16Z"/></clipPath></defs>
      <rect x="0" y="${lvl.toFixed(1)}" width="130" height="${(150 - lvl).toFixed(1)}" fill="${col}" clip-path="url(#j${u})" class="liquid"/>
      <path d="M22 38Q20 30 30 30H86Q96 30 94 38L100 150H16Z" fill="#ffffff55" stroke="#1d3c45" stroke-width="4" stroke-linejoin="round"/>
      <path d="M94 50Q122 54 118 86Q114 112 98 116" fill="none" stroke="#1d3c45" stroke-width="5"/><path d="M22 34L8 24" stroke="#1d3c45" stroke-width="4"/>
      ${Array.from({ length: d - 1 }, (_, k) => `<path d="M24 ${(150 - 112 * (k + 1) / d).toFixed(1)}h16" stroke="#1d3c45" stroke-width="2"/>`).join('')}</svg>`;
  }
  // glass with d equal bands; o.click makes each band a button; o.cols colours bands by part
  function glass(fill, d, o = {}) {
    const h = 200, top = 20, band = h / d;
    let s = '';
    for (let k = 0; k < d; k++) {
      const y = top + h - (k + 1) * band, on = k < fill;
      s += `<rect x="24" y="${y.toFixed(1)}" width="112" height="${band.toFixed(1)}" fill="${on ? (o.cols ? o.cols[k] : '#f2a33a') : '#ffffff00'}" style="--k:${k}"${o.click ? ` data-${o.click}="${k + 1}" role="button" tabindex="0" aria-label="Fill to ${k + 1} of ${d}"` : ''} class="band"/>`;
      if (k) s += `<path d="M24 ${(top + h - k * band).toFixed(1)}h22" stroke="#1d3c45" stroke-width="2"/>`;
    }
    return `<svg class="glass" viewBox="0 0 160 236" role="img" aria-label="Glass marked in ${d} equal parts, ${fill} filled">
      <rect x="24" y="${top}" width="112" height="${h}" rx="6" fill="#eaf7f8"/>${s}
      <path d="M20 14V${top + h}Q20 ${top + h + 10} 30 ${top + h + 10}H130Q140 ${top + h + 10} 140 ${top + h}V14" fill="none" stroke="#1d3c45" stroke-width="5"/></svg>`;
  }

  /* ---------- people ---------- */
  function chef(x, y) {
    return `<g transform="translate(${x} ${y})">
      <path d="M-48 0C-48-60-40-96 0-96S48-60 48 0Z" fill="#fff" stroke="#e3d6c6" stroke-width="3"/>
      <path d="M-28 0V-62H28V0Z" fill="#e8432e"/><path d="M-28-62Q0-52 28-62" fill="none" stroke="#c2361f" stroke-width="3"/>
      <circle cx="-14" cy="-80" r="4" fill="#d8cbb8"/><circle cx="14" cy="-80" r="4" fill="#d8cbb8"/>
      <path d="M44-60Q70-74 74-104" stroke="#fff" stroke-width="18" stroke-linecap="round"/><circle cx="74" cy="-108" r="10" fill="#b77a4f"/>
      <path d="M76-112L84-150" stroke="#8a5a36" stroke-width="6" stroke-linecap="round"/><ellipse cx="86" cy="-158" rx="10" ry="14" fill="#8a5a36"/>
      <circle cx="0" cy="-126" r="34" fill="#b77a4f"/>
      <circle cx="-12" cy="-130" r="4" fill="#2a1a14"/><circle cx="12" cy="-130" r="4" fill="#2a1a14"/>
      <path d="M-14-112Q0-100 14-112" fill="none" stroke="#2a1a14" stroke-width="4" stroke-linecap="round"/>
      <path d="M-14-117Q-7-122 0-117Q7-122 14-117" fill="#3a2418"/>
      <circle cx="-20" cy="-118" r="5" fill="#e88b6b" opacity=".6"/><circle cx="20" cy="-118" r="5" fill="#e88b6b" opacity=".6"/>
      <rect x="-30" y="-166" width="60" height="16" rx="4" fill="#fff" stroke="#e3d6c6" stroke-width="2"/>
      <circle cx="-20" cy="-176" r="18" fill="#fff"/><circle cx="2" cy="-186" r="22" fill="#fff"/><circle cx="22" cy="-176" r="17" fill="#fff"/></g>`;
  }
  const HAIR = {
    bun: c => `<path d="M-27-8C-28-36 28-36 27-8C22-24-22-24-27-8Z" fill="${c}"/><circle cy="-36" r="11" fill="${c}"/>`,
    short: c => `<path d="M-27-6C-30-38 30-38 27-6C20-22-10-26-27-6Z" fill="${c}"/>`,
    curly: c => [[-22, -16], [-14, -28], [0, -32], [14, -28], [22, -16], [-26, -2], [26, -2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${c}"/>`).join(''),
    bald: () => `<g fill="none" stroke="#1a1a1a" stroke-width="2.5"><circle cx="-9" cy="-6" r="7"/><circle cx="9" cy="-6" r="7"/><path d="M-2-6h4"/></g>`,
    pony: c => `<path d="M-27-6C-30-38 30-38 27-6C18-24-18-24-27-6Z" fill="${c}"/><ellipse cx="31" cy="4" rx="7" ry="16" fill="${c}"/>`,
    cap: () => `<path d="M-27-10C-26-36 26-36 27-10Z" fill="#e8432e"/><path d="M14-12H42Q40-6 27-6Z" fill="#c2361f"/>`
  };
  function face(c, happy) {
    return `<svg class="face" viewBox="-50 -50 100 100" role="img" aria-label="${c.name}, ${happy ? 'happy' : 'waiting'}">
      <circle r="48" fill="${happy ? '#fff1d6' : '#eef4f6'}"/>
      <path d="M-34 50C-34 26-18 18 0 18S34 26 34 50Z" fill="${c.top}"/>
      <circle cy="-6" r="26" fill="${c.skin}"/>
      ${c.style === 'bald' ? '' : HAIR[c.style](c.hair)}
      <circle cx="-9" cy="-6" r="3.2" fill="#1c120d"/><circle cx="9" cy="-6" r="3.2" fill="#1c120d"/>
      ${c.style === 'bald' ? HAIR.bald() : ''}
      ${happy ? '<path d="M-11 5Q0 17 11 5" fill="#7a2a1a" stroke="#1c120d" stroke-width="2.5" stroke-linecap="round"/><circle cx="-16" cy="4" r="4" fill="#ff8a7a" opacity=".55"/><circle cx="16" cy="4" r="4" fill="#ff8a7a" opacity=".55"/>'
        : '<path d="M-6 9Q0 6 6 9" fill="none" stroke="#1c120d" stroke-width="2.5" stroke-linecap="round"/>'}</svg>`;
  }

  /* ---------- kitchen scene ---------- */
  function hero() {
    const u = nid();
    let tiles = '';
    for (let x = 0; x < 600; x += 40) tiles += `<path d="M${x} 0V300" stroke="#fff" stroke-width="2"/>`;
    for (let y = 0; y < 300; y += 40) tiles += `<path d="M0 ${y}H600" stroke="#fff" stroke-width="2"/>`;
    return `<svg viewBox="0 0 600 440" role="img" aria-label="A smiling chef in a kitchen with a pizza and jugs of juice on the counter">
      <defs><linearGradient id="sk${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#d7f1ff"/></linearGradient>
      <linearGradient id="wd${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d99258"/><stop offset="1" stop-color="#b8723f"/></linearGradient></defs>
      <rect width="600" height="300" fill="#d6efe9"/>${tiles}
      <rect x="40" y="40" width="170" height="130" rx="10" fill="url(#sk${u})" stroke="#fff" stroke-width="10"/>
      <circle cx="170" cy="78" r="20" fill="#ffd36b"/><path d="M40 150Q90 120 140 150T210 140V170H40Z" fill="#7cc6a0"/>
      <path d="M125 40V170M40 105H210" stroke="#fff" stroke-width="8"/>
      <rect x="250" y="70" width="140" height="10" rx="3" fill="#b8723f"/>
      <rect x="262" y="36" width="28" height="34" rx="6" fill="#f2a33a"/><rect x="300" y="26" width="30" height="44" rx="6" fill="#e8432e"/><rect x="340" y="40" width="34" height="30" rx="6" fill="#1f7a8c"/>
      ${chef(450, 300)}
      <rect y="300" width="600" height="24" fill="url(#wd${u})"/><rect y="324" width="600" height="116" fill="#e8432e"/>
      ${[0, 150, 300, 450].map(x => `<rect x="${x + 10}" y="336" width="130" height="94" rx="8" fill="#ef5a43"/><rect x="${x + 62}" y="350" width="26" height="6" rx="3" fill="#fff3e0"/>`).join('')}
      <ellipse cx="215" cy="304" rx="104" ry="20" fill="#a55f30"/>
      <g transform="translate(215 292) scale(.86 .34)">${pizzaG(8, [0, 1, 2, 3, 4, 5, 6, 7])}</g>
      <g transform="translate(42 196) scale(.82)">${jug(3 / 4, '#f2a33a', 4).replace(/<\/?svg[^>]*>/g, '')}</g>
      <g transform="translate(330 220) scale(.6)">${glass(2, 4).replace(/<\/?svg[^>]*>/g, '')}</g></svg>`;
  }

  const icon = () => `<g transform="translate(-50 -50)"><path d="M50 8L88 86Q50 100 12 86Z" fill="#ffd36b" stroke="#d48a35" stroke-width="6" stroke-linejoin="round"/>
    <path d="M12 86Q50 100 88 86" fill="none" stroke="#c97a2c" stroke-width="10" stroke-linecap="round"/>
    <circle cx="48" cy="44" r="8" fill="#c8402c"/><circle cx="40" cy="70" r="8" fill="#c8402c"/><circle cx="62" cy="68" r="7" fill="#c8402c"/></g>`;
  const logo = () => `<svg width="34" height="34" viewBox="-116 -116 232 232" aria-hidden="true">${pizzaG(6, [0, 1, 2, 3, 4])}</svg>`;

  window.ART = { pizza, pizzaG, strip, strips, adding, pizzaPair, quizPizza, recipeCard, jug, glass, face, chef, hero, icon, logo };
})();
