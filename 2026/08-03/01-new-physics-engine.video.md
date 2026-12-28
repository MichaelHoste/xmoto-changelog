# A new physics engine

## Summary

The bike moves to a modern engine, [Planck.js](https://piqnt.com/planck.js/). The game no longer freezes on some complicated levels.

## Commits

### [912f531](https://github.com/MichaelHoste/xmoto.io/commit/912f53114d3d21147afd5e629361390f79d2ab50) Physics migration from Box2DWeb to Planck.js (#16)

2026-08-03, Michaël Hoste, +682 −634 lines

> [Planck.js](https://github.com/piqnt/planck.js/) is a more complete and performant Box2D JS implementation. It has a clean API very similar than [Box2Dweb](https://github.com/hecht-software/box2dweb) with more features.
>
> It's more modern and still maintained: `1.5.0 • Public • Published 4 months ago`
>
> Examples: https://piqnt.com/planck.js/
>
> ## Faster
>
> * Allow to use chain of vertices collision instead of N rectangles with 0-width to simulate a Block.
> * Bounded on TOI computations (Box2Dweb was freezing on some specific cases)
>
> ## More modern
>
> * Developped in TypeScript
> * Nice clean API
>
> ## More features
>
> * More joints: https://piqnt.github.io/planck.js/docs/joint/rope-joint.html
> * Better doc: https://piqnt.github.io/planck.js/docs/
>
> ## Still maintained
>
> * `1.5.0 Published 4 months ago`
>
> ## Other
>
> * Better physics loop, no more fps-related (completely independant on redraw frame rate)
> * Updated textures of rotating checkball (missing transparency)

### [423c2a5](https://github.com/MichaelHoste/xmoto.io/commit/423c2a50fa89acd8946023301f5af9320030b8c2) Improve debug mode representation for Circle physics shapes

2026-08-03, Michaël Hoste, +9 −0 lines

## Video

**Shown as:** 2 videos side by side, playing together

**Before:** `6f2f1e7`<br>
**After:** `423c2a5`

The same keys on level 1010 before and after, about 10 seconds. The two bikes drift apart: they're not the same engine.
