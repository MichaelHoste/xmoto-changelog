# Works without a graphics card

## Summary

Browsers that can't use the graphics card now draw the same game with the processor.

## Commits

### [b282a6b](https://github.com/MichaelHoste/xmoto.io/commit/b282a6bb4643a90618e573eb64bb273845cbefde) PixiJS's canvas renderer (CPU, without WebGL nor WebGPU) draws like WebGL; ?renderer=canvas, checked by yarn test:levels

2026-12-20, Michaël Hoste, +242 −9 lines

> - A pipe for the meshes (blocks, edges, limits, the bike and the rider), which the canvas renderer of PixiJS 8.18 doesn't have (it crashed at the first frame): each triangle filled with a pattern of its texture, the triangles of the same transform in one path (no seams)
> - The tints multiply each pixel like the GPU (tintWithPerPixel: "multiply" turned the semi-transparent shadows of the edges grey)
> - The blend mode always set: the pipes of PixiJS set it between a save and a restore of the context (an additive sprite, then everything additive: white screens)
> - A sky of zoom 0 (9 levels) drawn as one texel like WebGL
> - The renderer option (?renderer=canvas); yarn test:levels ends with level 943 in the canvas renderer
> - Compared with WebGL on 95 levels (3 views each): at most 1.1% of the pixels differ (the antialiasing of the edges)

### [1781763](https://github.com/MichaelHoste/xmoto.io/commit/1781763a663d268cc689c4e6eaa17c98e09e0e8b) The renderer in the ?fps=true meter, a shorter line: "60 fps | update 0.8ms | render 5.2ms | canvas | 2000×1200"

2026-12-20, Michaël Hoste, +4 −4 lines

### [52b900d](https://github.com/MichaelHoste/xmoto.io/commit/52b900df11cdce4f4bdbfb7632659c0a1e4c780c) canvas_renderer.coffee: what it is (run at the load, only for the canvas renderer), why PixiJS's canvas renderer needs it, how it's checked

2026-12-20, Michaël Hoste, +23 −2 lines
