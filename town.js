/* The town. Draws every building as SVG, for both index.html and build.js.
   To add a project: add an entry to PROJECTS, give it a free plot, and write a drawing in B. */
(function (root) {
const U = 32, Z = 36;
const PROJECTS = [
  { id: 'folio', name: 'Portfolio sites', plot: [2, 2], when: 'Mar to Jun 2026', year: 'Mar 2026', repo: 'Nikhil-Siva/portfolio-v2', tools: ['HTML, CSS, JS'],
    text: 'Three goes at a personal site, from a plain HTML résumé in March to a themed version with light and dark modes in June.', part: 'Solo', more: [['First version', 'https://github.com/Nikhil-Siva/webdev-portfolio'], ['Second version', 'https://github.com/Nikhil-Siva/Sample-portfolio']] },
  { id: 'bakery', name: 'The Golden Crust', plot: [0, 0], when: 'May 2026', repo: 'Nikhil-Siva/bakery-website', live: 'https://nikhil-siva.github.io/bakery-website/', tools: ['HTML, CSS, JS'],
    text: 'A website for an imaginary bakery, with a menu, an autumn palette and a basket that answers when you add a croissant.', part: 'Solo' },
  { id: 'split', name: 'SplitMate', plot: [1, 2], when: 'May 2026', repo: 'Nikhil-Siva/SplitMate', tools: ['HTML, CSS, JS', 'Electron'],
    text: 'A desktop app for splitting trip costs. It tracks who paid, works out balances in several currencies and exports the lot as CSV.', part: 'Solo' },
  { id: 'todo', name: 'Notepad to-do', plot: [0, 2], when: 'Jun 2026', repo: 'Nikhil-Siva/simple-todoList', tools: ['HTML, CSS, JS'],
    text: 'A to-do list that looks like a ruled notepad. Tasks can be edited, prioritised and filtered, and they stay put when you close the tab.', part: 'Solo' },
  { id: 'weather', name: 'Atmosphere', plot: [2, 1], when: 'Jun 2026', repo: 'Nikhil-Siva/simple-weather-app', tools: ['HTML, CSS, JS'],
    text: 'A live weather dashboard for any city, using the Open-Meteo API: temperature, wind, pressure, visibility, sunrise and sunset.', part: 'Solo', toy: 'rain' },
  { id: 'ttt', name: 'Tic-tac-toe', plot: [0, 1], when: 'Jul 2026', repo: 'Nikhil-Siva/tictactoe', tools: ['HTML, CSS, JS'],
    text: 'The classic, in a single HTML file.', part: 'Solo', toy: 'ttt' },
  { id: 'transit', name: 'TransitOps', plot: [3, 2], when: 'Jul 2026', repo: 'Sri-Sharvesh/odoo-hackathon-2026', tools: ['React', 'TypeScript', 'Node.js'],
    text: 'Fleet management for transport companies, built in a day at the Odoo Hackathon. It covers vehicles, drivers, trips, repairs and fuel.', part: 'Team project. I built the front end: the vehicle, driver, trip, maintenance and expense screens, plus the dashboard and dark mode.', toy: 'truck' },
  { id: 'crm', name: 'Insurance CRM', plot: [3, 1], when: 'Jul 2026', repo: 'Nikhil-Siva/ibc-crm', tools: ['React', 'Node.js', 'MySQL'],
    text: 'A CRM for an insurance agency, Invic Business Corp. It handles leads, policies, renewals, follow-ups and campaigns, and encrypts sensitive IDs.' },
  { id: 'pcsense', name: 'PCSense', plot: [3, 0], when: 'Oct 2026', repo: 'stea1thy/hacktoberfest-hack-day-coimbatore-x-init-club-and-idea-club', tools: ['Python', 'Streamlit', 'Local AI'],
    text: 'An AI technician for slow Windows PCs that runs on a local Gemma model. It finds the cause, asks before acting, then measures whether the fix worked.', part: 'Team of four at a Hacktoberfest Hack Day. I did telemetry, verification and the Streamlit interface.' },
  { id: 'food', name: 'Food rescue matcher', plot: [1, 1], when: 'Oct 2026', repo: 'Nikhil-Siva/food-rescue-matcher', tools: ['Python'],
    text: 'Sends leftover food to the nearest NGO that can collect it before it spoils. It uses a hand-written heap for urgency and Dijkstra for travel time.', part: 'Data structures case study with teammates. I wrote the first version of the program.', note: 'The walk over here was planned with Dijkstra too.' },
  { id: 'sem', name: 'Semester IV', plot: [2, 0], when: 'Nov 2026', repo: 'Nikhil-Siva/semester-iv', live: 'https://nikhil-siva.github.io/semester-iv/', tools: ['HTML, CSS, JS'],
    text: 'The app that runs my semester: attendance, timetable, deadlines, exams and marks. It installs on a phone, works offline and keeps its data there.', part: 'Solo', toy: 'skip' },
  { id: 'amrita', name: 'Amrita 3D map', plot: [1, 0], when: 'Nov 2026 to now', repo: 'IDEA-Amrita/Amrita-3D-Map', live: 'https://amrita-3dmap.vercel.app', tools: ['Three.js', 'React', 'TypeScript', 'Python'],
    text: 'My whole campus in the browser. Search for a building, get walking directions, take a tour, or watch the windows light up after dark.', part: 'Team project. I modelled Academic Block 3, the School of Business, the MBA canteen and the Pandal, and I merge teammates’ work.' },
  { id: 'air', name: 'AirWatch India', plot: [4, 1], when: 'Dec 2026', repo: 'Nikhil-Siva/airwatch-india', live: 'https://nikhil-siva.github.io/airwatch-india/', tools: ['React', 'TypeScript'],
    text: 'Hourly air quality for ten Indian cities. You can compare cities, switch pollutants and follow trends for up to a month. It fetches new readings every three hours, with no server.', part: 'Solo' },
  { id: 'lift', name: 'Lift log', plot: [4, 0], when: 'Dec 2026', repo: 'Nikhil-Siva/lift-log', live: 'https://nikhil-siva.github.io/lift-log/', tools: ['React', 'TypeScript', 'Supabase'],
    text: 'A workout tracker that works offline and installs on a phone. Build a split, log sets as you lift, watch your progress, and sign in to sync between devices.', part: 'Solo' },
];
const COLS = Math.max(...PROJECTS.map(p => p.plot[0])) + 1; // the town grows a street when a project uses a new column
const owner = (i, j) => PROJECTS.find(p => p.plot[0] === i && p.plot[1] === j);

/* ---------- light ---------- */
const KEYS = [ // hour, top, left, right, sky top, sky bottom, night amount
  [0, [.44,.47,.74], [.26,.28,.54], [.37,.37,.66], [12,24,66], [38,66,122], 1],
  [5, [.44,.47,.74], [.26,.28,.54], [.37,.37,.66], [18,32,78], [64,84,140], 1],
  [6.4, [1,.88,.84], [.60,.56,.72], [1,.78,.70], [120,164,206], [255,204,170], .3],
  [9, [1,1,1], [.72,.77,.88], [.90,.89,.88], [82,182,226], [206,238,240], 0],
  [15.5, [1,.99,.95], [.80,.80,.86], [.86,.85,.86], [82,176,222], [214,238,232], 0],
  [17.8, [1,.86,.68], [1,.76,.56], [.62,.52,.64], [240,140,104], [255,214,146], .25],
  [19, [.60,.54,.78], [.54,.42,.64], [.42,.37,.60], [58,58,122], [226,122,142], .85],
  [20.5, [.44,.47,.74], [.26,.28,.54], [.37,.37,.66], [12,24,66], [38,66,122], 1],
  [24, [.44,.47,.74], [.26,.28,.54], [.37,.37,.66], [12,24,66], [38,66,122], 1],
];
const mix = (a, b, t) => a + (b - a) * t, mix3 = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
function lightAt(h) {
  let k = 0; while (KEYS[k + 1][0] < h) k++;
  const A = KEYS[k], C = KEYS[k + 1], t = (h - A[0]) / (C[0] - A[0]);
  return { t: mix3(A[1], C[1], t), l: mix3(A[2], C[2], t), r: mix3(A[3], C[3], t), s0: mix3(A[4], C[4], t), s1: mix3(A[5], C[5], t), n: mix(A[6], C[6], t) };
}
const rgb = a => 'rgb(' + a.map(v => Math.max(0, Math.min(255, Math.round(v)))).join() + ')';
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const used = new Map(); // "#rrggbb|t" -> css variable
function C(col, f) {
  if (col[0] === '!') { col = col.slice(1); f += 'g'; } // '!' colours stay lit at night
  if (col[0] !== '#') return col;
  const k = col + '|' + f;
  if (!used.has(k)) used.set(k, '--' + col.slice(1) + f);
  return 'var(' + used.get(k) + ')';
}
const GLASS = [[92,136,170], [255,214,120]], GLASS2 = [[92,136,170], [255,176,92]], DARKG = [[92,136,170], [40,58,110]];
function palette(h) {
  const L = lightAt(h), o = {};
  for (const [k, v] of used) { const [c, f] = k.split('|'); const lit = f[1] ? L.n * { t: 1, l: .66, r: .9 }[f[0]] : 0; o[v] = rgb(hex(c).map((x, i) => x * Math.max(L[f[0]][i], lit))); }
  o['--g0'] = rgb(mix3(...GLASS, L.n)); o['--g1'] = rgb(mix3(...GLASS2, L.n)); o['--g2'] = rgb(mix3(...DARKG, L.n));
  o['--s0'] = rgb(L.s0); o['--s1'] = rgb(L.s1); o['--n'] = L.n.toFixed(3);
  return o;
}

/* ---------- drawing ---------- */
const X = (x, y) => (x - y) * U, Y = (x, y, z) => (x + y) * U / 2 - (z || 0) * Z;
const f1 = n => Math.round(n * 10) / 10;
const P = (x, y, z) => f1(X(x, y)) + ',' + f1(Y(x, y, z));
const poly = (pts, fill, ex) => `<path d="M${pts.map(p => P(...p)).join('L')}Z" fill="${fill}"${ex || ''}/>`;
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const win = () => ['var(--g0)', 'var(--g1)', 'var(--g2)', 'var(--g0)'][Math.floor(rnd() * 4)];

function pen(ox, oy) { // every method takes plot-local coordinates
  const o = (x, y, z) => [x + ox, y + oy, z || 0];
  const A = {
    top: (x, y, z, w, d, c) => poly([o(x, y, z), o(x + w, y, z), o(x + w, y + d, z), o(x, y + d, z)], C(c, 't')),
    L: (y, x0, x1, z0, z1, c, ex) => poly([o(x0, y, z0), o(x1, y, z0), o(x1, y, z1), o(x0, y, z1)], C(c, 'l'), ex),
    R: (x, y0, y1, z0, z1, c, ex) => poly([o(x, y0, z0), o(x, y1, z0), o(x, y1, z1), o(x, y0, z1)], C(c, 'r'), ex),
    box: (x, y, z, w, d, h, c, tc) => A.L(y + d, x, x + w, z, z + h, c) + A.R(x + w, y, y + d, z, z + h, c) + A.top(x, y, z + h, w, d, tc || c),
    gable: (x, y, z, w, d, h, c, wall) => { const m = y + d / 2;
      return poly([o(x, y, z), o(x + w, y, z), o(x + w, m, z + h), o(x, m, z + h)], C(c, 't')) + poly([o(x + w, y, z), o(x + w, y + d, z), o(x + w, m, z + h)], C(wall || c, 'r')) + poly([o(x, y + d, z), o(x + w, y + d, z), o(x + w, m, z + h), o(x, m, z + h)], C(c, 'l')); },
    pyr: (x, y, z, w, d, h, c) => { const a = o(x + w / 2, y + d / 2, z + h);
      return poly([o(x, y, z), o(x + w, y, z), a], C(c, 't')) + poly([o(x, y, z), o(x, y + d, z), a], C(c, 't')) + poly([o(x, y + d, z), o(x + w, y + d, z), a], C(c, 'l')) + poly([o(x + w, y, z), o(x + w, y + d, z), a], C(c, 'r')); },
    cyl: (x, y, z, r, h, c, tc) => { const p = o(x, y, z), cx = f1(X(p[0], p[1])), b = f1(Y(...p)), t = f1(b - h * Z), rx = f1(r * U * 1.414), ry = f1(rx / 2);
      return `<path d="M${cx - rx},${t}V${b}A${rx},${ry} 0 0 0 ${cx},${b + ry}V${t}Z" fill="${C(c, 'l')}"/><path d="M${cx + rx},${t}V${b}A${rx},${ry} 0 0 1 ${cx},${b + ry}V${t}Z" fill="${C(c, 'r')}"/><ellipse cx="${cx}" cy="${t}" rx="${rx}" ry="${ry}" fill="${C(tc || c, 't')}"/>`; },
    at: (x, y, z) => { const p = o(x, y, z); return [f1(X(p[0], p[1])), f1(Y(...p))]; },
    textL: (y, x, z, size, c, s) => { const [a, b] = A.at(x, y, z); return `<text transform="matrix(${U * size / 10} ${U * size / 20} 0 ${Z * size / 10} ${a} ${b})" font-size="10" font-weight="800" font-family="'Anek Latin','Arial Black',Arial,sans-serif" text-anchor="middle" fill="${C(c, 'l')}">${s}</text>`; },
    textR: (x, y, z, size, c, s) => { const [a, b] = A.at(x, y, z); return `<text transform="matrix(${U * size / 10} ${-U * size / 20} 0 ${Z * size / 10} ${a} ${b})" font-size="10" font-weight="800" font-family="'Anek Latin','Arial Black',Arial,sans-serif" text-anchor="middle" fill="${C(c, 'r')}">${s}</text>`; },
    winL: (y, x0, x1, z0, z1, n, rows) => { let s = ''; const w = (x1 - x0) / n, h = (z1 - z0) / rows;
      for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) s += poly([o(x0 + w * (i + .2), y, z0 + h * (r + .22)), o(x0 + w * (i + .8), y, z0 + h * (r + .22)), o(x0 + w * (i + .8), y, z0 + h * (r + .82)), o(x0 + w * (i + .2), y, z0 + h * (r + .82))], win()); return s; },
    winR: (x, y0, y1, z0, z1, n, rows) => { let s = ''; const w = (y1 - y0) / n, h = (z1 - z0) / rows;
      for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) s += poly([o(x, y0 + w * (i + .2), z0 + h * (r + .22)), o(x, y0 + w * (i + .8), z0 + h * (r + .22)), o(x, y0 + w * (i + .8), z0 + h * (r + .82)), o(x, y0 + w * (i + .2), z0 + h * (r + .82))], win()); return s; },
    awnL: (y, x0, x1, z, out, c1, c2, n) => { let s = ''; const w = (x1 - x0) / n; for (let i = 0; i < n; i++) s += poly([o(x0 + w * i, y, z), o(x0 + w * (i + 1), y, z), o(x0 + w * (i + 1), y + out, z - .45), o(x0 + w * i, y + out, z - .45)], C(i % 2 ? c2 : c1, 't')) + poly([o(x0 + w * i, y + out, z - .45), o(x0 + w * (i + 1), y + out, z - .45), o(x0 + w * (i + 1), y + out, z - .62), o(x0 + w * i, y + out, z - .62)], C(i % 2 ? c2 : c1, 'l')); return s; },
    awnR: (x, y0, y1, z, out, c1, c2, n) => { let s = ''; const w = (y1 - y0) / n; for (let i = 0; i < n; i++) s += poly([o(x, y0 + w * i, z), o(x, y0 + w * (i + 1), z), o(x + out, y0 + w * (i + 1), z - .45), o(x + out, y0 + w * i, z - .45)], C(i % 2 ? c2 : c1, 't')) + poly([o(x + out, y0 + w * i, z - .45), o(x + out, y0 + w * (i + 1), z - .45), o(x + out, y0 + w * (i + 1), z - .62), o(x + out, y0 + w * i, z - .62)], C(i % 2 ? c2 : c1, 'r')); return s; },
    smoke: (x, y, z) => { const [a, b] = A.at(x, y, z); return [0, 1, 2].map(i => `<circle class="smoke" style="animation-delay:-${i * 1.4}s" cx="${a}" cy="${b}" r="9" fill="${C('#ffffff', 't')}"/>`).join(''); },
    pool: (x, y, r) => { const [a, b] = A.at(x, y, 0); return `<ellipse cx="${a}" cy="${b}" rx="${r * 45}" ry="${r * 22}" fill="url(#lamp)" style="opacity:var(--n)"/>`; },
  };
  return A;
}

