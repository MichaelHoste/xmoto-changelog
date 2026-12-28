# Find your level

## Summary

The endless drop-down is gone. A real list shows the 3,369 levels with their world record; type a few letters to filter it, click a column to sort it.

## Commits

### [e0b7ae4](https://github.com/MichaelHoste/xmoto.io/commit/e0b7ae4dcb0bd570373b57e5c13c01e285105264) List of levels: filter by name, world record of each level

2026-12-17, Michaël Hoste, +956 −3440 lines

> The drop-down of levels is replaced by a button under the game that opens
> a list of the 3369 levels (level_picker.js): number, name and world record
> with a watch button, sortable columns, a filter by name or number (case
> and accents ignored, the matched parts highlighted). Double-click or Enter
> races the record, the watch button or Shift+Enter watches it. While the
> list is open it keeps the keys. The page keeps the level in the URL
> (?level=N&record=watch|race); prev/next walk the levels by number.
>
> build_levels_index.js also writes data/Levels/levels_list.json (number and
> name of each level) and reads the levels in UTF-16.

### [9a33e2f](https://github.com/MichaelHoste/xmoto.io/commit/9a33e2fb8e32ef10ac6865cb01da80e2ebe477ba) Page: no links to adjust the physics, shorter level name

2026-12-17, Michaël Hoste, +1 −29 lines

> The links to adjust the physical parameters are removed (not on this
> branch). The name of the level fades out in 1.7s instead of 2.5s.

### [3c20268](https://github.com/MichaelHoste/xmoto.io/commit/3c20268ccd7475a31d7bfe499a62f44032d8fe15) List of levels: one Open button on a see-through bar, play icons on hover

2026-12-17, Michaël Hoste, +109 −149 lines

> The world record bar above the game is removed (the list and the time
> panel show the record). The footer of the list is one outlined Open button
> (races the record, like a double-click or Enter) on a see-through bar over
> the bottom of the list (blur 3px). A small play button before each time
> (the best run of the player, the world record) slides in on the hovered
> row and watches that run.

### [7deffaf](https://github.com/MichaelHoste/xmoto.io/commit/7deffaf19243c06db0a5f32b6b2501ab4f49755a) List of levels: titles aligned with the values, scrollbar above the bar

2026-12-17, Michaël Hoste, +78 −42 lines

> The titles of the columns end where their values end: the same left border
> as the rows, the width of the scrollbar added to their right padding, the
> sort arrow on the left of the right-aligned titles. Lighter titles (small
> capitals, no grey band). The scrollbar of the list stops above the
> see-through footer. No "current" badge (the current level is in bold).
> The best time of the player is shown once under the chrono (X-Moto shows
> the best of all the profiles / of the profile: one player here).

### [dea7a0c](https://github.com/MichaelHoste/xmoto.io/commit/dea7a0c5d9fc31cefc9b9dcf88fbbfd1a1286519) Game centered in the window, list of levels over the game

2026-12-17, Michaël Hoste, +67 −36 lines

> The game is centered horizontally and vertically in any window (the block
> is as wide as the canvas, ?width= included; the arrows of the previous and
> next levels are outside and get narrower when there is no room; the canvas
> itself is in the middle). The list of levels opens exactly over the canvas
> (same top and bottom, centered on it), or in the middle of a window too
> small. The counters of debug mode are on the left of the "normal mode" link.

### [9b5bc16](https://github.com/MichaelHoste/xmoto.io/commit/9b5bc1619736bdf97ad265d8f725e93612e30489) Game at a third of the window height, list of levels inside the game

2026-12-17, Michaël Hoste, +30 −14 lines

> The free height of the window is 1/3 above the game, 2/3 below. The list
> of levels opens over the game with a margin of 60px on its 4 sides (in the
> middle of the window if there is no room).

### [89f24ab](https://github.com/MichaelHoste/xmoto.io/commit/89f24ab10ff822e0f1cd2059d3b683de425e8dc6) List of levels taller than the game, narrower than it

2026-12-17, Michaël Hoste, +10 −7 lines

> The list opens over the game, 60px inside it on the left and on the
> right, 60px beyond it above and below (in the middle of the window if
> there is no room).

## Video

**Shown as:** video

**Version:** `89f24ab`

The list opens over the game, "snake" is typed, a level is chosen and it starts. About 10 seconds.
