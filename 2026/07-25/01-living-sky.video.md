# A living sky

## Summary

The sky takes the colors of the level, and some of them drift with the wind: two layers of clouds or water that slide over each other. See [Acceleratron 58](https://xmoto.io/?level=1637) or [Traditional X-moto 6](https://xmoto.io/?level=8538).

## Commits

### [172628f](https://github.com/MichaelHoste/xmoto.io/commit/172628fa65f2f1794abd47e463f7bab777e9b6f1) First version of tinted sky and drifted sky (blended). Animated sky is initialized but not yet displayed/updated

2026-07-23, Michaël Hoste, +121 −28 lines

### [f777cf8](https://github.com/MichaelHoste/xmoto.io/commit/f777cf890a4e271eefd9333dde7e1dbcf9c3eb94) Make drifting sky animation possible (it uses and blend water texture on some levels)

2026-07-24, Michaël Hoste, +33 −4 lines

### [2f04879](https://github.com/MichaelHoste/xmoto.io/commit/2f04879f400412f6758168a6db0ac28bdbf7354d) Fix typo in parse_float

2026-07-25, Michaël Hoste, +1 −1 lines

### [d57ce64](https://github.com/MichaelHoste/xmoto.io/commit/d57ce64180e9afdffa9c47fe4bbbde51c0ab10d7) Add wind for the sky and drifted sky (for levels like 8538)

2026-07-25, Michaël Hoste, +6 −4 lines

### [e5fa6ac](https://github.com/MichaelHoste/xmoto.io/commit/e5fa6ac70d337ce036303b5458faedc32a2cdfd6) Don't apply wind to a non-drifted sky

2026-07-25, Michaël Hoste, +3 −1 lines

### [c97d21a](https://github.com/MichaelHoste/xmoto.io/commit/c97d21a7da9bfa7ce73bd212698d04b6beda13d3) Better drifted sky (by pixels), very close to orignal game

2026-07-25, Michaël Hoste, +15 −6 lines

### [fc0b675](https://github.com/MichaelHoste/xmoto.io/commit/fc0b6753e3d4e0f9d2fd8a2dc808c8d30268ccd3) New defaults values for sky (compare to original xmoto code)

2026-07-25, Michaël Hoste, +57 −28 lines

## Video

**Shown as:** 2 videos side by side, playing together

**Before:** `fd7da20` (compile `src/` first: `bin/xmoto.js` is older)<br>
**After:** `fc0b675`

Level 8538, the bike at rest and the sky wide, 8 seconds in a loop. Before: a plain, still sky. After: tinted and drifting. A second clip with level 1637.
