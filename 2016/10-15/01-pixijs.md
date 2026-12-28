# Drawn by the graphics card

## Summary

All the drawing moves to [PixiJS](https://pixijs.com), which uses the graphics card: the game is smoother and the ground, the grass and the sky are drawn in a new way.

## Commits

### [1df8102](https://github.com/MichaelHoste/xmoto.io/commit/1df8102f4150a28b609c46279f5b32b183c722cb) Replace HTML5 canvas2D with Pixijs (#9)

2016-10-15, Michaël Hoste, +890 −735 lines

> * rewrite display with pixi.js (canvas/webgl fast library)
>
> * display sprites
>
> * use movieclips instead of list of sprites for animations
>
> * tilingsprite for sky
>
> * improve sky
>
> * add blocks at the right place
>
> * display blocks and masks
>
> * good positions for limits
>
> * correctly display blocks
>
> * debug (but slow) the block display of old renderer
>
> * edges creation without mask
>
> * z-index and better edges
>
> * end of pixijs compatibility code, now i'll be removing original canvas code
>
> * refactoring and migration from canvas to pixijs
>
> * still refactoring
>
> * work on visibility
>
> * remove line around frame
>
> * refactoring assets
>
> * don't allow ghost to take raspberries
>
> * improve readme
>
> * update pixijs version and fig but about mirror
>
> * readme
>
> * add stats in debug mode
>
> * big refactoring and better pixijs management of visible stuff on the screen
>
> * improve debug mode

### [f61a285](https://github.com/MichaelHoste/xmoto.io/commit/f61a285974d0a5d66eb3fcb2d71210f97f8c0842) browser detection and optimisation

2016-10-15, Michaël Hoste, +17 −6 lines

### [6132f67](https://github.com/MichaelHoste/xmoto.io/commit/6132f670c04b65778d0e6d454e216afdfdda4025) debug issue with async load of levels

2016-10-15, Michaël Hoste, +28 −15 lines
