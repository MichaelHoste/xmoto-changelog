# Everything is smoother

## Summary

On fast screens, the camera, the scenery and the particles move at every image, not only the bike. Replays are smoother too.

## Commits

### [0d7b89c](https://github.com/MichaelHoste/xmoto.io/commit/0d7b89c2e83816d856876aadd615b5dbc2b0a9a8) Smoother drawing between the steps of the physics, smoother replays

2026-12-23, Michaël Hoste, +317 −229 lines

> - Everything that moves is drawn between its last 2 steps (Physics#remember,
>   between*): the camera, the blocks and entities moved by the scripts or the
>   physics, the particles, not only the bikes
> - The bike doesn't jump anymore for one image when it changes direction, nor
>   at the flower
> - Replays and ghosts use every state on a Hermite curve (X-Moto uses 1 state
>   out of 2, on a curve that isn't regular), and their wheels turn smoothly
> - README: the video recorded again

## Video

**Shown as:** 2 videos side by side, playing together

**Before:** `9aa9371`<br>
**After:** `0d7b89c`

Level 943 at speed, close to the bike, 5 times slower. Before: the scenery shakes against the bike. After: it glides.
