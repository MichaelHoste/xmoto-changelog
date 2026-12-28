# Blocks you can push

## Summary

Balls roll, bricks fall and bridges swing: 51 levels have blocks with their own physics, X-Moto's [Chipmunk](https://github.com/slembcke/Chipmunk2D).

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

**Shown as:** video

**Version:** `0893e1d`

Level 4304 (the ball) from 0:18, played by its world record. More: 4129 (the bricks) from 0:14, 4154 (the avalanche) from 0:04. Filmed in the version of the next day, the first one that can start a record in the middle.
