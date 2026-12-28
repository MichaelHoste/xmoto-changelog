# Smoke, fire and X-Moto’s camera

## Summary

Smoke, flames, sparks and stars appear, and the camera moves like in the original.

## Commits

### [26f4433](https://github.com/MichaelHoste/xmoto.io/commit/26f443343746124ed70d0e2c1026b7de8a5e9c01) Original X-Moto physics, camera, Lua scripts and level features

2026-12-16, Michaël Hoste, +103294 −1355 lines

> - Bike physics: port of X-Moto's PlayerLocalBiker with the ODE QuickStep
>   solver and CollisionSystem it uses (bin/Physics/original.xml values),
>   bit-identical to the C++ original (yarn test:physics)
> - Camera: X-Moto's look-ahead, smoothing, active zoom, death follow and
>   script zoom/move/rotation
> - Lua 5.1 interpreter (yarn test:lua) and X-Moto's Game.* API; Scene rules
>   (zones, timers, Tick, events, checkpoints, dynamic blocks/entities)
> - Chipmunk physics blocks (yarn test:chipmunk), particle sources, level
>   music, script messages and arrows
> - Original rider textures restored, tutorial scripts added
> - Level music and engine stop when another level is loaded
> - No eject key (not in the original game)

## Video

**Shown as:** 2 videos side by side, playing together

**Before:** `2b50d4c`<br>
**After:** `26f4433`

Level 11601, the camera on the trees, 5 seconds. Before: trees. After: they burn.