const G = { grass: '#6cbf4b', plot: '#8fd05f', road: '#d9785a', edge: '#f2b08c', leaf: '#2f9e55', leaf2: '#49b85c', trunk: '#a9744f' };
const pave = (a, c) => a.top(0, 0, 0, 4.2, 4.2, c);
function tree(x, y, s) { const a = pen(x, y), [cx, cy] = a.at(0, 0, 0); s = s || 1; const c = (dx, dy, r, col, f) => `<circle cx="${f1(cx + dx * s)}" cy="${f1(cy + dy * s)}" r="${f1(r * s)}" fill="${C(col, f)}"/>`;
  return `<ellipse cx="${cx}" cy="${cy}" rx="${20 * s}" ry="${9 * s}" fill="#10305a" opacity=".16"/><path d="M${cx - 3 * s},${cy}h${6 * s}v${-24 * s}h${-6 * s}z" fill="${C(G.trunk, 'l')}"/>` + c(-9, -30, 15, G.leaf, 'l') + c(9, -30, 15, G.leaf, 'r') + c(0, -42, 16, G.leaf2, 't'); }
function palm(x, y, h, lean) { const [cx, cy] = pen(x, y).at(0, 0, 0); h = h || 92; lean = lean || 10; const tx = cx + lean, ty = cy - h; let s = '';
  for (const [dx, dy, f] of [[-40, 2, 'l'], [38, 4, 'r'], [-30, -20, 't'], [30, -20, 't'], [-22, 22, 'l'], [22, 24, 'r'], [2, -30, 't']])
    s += `<path d="M${tx},${ty}Q${f1(tx + dx * .55 - dy * .2)},${f1(ty + dy * .5 - 17)} ${tx + dx},${ty + dy}Q${f1(tx + dx * .5)},${f1(ty + dy * .5 - 4)} ${tx},${ty}Z" fill="${C(f === 't' ? G.leaf2 : G.leaf, f)}"/>`;
  return `<ellipse cx="${cx}" cy="${cy}" rx="16" ry="7" fill="#10305a" opacity=".16"/><path d="M${cx - 3.5},${cy}Q${cx + 1},${cy - h / 2} ${tx - 2},${ty}h4Q${cx + 7},${cy - h / 2} ${cx + 3.5},${cy}Z" fill="${C(G.trunk, 'r')}"/><g class="sway" style="transform-origin:${tx}px ${ty}px">${s}<circle cx="${tx - 3}" cy="${ty + 4}" r="4" fill="${C('#c98a3c', 't')}"/><circle cx="${tx + 4}" cy="${ty + 5}" r="4" fill="${C('#c98a3c', 'r')}"/></g>`; }
