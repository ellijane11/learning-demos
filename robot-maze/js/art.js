/* Robot Maze: original artwork drawn in code. Zip the robot facing four ways with three reactions,
   space, jungle and factory tiles, and colour-coded blocks. */
(() => {
  const F = 'font-family="Lexend,sans-serif"', INK = '#1b1f3b';
  const t = (x, y, s, str, o = '') => `<text x="${x}" y="${y}" font-size="${s}" ${F} ${o}>${str}</text>`;
  const C = 56; // one square
  const DIRS = ['N', 'E', 'S', 'W'], DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
  const COL = { fwd: '#1c7ed6', turn: '#7048e8', rep: '#e67700', if: '#2b8a3e' };
  const BODY = '#20c997', BODY2 = '#12b886', DARK = '#1b1f3b';

  /* ---------- Zip, centred on 0,0, about 46 across ---------- */
  const wheels = `<rect x="-17" y="14" width="12" height="8" rx="4" fill="${DARK}"/><rect x="5" y="14" width="12" height="8" rx="4" fill="${DARK}"/>`;
  const antenna = (x = 0) => `<path d="M${x} -22V-30" stroke="${DARK}" stroke-width="2.5"/><circle cx="${x}" cy="-31" r="3.5" fill="#fa5252" class="blink"/>`;
  function robot(dir = 'S', mood = '') {
    if (mood || dir === 'S') {
      const arms = mood === 'party' ? `<path d="M-15 0L-24 -14M15 0L24 -14" stroke="${BODY2}" stroke-width="5" stroke-linecap="round"/><circle cx="-25" cy="-16" r="3.5" fill="${BODY2}"/><circle cx="25" cy="-16" r="3.5" fill="${BODY2}"/>`
        : `<path d="M-15 0L-21 9M15 0L21 9" stroke="${BODY2}" stroke-width="5" stroke-linecap="round"/>`;
      const eyes = mood === 'happy' || mood === 'party' ? '<path d="M-9 -11q3.5 -5 7 0M2 -11q3.5 -5 7 0" stroke="#69db7c" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
        : mood === 'oops' ? '<path d="M-9 -15l6 6M-3 -15l-6 6M3 -15l6 6M9 -15l-6 6" stroke="#ffa94d" stroke-width="2.2" stroke-linecap="round"/>'
        : '<circle cx="-5.5" cy="-12" r="3" fill="#69db7c"/><circle cx="5.5" cy="-12" r="3" fill="#69db7c"/>';
      const mouth = mood === 'oops' ? '<path d="M-4 -4q4 -3 8 0" stroke="#ffa94d" stroke-width="2" fill="none"/>' : mood ? '<path d="M-5 -6q5 4 10 0" stroke="#69db7c" stroke-width="2" fill="none"/>' : '<path d="M-4 -5h8" stroke="#69db7c" stroke-width="2"/>';
      const extra = mood === 'oops' ? `${t(16, -24, 16, '?', `font-weight="800" fill="#fa5252"`)}` : mood === 'party' ? '<g class="sparkle"><path d="M-22 -30l2 5l5 2l-5 2l-2 5l-2 -5l-5 -2l5 -2z" fill="#ffd43b"/><path d="M22 -34l1.5 4l4 1.5l-4 1.5l-1.5 4l-1.5 -4l-4 -1.5l4 -1.5z" fill="#ffd43b"/></g>' : '';
      return `<g class="zip ${mood}">${arms}${wheels}<rect x="-15" y="-3" width="30" height="20" rx="6" fill="${BODY}"/><circle cx="0" cy="7" r="4" fill="#fff" fill-opacity=".6"/>${antenna()}
        <rect x="-16" y="-23" width="32" height="22" rx="7" fill="${BODY}"/><rect x="-12" y="-19" width="24" height="15" rx="5" fill="${DARK}"/>${eyes}${mouth}${extra}</g>`;
    }
    if (dir === 'N') return `<g class="zip">${wheels}<path d="M-15 0L-21 9M15 0L21 9" stroke="${BODY2}" stroke-width="5" stroke-linecap="round"/><rect x="-15" y="-3" width="30" height="20" rx="6" fill="${BODY}"/>${antenna()}
      <rect x="-16" y="-23" width="32" height="22" rx="7" fill="${BODY2}"/><path d="M-8 -16h16M-8 -12h16M-8 -8h16" stroke="${BODY}" stroke-width="2"/><rect x="-6" y="2" width="12" height="9" rx="2" fill="${BODY2}"/></g>`;
    const side = `<g class="zip">${antenna(-4)}<rect x="-12" y="-3" width="22" height="20" rx="6" fill="${BODY}"/><circle cx="-1" cy="18" r="6" fill="${DARK}"/><circle cx="-1" cy="18" r="2" fill="#adb5bd"/>
      <rect x="-13" y="-23" width="26" height="22" rx="7" fill="${BODY}"/><rect x="2" y="-19" width="12" height="15" rx="4" fill="${DARK}"/><circle cx="9" cy="-12" r="3" fill="#69db7c"/>
      <path d="M-2 4L-6 13" stroke="${BODY2}" stroke-width="5" stroke-linecap="round"/></g>`;
    return dir === 'E' ? side : `<g transform="scale(-1 1)">${side}</g>`;
  }
  const facing = d => `<path d="${['M0 -27l-5 6h10z', 'M27 0l-6 -5v10z', 'M0 27l-5 -6h10z', 'M-27 0l6 -5v10z'][DIRS.indexOf(d)]}" fill="#ffd43b" stroke="${DARK}" stroke-width="1.2"/>`;
  const robotSvg = (dir, mood, size = 90, label) => `<svg viewBox="-34 -40 68 68" width="${size}" height="${size}" class="zipsvg" role="img" aria-label="${label || `Zip the robot${mood === 'happy' ? ', happy' : mood === 'oops' ? ', confused after a bump' : mood === 'party' ? ', celebrating' : `, facing ${{ N: 'north', E: 'east', S: 'south', W: 'west' }[dir]}`}`}">${robot(dir, mood)}</svg>`;

  /* ---------- tiles ---------- */
  function tile(theme, ch, x, y) {
    const X = x * C, Y = y * C, seed = (x * 7 + y * 13) % 5;
    if (theme === 'space') {
      if (ch === '#') return `<rect x="${X}" y="${Y}" width="${C}" height="${C}" fill="#495466"/><rect x="${X + 3}" y="${Y + 3}" width="${C - 6}" height="${C - 6}" rx="6" fill="#5c677d" stroke="#3b4454" stroke-width="2"/>${[[8, 8], [C - 8, 8], [8, C - 8], [C - 8, C - 8]].map(([a, b]) => `<circle cx="${X + a}" cy="${Y + b}" r="2" fill="#8d99ae"/>`).join('')}`;
      return `<rect x="${X}" y="${Y}" width="${C}" height="${C}" fill="#16213e" stroke="#22305a"/><circle cx="${X + 10 + seed * 7}" cy="${Y + 14 + seed * 5}" r="1.3" fill="#fff"/><circle cx="${X + 44 - seed * 5}" cy="${Y + 40 - seed * 3}" r="1" fill="#c5d0ff"/>`
        + (ch === 'G' ? `<g class="goalfx"><ellipse cx="${X + C / 2}" cy="${Y + C / 2}" rx="20" ry="20" fill="none" stroke="#be4bdb" stroke-width="5"/><ellipse cx="${X + C / 2}" cy="${Y + C / 2}" rx="12" ry="12" fill="#e599f7" fill-opacity=".6"/></g>` : '');
    }
    if (theme === 'jungle') {
      if (ch === '#') return `<rect x="${X}" y="${Y}" width="${C}" height="${C}" fill="#5c940d"/><circle cx="${X + 18}" cy="${Y + 22}" r="15" fill="#2f9e44"/><circle cx="${X + 38}" cy="${Y + 20}" r="14" fill="#37b24d"/><circle cx="${X + 28}" cy="${Y + 38}" r="16" fill="#2b8a3e"/><circle cx="${X + 22}" cy="${Y + 16}" r="3" fill="#ff8787"/>`;
      return `<rect x="${X}" y="${Y}" width="${C}" height="${C}" fill="#a9e34b" stroke="#94d82d"/><path d="M${X + 12 + seed * 5} ${Y + 40}l3 -7l3 7M${X + 34} ${Y + 18 + seed * 3}l3 -6l3 6" stroke="#74b816" stroke-width="2" fill="none"/>`
        + (ch === 'G' ? `<g class="goalfx"><rect x="${X + 12}" y="${Y + 22}" width="32" height="22" rx="3" fill="#b86b1f" stroke="#7a4310" stroke-width="2"/><path d="M${X + 12} ${Y + 28}q16 -14 32 0" fill="#d9822b" stroke="#7a4310" stroke-width="2"/><rect x="${X + 25}" y="${Y + 28}" width="6" height="7" fill="#ffd43b"/></g>` : '');
    }
    if (ch === '#') return `<rect x="${X}" y="${Y}" width="${C}" height="${C}" fill="#8c5a2b"/><rect x="${X + 3}" y="${Y + 3}" width="${C - 6}" height="${C - 6}" fill="#d0894a" stroke="#8c5a2b" stroke-width="3"/><path d="M${X + 6} ${Y + 6}L${X + C - 6} ${Y + C - 6}M${X + C - 6} ${Y + 6}L${X + 6} ${Y + C - 6}" stroke="#8c5a2b" stroke-width="3"/>`;
    return `<rect x="${X}" y="${Y}" width="${C}" height="${C}" fill="#ced4da" stroke="#adb5bd"/><circle cx="${X + 6}" cy="${Y + 6}" r="1.5" fill="#868e96"/><circle cx="${X + C - 6}" cy="${Y + C - 6}" r="1.5" fill="#868e96"/>`
      + (ch === 'G' ? `<g class="goalfx"><circle cx="${X + C / 2}" cy="${Y + C / 2}" r="20" fill="#ffd43b" stroke="#e8590c" stroke-width="3" stroke-dasharray="6 4"/><path d="M${X + 30} ${Y + 14}l-9 15h8l-3 13l10 -17h-8z" fill="#e8590c"/></g>` : '');
  }
  // the board for a level; the robot group has id "bot" so it can be moved with a CSS transform
  function board(grid, theme, o = {}) {
    const W = grid[0].length * C, H = grid.length * C;
    const trail = (pts, col, cls) => pts && pts.length > 1 ? `<polyline points="${pts.map(([x, y]) => `${x * C + C / 2},${y * C + C / 2}`).join(' ')}" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${cls === 'bad' ? '2 10' : 'none'}" opacity=".85"/>` : '';
    const r = o.robot;
    return `<svg viewBox="0 0 ${W} ${H}" class="board t-${theme}${o.tap ? ' tapgrid' : ''}" role="${o.tap ? 'group' : 'img'}" aria-label="${o.label || 'Maze'}">
      ${grid.map((row, y) => [...row].map((ch, x) => tile(theme, ch, x, y)).join('')).join('')}
      ${o.tap ? grid.map((row, y) => [...row].map((ch, x) => `<rect class="bcell" data-bcell="${x},${y}" x="${x * C}" y="${y * C}" width="${C}" height="${C}" fill="transparent" role="button" tabindex="0" aria-label="Square ${x + 1}, ${y + 1}: ${{ '#': 'wall', '.': 'floor', S: 'start', G: 'goal' }[ch]}"/>`).join('')).join('') : ''}
      ${trail(o.trail, o.trailCol || '#ffd43b', o.trailCls)}${o.bump ? `<g transform="translate(${o.bump[0] * C + C / 2} ${o.bump[1] * C + C / 2})"><path d="M-10 -10L10 10M10 -10L-10 10" stroke="#fa5252" stroke-width="6" stroke-linecap="round"/></g>` : ''}
      ${o.live ? '<polyline id="trail" points="" fill="none" stroke="#ffd43b" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round" opacity=".9"/>' : ''}
      ${r ? `<g id="${o.botId || 'bot'}" class="bot" style="transform:translate(${r.x * C + C / 2}px,${r.y * C + C / 2}px)"><g class="botin">${robot(r.d, r.mood)}${r.mood ? '' : facing(r.d)}</g></g>` : ''}</svg>`;
  }

  /* ---------- blocks as pictures ---------- */
  const chip = (x, y, kind, text, w) => { w = w || 26 + text.length * 8.2;
    return `<g transform="translate(${x} ${y})"><rect width="${w}" height="30" rx="8" fill="${COL[kind]}"/><path d="M14 0v4a4 4 0 0 0 8 0v-4" fill="#fff" fill-opacity=".25"/>${t(12, 20, 14, text, 'font-weight="700" fill="#fff"')}</g>`; };
  const strip = (n, path, o = {}) => `<svg viewBox="0 0 ${n * C} ${C}" class="board small" role="img" aria-label="${o.label || ''}">${[...Array(n)].map((_, x) => tile(o.theme || 'factory', x === o.goal ? 'G' : '.', x, 0)).join('')}${path || ''}<g transform="translate(${C / 2} ${C / 2})">${robot('E')}</g></svg>`;

  window.ART = {
    robot, robotSvg, board, tile, chip, facing, C, DIRS, DX, DY, COL,
    dirsArt: () => `<svg viewBox="0 0 400 250" role="img" aria-label="Zip the robot facing north, east, south and west, with a compass. Turning right goes north, east, south, west.">
      <rect width="400" height="250" rx="16" fill="#e7f5ff"/>
      ${DIRS.map((d, i) => `<g transform="translate(${60 + i * 92} 110)"><circle r="38" fill="#fff" stroke="#d0ebff" stroke-width="3"/>${robot(d)}${facing(d)}</g>${t(60 + i * 92, 178, 15, { N: 'North', E: 'East', S: 'South', W: 'West' }[d], `text-anchor="middle" font-weight="700" fill="${INK}"`)}`).join('')}
      ${[0, 1, 2].map(i => `<path d="M${84 + i * 92} 62q22 -20 44 0" fill="none" stroke="${COL.turn}" stroke-width="3"/><path d="M${128 + i * 92} 62l-9 -2l4 -7z" fill="${COL.turn}"/>`).join('')}
      ${t(200, 36, 14, 'turn right → turn right → turn right', `text-anchor="middle" font-weight="700" fill="${COL.turn}"`)}${chip(110, 200, 'fwd', 'forward 2')}${chip(220, 200, 'turn', 'turn right')}</svg>`,
    repeatFig: () => `<div class="repfig">${strip(7, [0, 1, 2].map(i => `<path d="M${C / 2 + i * 2 * C} ${C / 2 - 10}q${C} -30 ${2 * C} 0" fill="none" stroke="${COL.rep}" stroke-width="3" stroke-dasharray="5 4"/><circle cx="${C / 2 + (i + 1) * 2 * C}" cy="${C / 2}" r="12" fill="${COL.rep}"/>${t(C / 2 + (i + 1) * 2 * C, C / 2 + 5, 13, i + 1, 'text-anchor="middle" font-weight="800" fill="#fff"')}`).join(''), { label: 'Zip jumps forward 2 squares, three times, ending 6 squares along.', theme: 'factory' })}
      <svg viewBox="0 0 320 80" class="stack" role="img" aria-label="Blocks: repeat 3 times, forward 2."><path d="M4 4h170v30H24v20h150v22H4z" fill="${COL.rep}"/>${t(14, 24, 14, 'repeat 3 times', 'font-weight="700" fill="#fff"')}${chip(28, 36, 'fwd', 'forward 2')}${t(190, 52, 16, '= 6 squares', `font-weight="800" fill="${COL.rep}"`)}</svg></div>`,
    ifArt: () => `<svg viewBox="0 0 400 260" role="img" aria-label="Zip faces a wall. Its sensor beam hits the wall, so the answer to wall ahead is yes and Zip runs the then part: turn right.">
      <rect width="400" height="260" rx="16" fill="#f1f3f5"/>
      <g transform="translate(40 40)">${tile('factory', '.', 0, 0)}${tile('factory', '#', 1, 0)}</g><g transform="translate(68 68)">${robot('E')}</g>
      <path d="M84 62L96 54V82L84 74z" fill="#ffd43b" opacity=".8" class="beam"/>${t(40, 130, 13, 'Sensor: wall ahead?', `font-weight="700" fill="${COL.if}"`)}${t(40, 150, 15, 'YES', `font-weight="800" fill="${COL.if}"`)}
      <g transform="translate(190 30)"><path d="M0 0h190v30H20v40h170v26H20v40h170v22H0z" fill="${COL.if}"/>${t(10, 20, 14, 'if wall ahead', 'font-weight="700" fill="#fff"')}${t(10, 88, 13, 'otherwise', 'font-weight="700" fill="#fff"')}
        ${chip(26, 34, 'turn', 'turn right')}<rect x="20" y="30" width="170" height="40" fill="none" stroke="#ffd43b" stroke-width="3" rx="4"/>${chip(26, 100, 'fwd', 'forward 1')}</g>
      ${t(285, 200, 12, 'Yes → then part', `text-anchor="middle" fill="${INK}"`)}${t(285, 218, 12, 'No → otherwise part', `text-anchor="middle" fill="${INK}"`)}</svg>`,
    reactArt: () => `<svg viewBox="0 0 400 220" role="img" aria-label="Zip's three reactions: happy at the goal, confused after bumping into a wall, and celebrating with sparkles.">
      <rect width="400" height="220" rx="16" fill="#fff9db"/>${[['happy', 'Reached the goal'], ['oops', 'Bump! A bug?'], ['party', 'Level complete']].map(([m, l], i) => `<g transform="translate(${70 + i * 130} 100) scale(1.6)">${robot('S', m)}</g>${t(70 + i * 130, 180, 13, l, `text-anchor="middle" font-weight="700" fill="${INK}"`)}`).join('')}</svg>`,
    confusedArt: () => `<svg viewBox="0 0 400 200" role="img" aria-label="Zip is confused by the words go to the goal. The goal is 3 squares ahead.">
      <rect width="400" height="200" rx="16" fill="#e7f5ff"/><g transform="translate(60 80)">${[0, 1, 2, 3].map(x => tile('space', x === 3 ? 'G' : '.', x, 0)).join('')}</g>
      <g transform="translate(88 108)">${robot('S', 'oops')}</g><path d="M120 40h180q10 0 10 10v20q0 10 -10 10H150l-14 12v-12h-16q-10 0 -10 -10V50q0 -10 10 -10z" fill="#fff" stroke="#adb5bd"/>${t(210, 66, 15, '"Go to the goal"', `text-anchor="middle" font-weight="700" fill="${INK}"`)}</svg>`,
    bugFig: () => `<div class="bugfig">${board(['#####', '###G#', '###.#', '#S..#', '#####'], 'factory', { robot: { x: 3, y: 3, d: 'S', mood: 'oops' }, trail: [[1, 3], [3, 3]], bump: [3, 4], label: 'Zip starts bottom left facing east. It goes forward 2, turns right to face south and bumps into the wall. The goal is two squares up.' })}
      <ol class="code-list"><li><span class="kb fwd">forward 2</span></li><li><span class="kb turn">turn right</span></li><li><span class="kb fwd">forward 2</span></li></ol></div>`,
    hero: () => `<svg viewBox="0 0 560 420" role="img" aria-label="Zip the robot in a maze made of space, jungle and factory tiles, beside a stack of colour-coded program blocks.">
      <rect width="560" height="420" fill="#16213e"/>
      <g transform="translate(20 30)">${['space', 'space', 'jungle', 'jungle', 'factory', 'factory'].map((th, y) => [...['#..#..', '#.##.#', '..#...', '.##.#.', '....#G', '##....'][y]].map((ch, x) => tile(th, ch, x, y)).join('')).join('')}
        <polyline points="${[[1, 0], [1, 1], [1, 2], [0, 2], [0, 3], [0, 4], [1, 4], [2, 4], [3, 4], [3, 5], [4, 5], [5, 5], [5, 4]].map(([x, y]) => `${x * C + C / 2},${y * C + C / 2}`).join(' ')}" fill="none" stroke="#ffd43b" stroke-width="5" stroke-dasharray="3 9" stroke-linecap="round"/>
        <g transform="translate(${1 * C + C / 2} ${2 * C + C / 2}) scale(1.25)">${robot('S', 'happy')}</g></g>
      <g transform="translate(372 60)"><path d="M0 0h170v30H20v104h150v22H0z" fill="${COL.rep}"/>${t(10, 20, 14, 'repeat 2 times', 'font-weight="700" fill="#fff"')}
        ${chip(24, 36, 'fwd', 'forward 2', 130)}${chip(24, 70, 'turn', 'turn right', 130)}<g transform="translate(24 104)"><rect width="140" height="30" rx="8" fill="${COL.if}"/>${t(12, 20, 13, 'if wall ahead', 'font-weight="700" fill="#fff"')}</g>
        ${chip(0, 176, 'fwd', 'forward 1', 130)}</g></svg>`,
    icon: () => `<g transform="scale(1.6)">${robot('S', 'happy')}</g>`,
    logo: () => `<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#16213e"/><rect x="7" y="9" width="18" height="14" rx="4" fill="#20c997"/><rect x="10" y="12" width="12" height="7" rx="2" fill="#1b1f3b"/><circle cx="13" cy="15.5" r="1.6" fill="#69db7c"/><circle cx="19" cy="15.5" r="1.6" fill="#69db7c"/><path d="M16 9V5" stroke="#fff" stroke-width="2"/><circle cx="16" cy="4.5" r="2" fill="#fa5252"/></svg>`
  };
})();
