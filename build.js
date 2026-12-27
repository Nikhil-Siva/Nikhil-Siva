// Redraws the README art from town.js. Run: node build.js
const fs = require('fs'), T = require('./town.js');
fs.mkdirSync(__dirname + '/assets', { recursive: true });
const vars = h => ':root{' + Object.entries(T.palette(h)).map(([k, v]) => k + ':' + v).join(';') + '}';
const hands = h => `.hh{transform:rotate(${(h % 12) * 30}deg)}.mh{transform:rotate(${(h % 1) * 360}deg)}`;
const save = (name, svg) => fs.writeFileSync(`${__dirname}/assets/${name}.svg`, svg);
const wrap = (box, label, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" role="img" aria-label="${label}"><style>${vars(h)}${hands(h)}${T.CSS}</style>${T.DEFS}${body}</svg>`;
const town = T.scene(), tiles = T.PROJECTS.map(p => [p, T.building(p.id, 0, 0)]);
for (const [mode, h, sun] of [['day', 9.5, '700 -300'], ['night', 21.75, '640 -285']]) {
  const label = 'An isometric town where every building is one of Nikhil’s projects, with NIKHIL in giant letters on the hill';
  save('town-' + mode, wrap('-790 -365 1660 1070', label, h, town.replace('id="sun"', `id="sun" transform="translate(${sun})"`)));
  for (const [p, svg] of tiles) save(`${p.id}-${mode}`, wrap('-150 -185 300 330', p.name, h, `<rect x="-150" y="-185" width="300" height="330" rx="18" fill="${mode === 'day' ? '#bfe9f5' : '#1c2c66'}"/>` + svg));
}
console.log(fs.readdirSync(__dirname + '/assets').map(f => f + ' ' + (fs.statSync(__dirname + '/assets/' + f).size / 1024 | 0) + 'k').join('\n'));