function lamp(x, y) { const a = pen(x, y), [cx, cy] = a.at(0, 0, 0); return a.pool(0, 0, 1.9) + `<path d="M${cx - 1.5},${cy}v-46h3v46z" fill="${C('#33457a', 'r')}"/><circle cx="${cx}" cy="${cy - 48}" r="5" fill="var(--g0)"/>`; }
function wheels(a, pts) { return pts.map(([x, y]) => { const [cx, cy] = a.at(x, y, .16); return `<ellipse cx="${cx}" cy="${cy}" rx="4.6" ry="6.4" transform="rotate(-20 ${cx} ${cy})" fill="${C('#23264d', 'l')}"/>`; }).join(''); }
function truck(x, y, c) { const a = pen(x, y); return a.box(0, 0, .18, 1.35, .8, .95, c) + a.box(1.4, .05, .18, .5, .7, .72, '#ffffff') + a.L(.75, 1.48, 1.82, .5, .8, '#33457a') + a.R(1.9, .12, .68, .5, .8, '#33457a') + wheels(a, [[.35, .82], [1.6, .78]]); }
function auto(x, y) { const a = pen(x, y); return a.box(0, 0, .14, 1, .62, .34, '#1f8a4c') + a.box(.06, .02, .48, .66, .58, .42, '#ffc629') + a.L(.62, .16, .62, .5, .8, '#33457a') + poly([[x + .72, y + .02, .9], [x + .72, y + .6, .9], [x + 1, y + .6, .48], [x + 1, y + .02, .48]], 'var(--g0)') + wheels(a, [[.2, .64], [.86, .64]]); }

