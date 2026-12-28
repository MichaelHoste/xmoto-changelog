# The time inside the game

## Summary

The chrono moves into the game, like in X-Moto. From the next day, the number of strawberries left is next to it.

## Commits

### [455d3b5](https://github.com/MichaelHoste/xmoto.io/commit/455d3b56f1c8e54d31756f3da3e46b794ac513e8) Timer drawn in the canvas, like X-Moto's time panel

2026-12-16, Michaël Hoste, +66 −53 lines

> Top left, DejaVu Sans 22px, mm:ss.cc with X-Moto's shadow effect; it stops
> when the followed bike dies or finishes. The HTML chrono is removed.

### [31a669d](https://github.com/MichaelHoste/xmoto.io/commit/31a669d2b7b8dc67dfa26403a27a915d65e6ab35) Strawberries left next to the time, like X-Moto

2026-12-17, Michaël Hoste, +80 −1 lines

> Port of GameRenderer::_RenderGameStatus: on the right of the time, the
> animated strawberry of the level (with its theme replacement) and the
> number left (small font, yellow), the flower when they are all taken.

## Image

**Shown as:** image

**Version:** `31a669d`

The top left corner of the game during a run, enlarged 2 times: the time, the strawberry and the number left.
