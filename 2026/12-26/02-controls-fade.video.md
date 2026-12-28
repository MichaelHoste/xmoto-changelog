# Controls that get out of the way

## Summary

On a phone, the controls fade out while you ride and come back when you need them. The buttons also answer with a finger on the throttle.

## Commits

### [9acd8ad](https://github.com/MichaelHoste/xmoto.io/commit/9acd8ad457dc0f486ffb459004391236a54c665a) The buttons over the game on a phone: a tap always clicks, even with a finger on the throttle; a long press too (no menu nor blue square of the browser)

2026-12-26, Michaël Hoste, +17 −3 lines

### [6e440e6](https://github.com/MichaelHoste/xmoto.io/commit/6e440e67e5ddbd810634ef877e336572e490a419) Comment: why the buttons over the game are clicked at the end of the touch (a long press on Firefox too)

2026-12-26, Michaël Hoste, +3 −3 lines

### [aba6d02](https://github.com/MichaelHoste/xmoto.io/commit/aba6d02a12d01b048764f36d8394db1a0f1c25e4) Phone: the controls and the buttons fade out after 1s of play and come back after 5s without a press, a button pressed, a pause, a death or a restart (they stayed faint for the whole ride); plain opacity transitions instead of animated custom properties (the buttons may have blinked in Firefox at the start of a level)

2026-12-26, Michaël Hoste, +79 −115 lines

### [e42b1f1](https://github.com/MichaelHoste/xmoto.io/commit/e42b1f16047896d836d6ce854fca4e22b9439214) Phone: the controls and the buttons fade out faster (0.6s after the press, in 1.2s; it was 1s, in 2s)

2026-12-26, Michaël Hoste, +6 −6 lines

## Video

**Shown as:** video

**Version:** `e42b1f1`

A phone in landscape, level 943: the first touch, the controls fade, a stop, they come back. About 8 seconds.
