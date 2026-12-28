# A debug mode like X-Moto's

## Summary

The [debug mode](#2014-03-23-debug-mode) now draws exactly what the bike touches: the lines under the wheels and the strawberries, wreckers and flowers with their real size. [Try it](https://xmoto.io/?level=1010&debug=true&debug_physics=true).

## Commits

### [423c2a5](https://github.com/MichaelHoste/xmoto.io/commit/423c2a50fa89acd8946023301f5af9320030b8c2) Improve debug mode representation for Circle physics shapes

2026-08-03, Michaël Hoste, +9 −0 lines

### [04dfabc](https://github.com/MichaelHoste/xmoto.io/commit/04dfabc78a9415ed7ff4bf86c1e82991d1647f98) Extract physics drawing in debug context => `PhysicsDrawingService`

2026-08-06, Michaël Hoste, +123 −106 lines

### [ee0a0c9](https://github.com/MichaelHoste/xmoto.io/commit/ee0a0c928b07de1b0f5906144cc7caaf2a7773ac) Remove Planck.js and poly-decomp: the debug view draws the collision lines and the entities like X-Moto, our own AABB

2026-12-19, Michaël Hoste, +88 −561 lines

## Image

**Shown as:** slider to drag, 2 images

**Before:** `ee0a0c9`<br>
**After:** `ee0a0c9`

**Labels:** Normal / Debug

Level 943 at 10.5 seconds, with rings, without and with the debug mode.
