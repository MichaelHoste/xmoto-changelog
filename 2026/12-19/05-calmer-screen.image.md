# The game first

## Summary

The name of the level moves into the game, and the buttons of the phone fade while you ride.

## Commits

### [355c307](https://github.com/MichaelHoste/xmoto.io/commit/355c3074d6906290bdad4f325662b7347c5892c2) Phone controls: clear when the bike is stopped, lighter while riding

2026-12-19, Michaël Hoste, +65 −33 lines

> The 4 controls, the buttons at the top and the "Race" pill (as dark as the
> buttons) are clear before the first touch, after a death and at the flower;
> riding, they get lighter in 1.2s (the control pressed stays bright), and dark
> again at once (Moto#riding, class tc-riding toggled by TouchControls, the
> registered CSS properties --xm-dark and --xm-pad). Replaces the fade of the
> controls after 4s without a touch.

### [6b095a2](https://github.com/MichaelHoste/xmoto.io/commit/6b095a22da5cbb9ee88f03f573d533f0d0f801de) The level played: a dark pill over the game, the same on a computer and a phone

2026-12-19, Michaël Hoste, +174 −85 lines

> The level (its number, its name that opens the list of levels, the heart) is
> a pill in the container of the game (#levels-block in #xmoto): on a computer
> at the top right of the game, shown and hidden with the bar (ReplayPlayer
> listens to the mouse on the container), in fullscreen too, with the list of
> levels (in the container); on a phone, the same element in the buttons at the
> top (options.levels_block, TouchControls), without the caret, in place of its
> own button.
>
> Phone, riding: the fades in 2.5s, the icons and texts of the buttons and of
> the pill of the ghosts too (--xm-content), the heart faint with a little red;
> all back at once when the bike stops.

## Image

**Shown as:** slider to drag, 2 images

**Before:** `0ee3ac5`<br>
**After:** `6b095a2`

A phone in landscape, riding for 3 seconds on level 943. Before: opaque buttons. After: they fade, and the level is a pill.
