# The game wakes up

## Summary

After years of sleep, XMoto runs on today's tools ([PixiJS](https://pixijs.com) 8) and the levels with a lot of grass are far faster. A beaten ghost no longer stays frozen on the screen.

## Commits

### [2fa52bf](https://github.com/MichaelHoste/xmoto.io/commit/2fa52bfb76a198c38e1be5f1d2f8d7cbefdc89e4) Fix performance issues (edges with masking, replaced by `beginTextureFill`) (#11)

2026-05-30, Michaël Hoste, +93 −124 lines

> * Optimize Rider sprites (don't rassign constants)
>
> * Refactor Camera (less b2AABB creation)
>
> * Refactor moto code to avoid too many variables assignment at each frame
>
> * Update xmoto.js
>
> * Bump PixiJS from 5 to 6
>
> * Improve code to fix bug when ghost sprite stayed displayed when a better score was created (duplicate sprite)
>
> * Improve and simplify edges with "beginTextureFill" (WAYYY more performant than masks)
>
> * Refactor "compute_aabb"  for blocks/edges to make it cleaner
>
> * Revert one-line change

### [3b663e4](https://github.com/MichaelHoste/xmoto.io/commit/3b663e4e5ca8314076a8bf69707869d89eddad5f) Same optimization as edges but for blocks (not so critical but free optimization)

2026-05-30, Michaël Hoste, +23 −25 lines

### [acdede1](https://github.com/MichaelHoste/xmoto.io/commit/acdede153bedfd82a7e6379f129b38575483cb6d) Bump PixiJS to 7 + add Lodash (code readability is important) + improve moto/rider textures constants for consistency

2026-05-30, Michaël Hoste, +33 −41 lines

### [293f6d1](https://github.com/MichaelHoste/xmoto.io/commit/293f6d1ef5706ef0e2b85b9018135777a3c13495) PixiJS 8 + CoffeeScript 2 + code adaptation

2026-05-30, Michaël Hoste, +36 −35 lines

### [2668a97](https://github.com/MichaelHoste/xmoto.io/commit/2668a972a4fbdb25602179457e2149bae791c3c5) Several improvements

2026-05-30, Michaël Hoste, +23 −27 lines

> * Camera size is simpler
> * Better assets management (no more @theme variable in classes)
> * Better/Simpler main.coffee (autoDetectRenderer and antialiasing=true)

### [b0da92c](https://github.com/MichaelHoste/xmoto.io/commit/b0da92c6f05c8dae36b359470f5d34586bb586d8) Missing commit

2026-05-30, Michaël Hoste, +18 −28 lines
