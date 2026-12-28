# Turning around without a jump

## Summary

The rider stays at his place when the bike turns around, and he's thrown the right way when he leaves it facing left.

## Commits

### [692262a](https://github.com/MichaelHoste/xmoto.io/commit/692262a444c4f0ad80259f312384b84a6246091d) Fix mirrored ejection of rider ("E")

2026-08-12, Michaël Hoste, +5 −3 lines

### [a9fc13a](https://github.com/MichaelHoste/xmoto.io/commit/a9fc13a47bab4b70ab9541d49d51ab9904c48fee) Keep moto_flip_service as legacy, and create new ones with correct positions when flipping (but velocity or joints are still wrongs)

2026-08-13, Michaël Hoste, +148 −4 lines

### [8a9a37b](https://github.com/MichaelHoste/xmoto.io/commit/8a9a37b43cd7e14b40b5d916b2fc1c917e7e36a0) Refactor (new) MotoFlipService

2026-08-13, Michaël Hoste, +11 −34 lines

## Video

**Shown as:** 2 videos side by side, playing together

**Before:** `31d1fc5`<br>
**After:** `8a9a37b`

The bike at rest, Space pressed 4 times, close, slowed down 2 times. Before: the rider jumps at each turn. After: he stays in place.
