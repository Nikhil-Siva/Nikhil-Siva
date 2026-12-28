# Adding a project to the town

Everything comes from `town.js`. `README.md` and `assets/` are generated, so don't edit them by hand.

1. Add an entry at the end of `PROJECTS` in `town.js` (oldest first). Fill in `id`, `name`, `plot`, `when`, `repo`, `live` (only if the site really loads), `tools`, `text` and `part`.
   - `text`: one to three plain sentences on what it does, taken from the repo's README and code.
   - `part`: `Solo`, or what Nikhil did in a team project, going by his own commits. Leave it out if it isn't clear.
2. Pick a `plot` `[column, row]`. Rows are 0 to 2 (back to front). Use an empty plot in the last column first, then start a new column. The roads, lamps and camera adjust to the number of columns.
3. Draw the building: add a function under the same `id` in `Object.assign(B, { ... })`. A plot is 4.2 by 4.2 units. Start with `pave(a, colour)`, draw back to front, and make the shape say what the project is about (a dial for air quality, a barbell for a workout app). Keep it under about 5 units tall.
4. In `index.html`, add the `id` to `lift`, the height of the name tag. 170 is the default.
5. Run `node build.js`, then look at `assets/town-day.svg`, `assets/town-night.svg` and `index.html` in a browser. Check that the building isn't hidden, its tag sits above it, and clicking it walks there.

To change the words about a project, edit its entry and run `node build.js` again.

## Left out on purpose

- Private repositories. Never name or describe them here.
- This repository.
- Forks with no commits by Nikhil, empty repositories, and course exercises with nothing to show.
- `Nikhil-Siva/webdev-portfolio` and `Nikhil-Siva/Sample-portfolio` are already covered by "Portfolio sites".
