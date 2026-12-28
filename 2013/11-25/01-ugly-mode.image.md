# The "ugly" mode

## Summary

The U key shows the skeleton of the game, like X-Moto's own ugly mode. A contribution of Nicolas Adenis-Lamarre, one of the authors of X-Moto. In March 2014, the better [debug mode](#2014-03-23-debug-mode) replaced it.

## Commits

### [addb377](https://github.com/MichaelHoste/xmoto.io/commit/addb3776052d0cdfb030d913a89ca094d96f298a) Level: object_to_follow and ugly mode

2013-11-25, Nicolas Adenis-Lamarre, +50 −25 lines

> Instead of refer to the moto everywhere, the level object
> now includes an object_to_follow function which will point
> later on a ghost, a replay, a player.
> Add the ugly mode. For the moment, only for the entities in the
> master branch. The 'u' key switch from ugly, to uglyOver and normal
> mode.

### [119f39d](https://github.com/MichaelHoste/xmoto.io/commit/119f39d63d03607d71d9f3fbc23c34d548d68f7c) Level: object_to_follow, fix sky

2013-11-25, Nicolas Adenis-Lamarre, +1 −1 lines

### [0f22253](https://github.com/MichaelHoste/xmoto.io/commit/0f22253e3d0166710456246913abbfbd840d9b12) Rendering : ugly mode

2013-11-30, Nicolas Adenis-Lamarre, +218 −432 lines

> Merging moto rendering of ghost/rider.
> Rendering from anchors, not from positions.

## Image

**Shown as:** slider to drag, 2 images

**Before:** `0f22253`<br>
**After:** `0f22253`

**Labels:** Normal / Ugly

The same view of level 1 in 0f22253: normal mode on one side, ugly mode (U key) on the other. Not a before/after: the labels are "Normal" and "Ugly".