/* ---------- one building per project ---------- */
const B = {
  amrita(a) { let s = pave(a, '#f3dcb4');
    s += a.box(.2, .5, 0, 3.8, 2.1, 2.6, '#fff1dc') + a.winL(2.6, .3, 3.9, .3, 2.5, 8, 3) + a.winR(4, .6, 2.5, .3, 2.5, 4, 3);
    s += a.gable(.05, .3, 2.6, 4.1, 2.5, .8, '#e2553f', '#fff1dc');
    s += a.box(1.4, 1.9, 0, 1.4, 1.2, 3.3, '#ffd9a0') + a.winL(3.1, 1.5, 2.7, 1.2, 3.1, 3, 2) + a.L(3.1, 1.75, 2.45, 0, .95, '#7a3b2e') + a.winR(2.8, 2, 3, 1.2, 3.1, 2, 2) + a.pyr(1.25, 1.75, 3.3, 1.7, 1.5, 1.1, '#e2553f');
    s += a.box(1.3, 3.1, 0, 1.6, .3, .12, '#ffffff');
    const [x, y] = a.at(2.1, 2.5, 5.1); // the map pin
    s += `<g class="bob"><path d="M${x},${y + 26}C${x - 8},${y + 8} ${x - 21},${y} ${x - 21},${y - 16}a21,21 0 0 1 42,0C${x + 21},${y} ${x + 8},${y + 8} ${x},${y + 26}Z" fill="${C('!#ef3f7f', 't')}"/><path d="M${x},${y + 26}C${x + 8},${y + 8} ${x + 21},${y} ${x + 21},${y - 16}a21,21 0 0 0 -21,-21Z" fill="${C('!#ef3f7f', 'r')}"/><circle cx="${x}" cy="${y - 16}" r="8.5" fill="${C('#ffffff', 't')}"/></g>`;
    return s + tree(...off(a, .35, 3.7), .7); },
  sem(a) { let s = pave(a, '#ffe08a');
    s += a.box(.3, .8, 0, 3.4, 2.3, 1.3, '#7f6be0') + a.winL(3.1, .4, 1.4, .3, 1.1, 2, 1) + a.winL(3.1, 2.7, 3.6, .3, 1.1, 2, 1) + a.winR(3.7, .9, 3, .3, 1.1, 4, 1);
    s += a.box(1.3, 1.3, 0, 1.5, 1.9, 4.5, '#9a86f2') + a.L(3.2, 1.75, 2.35, 0, .95, '#4b3aa8') + a.box(1.15, 1.15, 4.5, 1.8, 2.2, .18, '#ffffff') + a.pyr(1.2, 1.2, 4.68, 1.7, 2.1, 1.3, '#ffc629');
    for (const [cls, m, at] of [['L', `${U} ${U / 2} 0 ${Z}`, a.at(2.05, 3.2, 3.55)], ['R', `${U} ${-U / 2} 0 ${Z}`, a.at(2.8, 2.25, 3.55)]])
      s += `<g transform="matrix(${m} ${at[0]} ${at[1]})"><circle r=".6" fill="${C('#ffffff', cls === 'L' ? 'l' : 'r')}"/><circle r=".6" fill="var(--g0)" style="opacity:calc(var(--n)*.8)"/><g stroke="#23264d" stroke-linecap="round"><path class="hh" d="M0,.05V-.3" stroke-width=".11"/><path class="mh" d="M0,.05V-.47" stroke-width=".07"/></g></g>`;
    return s + palm(...off(a, .5, 3.8), 74, -8) + tree(...off(a, 3.7, 3.7), .6); },
  pcsense(a) { let s = pave(a, '#a9e3e0');
    s += a.box(.3, .4, 0, 1.3, 2.6, 3.5, '#2f7fb8') + a.L(3, .5, 1.4, 2.9, 3.2, '#bfe6ff') + a.L(3, .5, 1.4, 2.4, 2.7, '#bfe6ff');
    for (let i = 0; i < 5; i++) s += a.L(3, .5, 1.4, .3 + i * .22, .4 + i * .22, '#1d4f7a');
    const [bx, by] = a.at(.95, 3, 1.8); s += `<circle class="blink" cx="${bx}" cy="${by}" r="5" fill="#6dff9e"/>`;
    s += a.box(2.35, 1.2, 0, .8, 1.2, .8, '#e9eef5') + a.box(1.7, 1.5, .7, 2.3, .45, 2.1, '#e9eef5') + a.L(1.95, 1.85, 3.85, .88, 2.65, '#143a4a');
    const pts = [[1.9, 1.6], [2.4, 1.6], [2.55, 2.1], [2.75, 1.2], [2.95, 2.4], [3.12, 1.6], [3.8, 1.6]].map(p => a.at(p[0], 1.95, p[1]).join()).join('L');
    s += `<path class="pulse" pathLength="100" d="M${pts}" fill="none" stroke="#6dff9e" stroke-width="3.4" stroke-linejoin="round"/>`;
    s += a.box(1.9, 2.9, 0, 1.9, .8, .16, '#ffffff'); for (let i = 0; i < 7; i++) s += a.top(2 + i * .25, 3, .165, .17, .24, '#2f7fb8') + a.top(2 + i * .25, 3.33, .165, .17, .24, '#2f7fb8');
    return s; },
  bakery(a) { let s = pave(a, '#ffd0c2');
    s += a.box(2.7, .8, 2, .55, .55, 1.6, '#c9603f') + a.smoke(2.95, 1.05, 3.8);
    s += a.box(.4, .6, 0, 3.3, 2.3, 2.1, '#ff8fb1') + a.L(2.9, .7, 1.5, 0, 1.2, '#8a3a2a') + poly([[1.75, 2.9, .4], [3.45, 2.9, .4], [3.45, 2.9, 1.25], [1.75, 2.9, 1.25]].map(p => offp(a, p)), 'var(--g0)') + a.winR(3.7, .8, 2.7, .4, 1.5, 2, 1);
    s += a.box(.25, .45, 2.1, 3.6, 2.6, .2, '#ffffff') + a.awnL(2.92, .5, 3.6, 1.95, .7, '#ffffff', '#e2553f', 8);
    const [x, y] = a.at(1.9, 2.6, 2.95); // croissant
    s += `<g stroke="${C('#b5651d', 'l')}" stroke-width="2"><path d="M${x - 38},${y + 12}C${x - 34},${y - 24} ${x + 34},${y - 24} ${x + 38},${y + 12}C${x + 22},${y - 2} ${x - 22},${y - 2} ${x - 38},${y + 12}Z" fill="${C('#f2a541', 't')}"/><path d="M${x - 16},${y - 13}l4,15M${x},${y - 15}v15M${x + 16},${y - 13}l-4,15" fill="none"/></g>`;
    return s + a.box(.5, 3.45, 0, .7, .4, .4, '#c98a3c', '#ffe0a0') + a.box(2.8, 3.45, 0, .7, .4, .4, '#c98a3c', '#ffe0a0'); },
  ttt(a) { let s = pave(a, '#3fb5a8'); const g = [['X', 'O', 'X'], ['', 'X', 'O'], ['O', '', 'X']];
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const x = .3 + i * 1.24, y = .3 + j * 1.24; s += a.box(x, y, 0, 1.12, 1.12, .14, '#e8fff8');
      if (g[j][i] === 'X') { const c = '#ef3f7f', q = (d, z, f) => poly(d.map(p => offp(a, [x + p[0], y + p[1], z])), C(c, f)); const A1 = [[.15, .3], [.3, .15], [.97, .82], [.82, .97]], A2 = [[.82, .15], [.97, .3], [.3, .97], [.15, .82]];
        for (const z of [.14, .2, .26, .32]) s += q(A1, z, 'l') + q(A2, z, 'r'); s += q(A1, .4, 't') + q(A2, .4, 't'); }
      if (g[j][i] === 'O') { s += a.cyl(x + .56, y + .56, .14, .43, .28, '#ffc629'); const [cx, cy] = a.at(x + .56, y + .56, .42); s += `<ellipse cx="${cx}" cy="${cy}" rx="10" ry="5" fill="${C('#c78d00', 'l')}"/>`; } }
    return s; },
  food(a) { let s = pave(a, '#ffe6a8');
    s += a.box(.4, .5, 0, 3.3, 1.8, 2, '#35b27a') + poly([[.7, 2.3, .85], [3.4, 2.3, .85], [3.4, 2.3, 1.7], [.7, 2.3, 1.7]].map(p => offp(a, p)), 'var(--g1)') + a.winR(3.7, .7, 2.1, .7, 1.6, 2, 1);
    s += a.box(.25, .35, 2, 3.6, 2.1, .18, '#ffffff') + a.awnL(2.32, .4, 3.7, 2.05, .8, '#ffc629', '#ef6a3a', 9) + a.box(.5, 2.5, 0, 3.1, .5, .75, '#a55a34', '#ffe0a0');
    s += a.cyl(1.2, 2.75, .75, .24, .35, '#d5dce8') + a.cyl(2.1, 2.75, .75, .24, .35, '#d5dce8', '#ef6a3a') + a.smoke(1.2, 2.75, 1.3);
    s += a.box(2.7, 1, 2.18, .8, .7, .55, '#ffc629') + a.L(1.7, 2.95, 3.25, 2.3, 2.6, '#ef3f7f'); // tiffin on the roof
    s += a.box(.5, 3.5, 0, .5, .5, .4, '#ffc629') + a.box(1.05, 3.5, 0, .5, .5, .4, '#ef6a3a') + a.box(.75, 3.5, .4, .5, .5, .4, '#35b27a');
    const [x, y] = a.at(3, 3.65, 0); // delivery scooter
    s += `<g><circle cx="${x - 15}" cy="${y - 6}" r="6.5" fill="#23264d"/><circle cx="${x + 17}" cy="${y + 6}" r="6.5" fill="#23264d"/><path d="M${x - 20},${y - 14}l14,2l8,12l12,2l-3,-28l7,-1" fill="none" stroke="${C('#ef3f7f', 't')}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="M${x - 24},${y - 36}h17v17h-17z" fill="${C('#ffffff', 't')}"/></g>`;
    return s; },
  weather(a) { let s = pave(a, '#bfe8ff');
    s += a.cyl(2.1, 2.1, 0, 1.25, 1.1, '#ffffff', '#ffffff') + a.cyl(2.1, 2.1, 1.1, .75, 1.9, '#ff7d5c') + a.cyl(2.1, 2.1, 1.5, .76, .4, '#ffffff', '#ff7d5c') + a.cyl(2.1, 2.1, 2.3, .76, .35, '#ffffff', '#ff7d5c') + a.cyl(2.1, 2.1, 3, .95, .18, '#ffffff');
    const [dx, dy] = a.at(2.1, 2.1, 3.18); s += `<path d="M${dx - 30},${dy}a30,30 0 0 1 60,0a30,14 0 0 1 -60,0Z" fill="${C('#6fd0f5', 'l')}"/><path d="M${dx},${dy - 30}a30,30 0 0 1 30,30a30,14 0 0 1 -30,14Z" fill="${C('#6fd0f5', 'r')}"/>`;
    s += `<path d="M${dx - 1.5},${dy - 28}v-34h3v34z" fill="${C('#33457a', 'r')}"/><g class="spin" style="transform-origin:${dx}px ${dy - 62}px"><path d="M${dx - 22},${dy - 62}h44" stroke="${C('#33457a', 'r')}" stroke-width="3"/><circle cx="${dx - 24}" cy="${dy - 62}" r="6" fill="${C('#ef3f7f', 't')}"/><circle cx="${dx + 24}" cy="${dy - 62}" r="6" fill="${C('#ffc629', 't')}"/></g>`;
    s += a.L(3.3, 1.85, 2.35, 0, .01, '#ffffff'); const [x, y] = a.at(.7, 1, 4.6);
    s += `<g class="drift"><g fill="${C('#ffffff', 'l')}"><circle cx="${x}" cy="${y}" r="17"/><circle cx="${x + 20}" cy="${y + 2}" r="14"/><circle cx="${x - 20}" cy="${y + 3}" r="12"/></g><path d="M${x - 32},${y + 3}h66v12h-66z" fill="${C('#ffffff', 'l')}" /><g fill="${C('#ffffff', 't')}"><circle cx="${x + 1}" cy="${y - 5}" r="14"/><circle cx="${x + 19}" cy="${y - 2}" r="11"/></g><g stroke="${C('#2f7fb8', 't')}" stroke-width="3" stroke-linecap="round"><path class="drop" d="M${x - 18},${y + 22}v7"/><path class="drop" style="animation-delay:-.4s" d="M${x},${y + 22}v7"/><path class="drop" style="animation-delay:-.8s" d="M${x + 18},${y + 22}v7"/></g></g>`;
    return s + a.box(3.1, 3.2, 0, .6, .6, .7, '#ffffff', '#ff7d5c') + tree(...off(a, .5, 3.7), .7); },
  crm(a) { let s = pave(a, '#f0d3f5');
    s += a.box(.4, .5, 0, 3.1, 2.9, 3.1, '#19a7a0') + a.winL(3.4, .5, 3.4, .9, 3, 5, 3) + a.winR(3.5, .6, 3.3, .2, 3, 5, 4) + a.L(3.4, 1.55, 2.35, 0, .8, '#0b5a63') + a.box(1.3, 3.4, .85, 1.3, .5, .1, '#ffffff') + a.box(.3, .4, 3.1, 3.3, 3.1, .16, '#ffffff');
    const [x, y] = a.at(1.95, 1.95, 3.26); // the umbrella
    s += `<path d="M${x - 2},${y}v-62h4v62z" fill="${C('#7a3b2e', 'r')}"/>`; const c = ['#ef3f7f', '#ffffff', '#ef3f7f', '#ffffff'], xs = [-76, -38, 0, 38, 76];
    for (let i = 0; i < 4; i++) s += `<path d="M${x},${y - 104}Q${x + xs[i] * .9},${y - 98} ${x + xs[i]},${y - 48}Q${x + (xs[i] + xs[i + 1]) / 2},${y - 38 + (i === 0 || i === 3 ? 0 : 8)} ${x + xs[i + 1]},${y - 48 + 0}Q${x + xs[i + 1] * .9},${y - 98} ${x},${y - 104}Z" fill="${C(c[i], i < 2 ? 'l' : 'r')}"/>`;
    return s + `<path d="M${x - 2},${y - 104}h4v-9h-4z" fill="${C('#7a3b2e', 'r')}"/>` + tree(...off(a, .5, 3.85), .55) + tree(...off(a, 3.7, 3.85), .55); },
  todo(a) { let s = pave(a, '#c9b8ff');
    s += a.box(.7, 1.2, 0, 2.9, .5, 4, '#ffe45c') + a.L(1.7, .7, 3.6, 3.45, 4, '#ef3f7f');
    for (let i = 0; i < 6; i++) { const x = .95 + i * .46; const [cx, cy] = a.at(x, 1.7, 4); s += `<path d="M${cx},${cy + 8}v-15" stroke="${C('#33457a', 'l')}" stroke-width="4" stroke-linecap="round"/>`; }
    for (let i = 0; i < 4; i++) { const z = 2.65 - i * .72; s += a.L(1.7, 1, 1.42, z, z + .42, '#ffffff') + a.L(1.7, 1.65, i === 1 ? 2.8 : 3.3, z + .15, z + .27, '#5b4fb0');
      if (i < 3) { const p = [[1.04, z + .24], [1.18, z + .08], [1.46, z + .52]].map(q => a.at(q[0], 1.7, q[1]).join()).join('L'); s += `<path class="tick" style="animation-delay:${i * .5}s" pathLength="1" d="M${p}" fill="none" stroke="${C('#1f9d57', 't')}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`; } }
    const [x, y] = a.at(1.6, 3.3, 0); // pencil on the grass
    s += `<g transform="translate(${x} ${y}) rotate(-26.5)"><path d="M-46,-7h80v7h-80z" fill="${C('#ff8a3c', 't')}"/><path d="M-46,0h80v7h-80z" fill="${C('#ff8a3c', 'l')}"/><path d="M34,-7l20,7l-20,7z" fill="${C('#ffe0b8', 't')}"/><path d="M47,-2.4l7,2.4l-7,2.4z" fill="#23264d"/><path d="M-58,-7h12v14h-12z" fill="${C('#ef3f7f', 'l')}"/></g>`;
    return s; },
  split(a) { let s = pave(a, '#ffd9b0');
    s += a.cyl(2.1, 2, 0, 1.45, 1.7, '#fff1dc');
    for (let i = 0; i < 7; i++) { const t = Math.PI * (i + .5) / 7, [cx, cy] = a.at(2.1, 2, .45), rx = 1.45 * U * 1.414, px = cx - Math.cos(t) * rx, py = cy + Math.sin(t) * rx / 2, w = 7 * Math.sin(t) + 2; s += i === 3 ? `<path d="M${f1(px - 9)},${f1(py + 14)}v-38h18v38z" fill="${C('#7a3b2e', 'l')}"/>` : `<path d="M${f1(px - w)},${f1(py)}v-30h${f1(w * 2)}v30z" fill="${win()}"/>`; }
    const cols = ['#ef3f7f', '#ffc629', '#2f9fd0', '#35b27a'], cut = [0, .34, .59, .8, 1], order = [2, 1, 3, 0]; // pie-chart roof, one slice pulled out
    const slice = (i, z, f) => { const a0 = cut[i] * 6.283 - 1.2, a1 = cut[i + 1] * 6.283 - 1.2, m = (a0 + a1) / 2, k = i === 0 ? .32 : .04, ox = 2.1 + Math.cos(m) * k, oy = 2 + Math.sin(m) * k, pts = [[ox, oy, z]]; for (let q = 0; q <= 10; q++) { const t = mix(a0, a1, q / 10); pts.push([ox + Math.cos(t) * 1.75, oy + Math.sin(t) * 1.75, z]); } return poly(pts.map(p => offp(a, p)), C(cols[i], f)); };
    for (const i of order) { for (let z = 1.7; z < 2.05; z += .07) s += slice(i, z, 'l'); s += slice(i, 2.1, 't'); }
    return s + a.cyl(.6, 3.7, 0, .28, .3, '#ffffff', '#ffc629') + a.cyl(3.7, 3.5, 0, .28, .3, '#ffffff', '#ffc629'); },
  folio(a) { let s = pave(a, '#ffc2d6'); const c = [['#ffffff', '#33457a'], ['#6a5be0', '#ffffff'], ['#23264d', '#6ee7f7']];
    for (let i = 0; i < 3; i++) { const x = .12 + i * 1.36, y = 1.1, h = 1.7 + i * .5, w = 1.22, f = y + .25, t = .8 + h, L = (x0, x1, z0, z1, c) => a.L(f, x + x0, x + x1, z0, z1, c);
      s += a.box(x + .15, y + .06, 0, .1, .1, .9, '#33457a') + a.box(x + .95, y + .06, 0, .1, .1, .9, '#33457a') + a.box(x, y, .8, w, .25, h, '!' + c[i][0]);
      s += L(.12, .5, t - .6, t - .14, i ? '!#ffc629' : '!#ef3f7f') + L(.6, 1.1, t - .3, t - .18, '!' + c[i][1]) + L(.6, .95, t - .52, t - .4, '!' + c[i][1]);
      for (let q = 0; q < 2 + i; q++) s += L(.12, q % 2 ? .8 : 1.1, t - .95 - q * .32, t - .82 - q * .32, '!' + c[i][1]); }
    const [x, y] = a.at(2.1, 3, 0); s += `<g transform="translate(${x} ${y}) scale(1 .5)" fill="none" stroke="${C('#ffffff', 't')}" stroke-width="3">${[0, 45, 90, 135].map(r => `<ellipse rx="27" ry="10" transform="rotate(${r})"/>`).join('')}<circle r="4"/></g>`; // kolam
    return s; },
  transit(a) { let s = pave(a, '#c5cbe0');
    s += a.box(.2, .3, 0, 3.8, 1.9, 2, '#ff9f43') + a.gable(.1, .2, 2, 4, 2.1, .7, '#5468c4', '#ff9f43');
    for (let i = 0; i < 2; i++) s += a.L(2.2, .45 + i * 1.8, 1.95 + i * 1.8, 0, 1.5, '#23264d') + poly([[.45 + i * 1.8, 2.2, 1.2], [1.95 + i * 1.8, 2.2, 1.2], [1.95 + i * 1.8, 2.2, 1.5], [.45 + i * 1.8, 2.2, 1.5]].map(p => offp(a, p)), 'var(--g0)');
    s += a.winR(4, .5, 2, .6, 1.5, 3, 1) + a.top(.3, 3.05, .01, 3.6, .06, '#ffffff');
    return s + truck(...off(a, .25, 2.35), '#ef3f7f') + truck(...off(a, 2.1, 3.25), '#19a7a0'); },
};
Object.assign(B, {
  air(a) { let s = pave(a, '#d6f0c2');
    s += a.box(.5, .7, 0, 3.1, 2.3, 1.5, '#ffffff') + a.L(3, .75, 1.35, 0, 1, '#2f7fb8') + a.winL(3, 1.6, 3.5, .35, 1.25, 3, 1) + a.winR(3.6, .8, 2.9, .35, 1.25, 3, 1) + a.box(.35, .55, 1.5, 3.4, 2.6, .16, '#6fd0f5');
    s += a.box(1, 1.7, 1.66, .16, .16, .5, '#33457a') + a.box(3, 1.7, 1.66, .16, .16, .5, '#33457a') + a.box(.45, 1.6, 2.1, 3.3, .3, 2, '#ffffff');
    const [x, y] = a.at(2.1, 1.9, 2.35), pt = t => `${f1(-Math.cos(t) * 1.4 * 100) / 100},${f1(-Math.sin(t) * 1.4 * 100) / 100}`; // the dial
    s += `<g transform="matrix(${U} ${U / 2} 0 ${Z} ${x} ${y})" fill="none">` + ['#35b27a', '#a7dc62', '#ffc629', '#ff8a3c', '#ef3f5f'].map((c, i) => `<path d="M${pt(Math.PI * i / 5)}A1.4,1.4 0 0 1 ${pt(Math.PI * (i + 1) / 5)}" stroke="${C('!' + c, 'l')}" stroke-width=".42"/>`).join('') + `<g class="needle"><path d="M-.1,0L0,-1.15L.1,0Z" fill="#23264d"/></g><circle r=".17" fill="#23264d"/></g>`;
    return s + tree(...off(a, .5, 3.75), .65) + tree(...off(a, 3.7, 3.75), .65); },
  lift(a) { let s = pave(a, '#ffc9b8');
    s += a.box(.4, .6, 0, 3.4, 2.4, 1.9, '#ff6f4e') + a.L(3, .6, 1.4, 0, 1.25, '#23264d') + a.winL(3, 1.6, 3.7, .3, 1.7, 3, 1) + a.winR(3.8, .7, 2.9, .3, 1.7, 3, 1) + a.box(.25, .45, 1.9, 3.7, 2.7, .18, '#ffffff');
    s += a.box(1.25, 1.7, 2.08, .14, .14, 1, '#33457a') + a.box(2.8, 1.7, 2.08, .14, .14, 1, '#33457a');
    const disc = (x, r, w, c) => { let q = ''; for (let k = 0; k <= 6; k++) { const [cx, cy] = a.at(x + w * k / 6, 1.77, 3.2); q += `<circle transform="matrix(${U} ${-U / 2} 0 ${Z} ${cx} ${cy})" r="${r}" fill="${C(c, k < 6 ? 'l' : 'r')}"/>`; } return q; };
    s += `<g class="bob">` + disc(.35, .55, .18, '#ffc629') + disc(.62, .85, .24, '#5468c4') + a.box(.2, 1.7, 3.14, 3.8, .13, .13, '#d5dce8') + disc(3.1, .85, .24, '#5468c4') + disc(3.42, .55, .18, '#ffc629') + `</g>`; // the barbell
    return s + a.box(.7, 3.4, 0, 1.3, .4, .35, '#33457a', '#ef3f7f') + a.cyl(2.9, 3.6, 0, .24, .18, '#5468c4') + a.cyl(3.5, 3.6, 0, .18, .14, '#ffc629'); },
});
const vacant = (x, y) => { const a = pen(x, y); return a.top(0, 0, 0, 4.2, 4.2, G.plot) + a.box(1.3, 1.4, 0, 1.2, .8, .3, '#c9603f') + a.box(1.5, 1.5, .3, .8, .6, .3, '#c9603f') + tree(x + .7, y + .8, .8) + tree(x + 3.6, y + 3.4, .7); }; // waiting for the next project
const org = new WeakMap();
const off = (a, x, y) => { const o = org.get(a); return [x + o[0], y + o[1]]; };
const offp = (a, p) => { const o = org.get(a); return [p[0] + o[0], p[1] + o[1], p[2]]; };
function building(id, ox, oy) { const a = pen(ox, oy); org.set(a, [ox, oy]); seed = 11 + id.length * 97 + id.charCodeAt(0); return B[id](a); }

