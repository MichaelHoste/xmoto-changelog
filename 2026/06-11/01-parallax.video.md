# Scenery in the distance

## Summary

Levels get their background and foreground layers, which move at their own speed as you ride. [Green Hill Zone Act 1](https://xmoto.io/?level=943) finally has its hills.

## Commits

### [1636fdd](https://github.com/MichaelHoste/xmoto.io/commit/1636fdd5cb085c1879689ead90e35e89e65be79a) Blocks: load islayer and layerid in prevision for http://wiki.xmoto.tuxfamily.org/index.php?title=Others_tips_to_make_levels#Parallax_layers

2026-05-31, Michaël Hoste, +13 −6 lines

### [70aae4c](https://github.com/MichaelHoste/xmoto.io/commit/70aae4c846f0e5514f227afa1751da1e8c1231cf) Move layer logic from camera to Layers

2026-06-09, Michaël Hoste, +51 −49 lines

### [b62d053](https://github.com/MichaelHoste/xmoto.io/commit/b62d053c1e77564874dac5c0973530bed5d6d5db) Add parallax layers + PIXI labels + improve Blocks/Edge z position (#14)

2026-06-11, Michaël Hoste, +248 −113 lines

> * Assign Blocks / Edges to correct Layer (parallax or front/back/game) + manage collisions better
>
> * Comment level options from dom (could be why it's sometimes slow on Chrome?) + allow to change width/height from URL to compare 1/1 with original XMoto
>
> * Add one scale container for each parallax, independant of containers of game for easiest parallax computations
>
> * Fix AABB for parallax layers
>
> * Add PixiJS labels for edges and moto/rider parts
>
> * Parallax now work correctly for x=1.0 too, even with different zoom levels, and clipping works too
>
> * Add extra delta_x to align parallax x position perfectly with original X-Moto
>
> * Add interesting levels in the index.html list
>
> * Scale a bit better the blocks textures

## Video

**Shown as:** 2 videos side by side, playing together

**Before:** `70aae4c`<br>
**After:** `b62d053`

The first 5 seconds of level 943 with the same keys. Before: an empty sky. After: the layers of hills sliding behind the bike.
