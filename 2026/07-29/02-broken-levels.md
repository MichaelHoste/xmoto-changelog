# Broken levels open again

## Summary

Levels with badly written coordinates, points on top of each other or missing textures no longer crash.

## Commits

### [b67d4c8](https://github.com/MichaelHoste/xmoto.io/commit/b67d4c8d02c2fceaf06e2bb4662ea072cce6ce5a) Fix parsing coordinates for problematic levels with x,y values as "--0.1234"

2026-07-29, Michaël Hoste, +10 −6 lines

### [8a5ccc7](https://github.com/MichaelHoste/xmoto.io/commit/8a5ccc7ab7a18381ea88bad9c23c74ad711e1f29) Fix box2D assertion error that has no JS stack when triggered

2026-07-29, Michaël Hoste, +7 −2 lines

### [b8cc6bc](https://github.com/MichaelHoste/xmoto.io/commit/b8cc6bce9214a16fe98ef1ec554d81a2a658db57) Deduplicate vertices that were too close (makes box2D trigger an error). Could also be useful later for optimizing shapes

2026-07-29, Michaël Hoste, +37 −5 lines

### [e63fb2d](https://github.com/MichaelHoste/xmoto.io/commit/e63fb2d83779c8f169da0ba06a5feb95c1e8664b) Fix JS errors when no texture for Block

2026-07-30, Michaël Hoste, +2 −1 lines