/* ---------- the big name on the hill ---------- */
const FONT = { N: ['1...1', '11..1', '1.1.1', '1.1.1', '1..11', '1...1', '1...1'], I: ['1', '1', '1', '1', '1', '1', '1'], K: ['1..1', '1..1', '1.1.', '11..', '1.1.', '1..1', '1..1'], H: ['1..1', '1..1', '1..1', '1111', '1..1', '1..1', '1..1'], L: ['1...', '1...', '1...', '1...', '1...', '1...', '1111'] };
function sign(word) { const v = .66, cols = ['!#ef3f7f', '!#ffc629', '!#ffffff', '!#ff7d5c', '!#6fd0f5', '!#ffc629'], a = pen(0, 0); let s = '';
  s += a.box(-6.2, -2.5, 0, 3.6, 22, .8, '#5bb046') + a.box(-5.4, -1.8, .8, 2.2, 20.4, .8, '#6cc04f');
  let y = 18.2, out = []; [...word].forEach((ch, n) => { const g = FONT[ch], w = g[0].length; let q = '';
    for (let r = 6; r >= 0; r--) for (let i = w - 1; i >= 0; i--) if (g[r][i] === '1') { const z = 1.6 + (6 - r) * v, yy = y - (i + 1) * v; q += a.box(-4.6, yy, z, .5, v, v, cols[n]); }
    out.push(q); y -= (w + 1.6) * v; });
  // far letters first, so near ones overlap them
  return s + out.reverse().map((q, i) => `<g class="letter" stroke-width=".6">${q}</g>`).join('') ; }

