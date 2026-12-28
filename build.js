// Rebuilds README.md and its art from town.js. Run: node build.js
const fs = require('fs'), T = require('./town.js');
fs.mkdirSync(__dirname + '/assets', { recursive: true });
const vars = h => ':root{' + Object.entries(T.palette(h)).map(([k, v]) => k + ':' + v).join(';') + '}';
const hands = h => `.hh{transform:rotate(${(h % 12) * 30}deg)}.mh{transform:rotate(${(h % 1) * 360}deg)}`;
const save = (name, svg) => fs.writeFileSync(`${__dirname}/assets/${name}.svg`, svg);
const wrap = (box, label, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" role="img" aria-label="${label}"><style>${vars(h)}${hands(h)}${T.CSS}</style>${T.DEFS}${body}</svg>`;
const town = T.scene(), tiles = T.PROJECTS.map(p => [p, T.building(p.id, 0, 0)]);
for (const [mode, h, sun] of [['day', 9.5, '700 -300'], ['night', 21.75, '640 -285']]) {
  const label = 'An isometric town where every building is one of Nikhil’s projects, with NIKHIL in giant letters on the hill';
  save('town-' + mode, wrap(`-790 -365 ${1660 + (T.COLS - 4) * 170} ${1070 + (T.COLS - 4) * 105}`, label, h, town.replace('id="sun"', `id="sun" transform="translate(${sun})"`)));
  for (const [p, svg] of tiles) save(`${p.id}-${mode}`, wrap('-150 -185 300 330', p.name, h, `<rect x="-150" y="-185" width="300" height="330" rx="18" fill="${mode === 'day' ? '#bfe9f5' : '#1c2c66'}"/>` + svg));
}
console.log(fs.readdirSync(__dirname + '/assets').map(f => f + ' ' + (fs.statSync(__dirname + '/assets/' + f).size / 1024 | 0) + 'k').join('\n'));

/* README.md */
const site = 'https://nikhil-siva.github.io/Nikhil-Siva/';
const pic = (n, alt, w) => `<picture><source media="(prefers-color-scheme: dark)" srcset="assets/${n}-night.svg"><img src="assets/${n}-day.svg" width="${w}" alt="${alt}"></picture>`;
const cell = p => `<td align="center" width="25%"><a href="https://github.com/${p.repo}">${pic(p.id, p.name, 170)}<br><b>${p.name}</b></a><br><sub>${p.when}</sub></td>\n`;
const rows = []; for (let i = 0; i < T.PROJECTS.length; i += 4) rows.push('<tr>\n' + T.PROJECTS.slice(i, i + 4).map(cell).join('') + '</tr>\n');
const small = ['folio', 'bakery', 'todo', 'weather', 'ttt']; // these skip the "closer look" list
const look = p => `<details>\n<summary><b>${p.name}</b></summary>\n\n${p.text}${p.part && p.part !== 'Solo' ? ' ' + p.part : ''}\n\nMade with ${p.tools.join(', ')}. ${p.live ? `[Open it](${p.live}) or [see the code]` : '[See the code]'}(https://github.com/${p.repo}).\n\n</details>\n`;
fs.writeFileSync(__dirname + '/README.md', `<a href="${site}">${pic('town', 'An animated isometric town where every building is one of my projects, with NIKHIL in giant letters on the hill', '100%')}</a>

# Hi, I’m Nikhil

I’m a second-year computer science student at Amrita Vishwa Vidyapeetham, Coimbatore. The town above is what I’ve built so far, solo and with teams, one building per project. It’s night there if your GitHub is in dark mode.

**[Walk around the town](${site})** to visit each project, change the time of day, make it rain or play tic-tac-toe.

## Who lives where

Pick a building to see its code.

<table>
${rows.join('')}</table>

## A closer look

${T.PROJECTS.filter(p => !small.includes(p.id)).reverse().map(look).join('\n')}
## Say hello

I like full-stack work and hackathons, and I’m always up for a team project: [nikhilsiva457@gmail.com](mailto:nikhilsiva457@gmail.com)
`);
