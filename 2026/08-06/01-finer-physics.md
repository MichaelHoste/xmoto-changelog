# Finer physics

## Summary

The physics now runs 100 times per second, and blocks with complicated shapes are handled: levels like [LanAbend](https://xmoto.io/?level=1187), which refused to open, can be played.

## Commits

### [b486534](https://github.com/MichaelHoste/xmoto.io/commit/b4865343b0af19e226b4946209a486c897a8ee11) Improve physics

2026-08-06, Michaël Hoste, +219 −64 lines

> * Use better values for physics simulation (100 steps/s like Trackmania)
>  *  Implement multiple kinds of collisions (polygons, rectangles, edges and chains)
>  * Warnings/Errors for deduped vertices, collinear vertices and shapes that intersects
>  * Fix bug of Chains using split on sharp folds (bug on level 1187).

### [3baff70](https://github.com/MichaelHoste/xmoto.io/commit/3baff707e4158830efeee62cd9f7eb78091fdac5) Physics: split polygons (to avoid convex then to have max 12 vertices). Use https://github.com/schteppe/poly-decomp.js/

2026-08-09, Michaël Hoste, +70 −11 lines

> * Use decomp.quickDecomp (https://github.com/schteppe/poly-decomp.js/)
>
> * When calling `create_polygons_collisions`, make sure the polygon is convex first by splitting it if needed, then split it again by making it Settings.maxPolygonVertices

### [db19564](https://github.com/MichaelHoste/xmoto.io/commit/db195648f836e76d087ad72837e478ea9e47163d) A more concave polygon division strategies

2026-08-09, Michaël Hoste, +333 −23 lines

> * poly-partition-js 1.2 (Hertel-Mehlhorn), seems good, fast, and manage holes.
>  * Bayazit decomposition : manage polygon with intersect vertices (for fallback)

### [ba7812e](https://github.com/MichaelHoste/xmoto.io/commit/ba7812ed595547e678d2f027afe3cf4999339174) Ignore blocks with less than 3 vertices from xml files (and warn)

2026-08-11, Michaël Hoste, +11 −4 lines