/* ---------- roads and walking routes ---------- */
const RX = i => 6 * i + .8, RY = j => 6 * j + .8;
const upto = [...Array(COLS + 1).keys()], CROSS = { 1: upto.filter(i => i !== 2), 2: upto.filter(i => i % 2 === 0) }; // which cross streets exist below road row j
function roads() { const a = pen(0, 0); let e = '', s = '';
  const strip = (x, y, w, d) => { e += a.top(x - .12, y - .12, 0, w + .24, d + .24, G.edge); s += a.top(x, y, 0, w, d, G.road); };
  for (const j of [1, 2, 3]) strip(j === 1 ? 0 : -40, 6 * j, j === 1 ? 70 : 110, 1.6);
  for (const j of [1, 2]) for (const i of CROSS[j]) strip(6 * i, 6 * j, 1.6, 6);
  strip(0, 18, 1.6, 40); strip(24, 18, 1.6, 40);
  for (const j of [1, 2, 3]) for (let x = 2; x < 6 * COLS; x += 1.5) s += a.top(x, 6 * j + .75, 0, .7, .1, '#ffd9c2');
  return e + s; }
function graph() { const g = {}, add = (p, q, w) => { (g[p] ||= {})[q] = w; (g[q] ||= {})[p] = w; }, pos = {};
  for (const j of [1, 2, 3]) for (const i of upto) pos[`c${i}${j}`] = [RX(i), RY(j)];
  for (const j of [1, 2, 3]) for (let i = 0; i < COLS; i++) { const p = owner(i, j - 1), c = `c${i}${j}`, n = `c${i + 1}${j}`; if (!p) { add(c, n, 6); continue; } pos[p.id] = [RX(i) + 3, RY(j) - .5]; add(c, p.id, 3); add(p.id, n, 3); }
  for (const j of [1, 2]) for (const i of CROSS[j]) add(`c${i}${j}`, `c${i}${j + 1}`, 6);
  return { g, pos }; }
