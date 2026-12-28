# Fairer ghosts and wheelies

## Summary

The ghost follows the clock instead of the images displayed, so it no longer runs late on a slow computer. The bike can't balance on its bodywork any more.

## Commits

### [8fceddc](https://github.com/MichaelHoste/xmoto.io/commit/8fceddc39d2f909746fe80097f076be6249f94ac) improve collision box of moto (no more stable wheeling)

2013-11-30, Michaël Hoste, +3 −3 lines

### [37273a0](https://github.com/MichaelHoste/xmoto.io/commit/37273a0d1290292b8ecbdac9a6b60f23d0355b05) Ghost : replaying the ghost based on frame time, not frame count

2013-11-30, Nicolas Adenis-Lamarre, +25 −2 lines

> Adding a frame time to frames.
> It allows to save frames to different framerate.
> It looks like a bug if you load the game, make a ghost a replay the level : during the 1st second, the ghost is doing nohting. In fact, the problem is that the start_time of the level is not when the page is finished to be loaded.
> Level start time should be fixed to the end loading time.
