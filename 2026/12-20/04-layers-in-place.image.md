# Scenery at the right place

## Summary

Background layers were up to 40 pixels off. They now match the original exactly.

## Commits

### [08526f3](https://github.com/MichaelHoste/xmoto.io/commit/08526f361c0c18b56d4cac05a1c13de64015659c) Parallax layers placed like X-Moto's _RenderLayer: no more 40px offset

2026-12-20, Michaël Hoste, +41 −34 lines

> - A layer is seen from the top left corner of the level, moved by its offsets times the way to the top left corner of the screen (was a made-up delta_x = 5 instead of half the width of the screen: 0.56m, 40px, too far for a layer of offset 0)
> - A layer close to the main one (offsets between 0.3 and 1.7) has the zoom of the camera, the others the default zoom (was a blend of both by the offsets)
> - Camera#screen_half_size: half the screen in meters, turned by the rotation of the camera like X-Moto's box of the screen (calculateCameraScaleAndScreenAABB)
> - Checked against X-Moto 0.6.3 at 800x600: the 13 tests with parallax layers (6 levels) now match without any shift

### [cad4aab](https://github.com/MichaelHoste/xmoto.io/commit/cad4aabc57681ca9e9b5542ead4e1ff2aabed590) The camera placed at the start with the default gravity, like X-Moto's Camera::prepareForNewLevel

2026-12-20, Michaël Hoste, +3 −2 lines

> - START_GRAVITY (0, -9.81) for the first position (setScroll(false)), whatever gravity the script set: the camera then glides to the place of the level's gravity (checked on X-Moto 0.6.3 frames from 0.03s to 0.69s after the start)
> - The same result as before (the camera was already placed before the script ran), but no longer dependent on that order

## Image

**Shown as:** slider to drag, 2 images

**Before:** `52b900d`<br>
**After:** `cad4aab`

A level with parallax layers where the shift shows (943, 1136 or 8682).