function route(from, to) { const { g, pos } = graph(), D = { [from]: 0 }, prev = {}, todo = new Set(Object.keys(g));
  while (todo.size) { let u = null; for (const k of todo) if (D[k] !== undefined && (u === null || D[k] < D[u])) u = k; if (u === null || u === to) break; todo.delete(u);
    for (const v in g[u]) if (D[u] + g[u][v] < (D[v] ?? 1e9)) { D[v] = D[u] + g[u][v]; prev[v] = u; } }
  const path = [to]; while (path[0] !== from) path.unshift(prev[path[0]]); return { path: path.map(k => pos[k]), blocks: D[to] / 6 }; }

/* ---------- everything together ---------- */
const layer = (x, y) => { const b = y < 0 ? -1 : (((y % 6) + 6) % 6) < 1.65 ? Math.floor(y / 6) - .5 : Math.floor(y / 6); return b * 1000 + x * 10 + y * .01; };
function backdrop() { let s = `<rect x="-3000" y="-1400" width="6200" height="1700" fill="url(#sky)"/>`; seed = 5;
  for (let i = 0; i < 260; i++) s += `<circle cx="${f1(rnd() * 3600 - 1700)}" cy="${f1(-rnd() * 700 - 160)}" r="${f1(rnd() * 1.6 + .8)}" fill="#fff" style="opacity:var(--n)"/>`;
  s += `<g id="sun"><circle r="42" fill="#fff3b8"/></g>`;
  const ridge = (base, amp, col, f, k) => { let d = `M-3000,${base + 260}`; for (let x = -3000; x <= 3200; x += 40) d += `L${x},${f1(base - amp * (.5 + .3 * Math.sin(x / 210 + k) + .22 * Math.sin(x / 83 + k * 2) + .1 * Math.sin(x / 37 + k)))}`; return `<path d="${d}L3200,${base + 260}Z" fill="${C(col, f)}"/>`; };
  s += ridge(-90, 190, '#a8d5cf', 't', 1.2) + ridge(-80, 130, '#7cc3a2', 't', 3.9) + ridge(-60, 70, '#5cb06f', 't', .4);
  s += `<rect x="-3000" y="-86" width="6200" height="3000" fill="${C(G.grass, 't')}"/>`;
  const a = pen(0, 0), pads = ['#8ad154', '#5fb648', '#a7dc62', '#57ad52']; // paddy fields around the town
  for (const [x, y, w, d] of [[-14, 0, 6, 8], [-14, 9, 6, 7.8], [-22, 4, 7, 12.8], [-14, 20.6, 13, 6], [-9, 27.5, 8, 7], [2.6, 21, 7, 6], [10.4, 21, 6, 6], [17.4, 21, 6, 6], [3, 28, 9, 7], [13, 28, 10, 7], [27, 21, 8, 6], [27, 14.6, 6, 3], [34, 8.4, 9, 9], [27, 8.4, 6, 3], [27, 0, 7, 5.4], [35, -4, 8, 9.6], [20, -8, 9, 5], [30, -9, 9, 7], [8, -9, 6, 5], [27, 28, 12, 9], [44, -4, 10, 9.6], [44, 8.4, 9, 9], [-32, 6, 9, 11], [-24, 20.6, 9, 9], [-20, 30, 10, 10], [-9, 36, 8, 10]]) {
    if (x + w > 25.6 && x < 6 * COLS + 1.6 && y < 19.6 || x + y < -1 || x + y + d < 0 || x < -14 && y < 4) continue; const c = pads[Math.floor(rnd() * 4)]; s += a.top(x, y, 0, w, d, c); for (let q = .7; q < d; q += .9) s += a.top(x + .3, y + q, 0, w - .6, .12, '#4a9e45'); }
  return s; }
