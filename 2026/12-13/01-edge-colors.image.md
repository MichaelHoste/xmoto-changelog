# Every edge in its own color

## Summary

In [New Age](https://xmoto.io/?level=8619), every glowing edge was orange. They're blue, magenta and green again.

## Commits

### [e78b347](https://github.com/MichaelHoste/xmoto.io/commit/e78b347268893994822d9e16d1c64b55c2a8e721) Fix edge materials changing the shared theme edges

2026-12-13, Michaël Hoste, +10 −4 lines

> `Edges.edge_params` wrote a material's scale/depth/color directly into
> the theme's edge params, which are shared by every block of the level:
>
> - scale/depth leaked into every block parsed after the material (edge
>   geometry is built while parsing), including blocks using the plain
>   theme edge and materials that leave scale/depth out;
> - the color leaked to every strip using that theme edge, even earlier
>   ones (the tint is read later, when creating the graphics), so they all
>   got the last material's color.
>
> Ex. in l8619 every "lighten" strip was orange instead of blue, magenta,
> green...; in l13132 the "darken" strips were 2 units deep instead of the
> theme's 0.2.
>
> `edge_params` now always returns a copy. Same fix as dcec288 on master.

## Image

**Shown as:** slider to drag, 2 images

**Before:** `6138287`<br>
**After:** `e78b347`

Level 8619, a view with at least three colors of edges.
