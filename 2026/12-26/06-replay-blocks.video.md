# Moving blocks behave when you rewind

## Summary

While you drag the timeline of a replay, the moving blocks stay where they were instead of jumping back to the start.

## Commits

### [d5cfd34](https://github.com/MichaelHoste/xmoto.io/commit/d5cfd34b388eefdf7b5e716d2e9b9529f5ec7d8a) Watched replays: the blocks moved by the physics or a script stay in place while the timeline is dragged back (they were drawn at the start of the level until it was released)

2026-12-26, Michaël Hoste, +10 −6 lines

## Video

**Shown as:** 2 videos side by side, playing together

**Before:** `6a708dc`<br>
**After:** `d5cfd34`

The record of level 4304 (the ball), the timeline held and dragged back slowly. Before: the ball is drawn at its start. After: it stays in place.