function scene(opt) { opt = opt || {}; const items = [], put = (x, y, svg) => items.push([layer(x, y), svg]);
  for (const p of PROJECTS) { const x = 6 * p.plot[0] + 1.7, y = 6 * p.plot[1] + 1.7, a = pen(x, y), [tx, ty] = a.at(2.1, 2.1, 0);
    const wrap = opt.interactive ? [`<g class="b" id="b-${p.id}" data-id="${p.id}" tabindex="0" role="button" aria-label="${p.name}">`, `</g>`] : [`<g>`, `</g>`];
    items.push([layer(x, y + .5) + .001, wrap[0] + building(p.id, x, y) + wrap[1], tx, ty]); }
  const built = x => x > 25.6 && x < 6 * COLS + 1.6;
  for (let i = 0; i < COLS; i++) for (let j = 0; j < 3; j++) if (!owner(i, j)) put(6 * i + 1.7, 6 * j + 2.2, vacant(6 * i + 1.7, 6 * j + 1.7));
  for (const [x, y, s] of [[3, .9, 1], [5.8, .5, .8], [9, .3, 1.1], [15, .6, .9], [22, .8, 1], [12.8, 7.8, .9], [12.6, 9.6, 1.1], [12.8, 11.2, .8], [6.8, 14, 1], [6.7, 16, .9], [18.8, 14, .9], [18.7, 16.4, 1.1], [26.6, 7.9, 1], [26.6, 12, .8], [26.8, 18.6, 1], [2.4, 20.2, .8], [16, 20.3, .8], [-1.4, 3, 1], [-1.6, 14, .9], [32, 6.6, .9], [40, 6.4, 1], [-16, 18.2, 1]]) if (!built(x) || y < 1.5) put(x, y, tree(x, y, s));
  for (const [x, y, h, l] of [[-1.2, 7.5, 96, 12], [-1.4, 10.2, 80, -10], [6.8, 3.2, 100, 10], [12.7, 3.6, 92, -12], [18.8, 2.4, 104, 12], [24.8, 3, 90, 12], [26.9, 10, 100, 14], [6.7, 15, 88, -9], [9.4, 20.4, 96, 12], [22, 20.4, 90, -10], [-2, 20.4, 100, 10], [30, 7, 92, 10], [6 * COLS + 2.6, 4, 96, 12], [6 * COLS + 2.4, 16, 90, 10], [6 * COLS - 2, .8, 88, -10]]) if (!built(x) || y < 1.5) put(x, y, palm(x, y, h, l));
  for (const j of [1, 2, 3]) for (const i of upto) put(6 * i + 1.75, 6 * j + 1.6, lamp(6 * i + 1.72, 6 * j + 1.6));
  const run = (y, cls, svg) => items.push([(Math.floor(y / 6) - .5) * 1000 + 500, `<g class="${cls}">${svg}</g>`]);
  run(6.9, 'v1', auto(0, 6.95)); run(12.9, 'v2', truck(0, 12.75, '#5468c4')); run(18.9, 'v3', auto(0, 18.95));
  items.sort((p, q) => p[0] - q[0]);
  return `<g id="ground">${backdrop()}${roads()}</g><g id="hill">${sign('NIKHIL')}</g><g id="route"></g><g id="items">${items.map(i => `<g data-k="${i[0]}">${i[1]}</g>`).join('')}</g><g id="rain"></g><g id="tags"></g>`; }
const DEFS = `<defs><linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" y1="-520" x2="0" y2="-90"><stop offset="0" stop-color="var(--s0)"/><stop offset="1" stop-color="var(--s1)"/></linearGradient><radialGradient id="lamp"><stop offset="0" stop-color="#ffd27a" stop-opacity=".62"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>`;
const go = (a, b) => `from{transform:translate(${a * U}px,${a * U / 2}px)}to{transform:translate(${b * U}px,${b * U / 2}px)}`;
const CSS = `.smoke{animation:smoke 4.2s linear infinite;opacity:0}@keyframes smoke{0%{transform:translate(0,0);opacity:0}15%{opacity:.75}100%{transform:translate(16px,-62px);opacity:0}}.bob{animation:bob 2.6s ease-in-out infinite alternate}@keyframes bob{to{transform:translateY(-11px)}}.sway{animation:sway 4s ease-in-out infinite alternate}@keyframes sway{from{transform:rotate(-2deg)}to{transform:rotate(3deg)}}.spin{animation:spin 1.6s ease-in-out infinite alternate}@keyframes spin{from{transform:scaleX(1)}to{transform:scaleX(-1)}}.drift{animation:drift 7s ease-in-out infinite alternate}@keyframes drift{from{transform:translateX(-10px)}to{transform:translateX(26px)}}.drop{animation:drop 1.2s linear infinite}@keyframes drop{from{transform:translateY(0);opacity:1}to{transform:translateY(34px);opacity:0}}.needle{animation:needle 5s ease-in-out infinite alternate}@keyframes needle{from{transform:rotate(-58deg)}to{transform:rotate(34deg)}}.blink{animation:blink 1.4s steps(2) infinite}@keyframes blink{50%{opacity:.25}}.pulse{stroke-dasharray:100;animation:pulse 2.6s linear infinite}@keyframes pulse{from{stroke-dashoffset:100}to{stroke-dashoffset:-100}}.v1{animation:v1 34s linear infinite -26s}@keyframes v1{${go(62, 1)}}.v2{animation:v2 46s linear infinite -21s}@keyframes v2{${go(-36, 66)}}.v3{animation:v3 40s linear infinite -15s}@keyframes v3{${go(-36, 66)}}@media(prefers-reduced-motion:reduce){*{animation:none!important}.v1,.v2,.v3{transform:translate(${10 * U}px,${5 * U}px)}}`;

root.Town = { PROJECTS, COLS, scene, building, palette, lightAt, route, graph, layer, pen, X, Y, DEFS, CSS, U, Z, truck };
if (typeof module !== 'undefined') module.exports = root.Town;
})(typeof window !== 'undefined' ? window : globalThis);
