# Fine textures without the noise

## Summary

Textures drawn very small are smooth instead of flickering: see [Dark Caves](https://xmoto.io/?level=5096).

## Commits

### [19aaff7](https://github.com/MichaelHoste/xmoto.io/commit/19aaff714377d205d513ea237f909765d82fede4) Textures with mipmaps like X-Moto (FM_MIPMAP), except the bike, the rider and the edges

2026-12-20, Michaël Hoste, +29 −16 lines

> - Assets#texture(name, options = {}): every texture of the level comes from it, with mipmaps unless { mipmaps: false } (the bike, the rider and the edges: FM_LINEAR in X-Moto); the opaque skies and the alpha-tested sprites keep the mipmaps of the texture they copy (Assets.copy)
> - A texture drawn smaller than its file is averaged like in X-Moto instead of picking one pixel: the Notebook block of level 5096 (scale 10) is a faint striped band again instead of thick streaks, the snowflakes of level 13749 are faint dots
> - Checked against X-Moto 0.6.3 (50 tests at 800x600): 12 tests closer, none further; the canvas renderer is unchanged (no mipmaps in a 2D canvas)
> - Cost, 25 levels: no measurable change on a Mac GPU; +10% per frame and +33ms at the first frame on a software GPU (a pessimistic stand-in for a weak phone); +1MB of textures on average (10.2MB at most)

## Image

**Shown as:** slider to drag, 2 images

**Before:** `cad4aab`<br>
**After:** `19aaff7`

Level 5096, the thin block with the Notebook texture (x = 19): stripes before, a soft band after.
