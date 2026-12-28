# Grass that follows the ground

## Summary

The edges bend with the ground in one continuous band, like in X-Moto, instead of being a row of small squares. The textures also get closer to their real size.

## Commits

### [d38db23](https://github.com/MichaelHoste/xmoto.io/commit/d38db23323f61e9cc879eb6a3c042114b170946f) Better Edge texture scaling (using `depth` and `scale` properties) to have correct results almost everywhere

2026-05-31, Michaël Hoste, +1 −1 lines

### [20e443a](https://github.com/MichaelHoste/xmoto.io/commit/20e443a58b264da707dce92f4dcf19371aaad2ee) Improve blocks/limits scale

2026-06-02, Michaël Hoste, +9 −9 lines

### [0d80d2d](https://github.com/MichaelHoste/xmoto.io/commit/0d80d2d302a55b995fadbdb90f350c2fe4e79092) New Edges behavior : closer to true Xmoto : polygon/MeshGeometry with texture and geometry INSTEAD of lots of squares with PIXI.Graphics()

2026-06-02, Michaël Hoste, +195 −52 lines

## Image

**Shown as:** slider to drag, 2 images

**Before:** `77b5354` (compile `src/` first: `bin/xmoto.js` is older)<br>
**After:** `0d80d2d` (compile `src/` first: `bin/xmoto.js` is older)

A curved hill with grass, close, on level 1 or 1010. Before: a row of small squares. After: a continuous band.
