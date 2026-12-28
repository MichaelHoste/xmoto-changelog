# The list opens at once

## Summary

The list of 3,369 levels opens instantly, even on a phone, and takes the dark look of the game.

## Commits

### [f28ccda](https://github.com/MichaelHoste/xmoto.io/commit/f28ccdae86766a88c76a3ec8ff4b352f729dcfb6) The list of levels in the dark glass of the game: rounded rows, blue outlined Open; denser on a phone, lighter play buttons in a column, the scrollbar down to the bottom

2026-12-20, Michaël Hoste, +129 −87 lines

### [569f92b](https://github.com/MichaelHoste/xmoto.io/commit/569f92bd407620fc5c7f02512e04bbda9e0fd525) Level picker: only the rows near the view in the page, fast to open and to move with the arrows

2026-12-20, Michaël Hoste, +91 −68 lines

> - A spacer gives the list its full height, and only the levels near the view (about 3 pages, ~60 rows) are in the page: a row is made the first time it comes near the view (LevelPicker#row), then kept; render runs on scroll, resize and selection (was all 3,369 rows, 37,215 elements)
> - Sorting, filtering and the neighbour arrows work on lists of levels, not on the rows of the page; the height of a row is measured once (ROW_HEIGHT was 30, the rows are 32px, 34 on a phone)
> - 4x slower CPU: first open ~950ms -> ~50ms, later opens ~530ms -> ~35ms, a held arrow key without long tasks (was 40 over 16ms for 40 keys), filter/clear 222/460ms -> 8/9ms
> - The filter waits 50ms without typing (was 100ms): a few ms per filter, up to ~100ms on a phone for the first letters

## Image

**Shown as:** slider to drag, 2 images

**Before:** `31a569a`<br>
**After:** `569f92b`

The list open over level 943, computer.
