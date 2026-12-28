# Bouncier crashes

## Summary

Each wheel has its own grip, and the rider bounces after a fall.

## Commits

### [919fc13](https://github.com/MichaelHoste/xmoto.io/commit/919fc13a87e9a9a34980edab6ea9f804ec9dc344) Wheels use their own density, grip and bounce + bouncier rider

2026-12-12, Michaël Hoste, +13 −13 lines

> - Wheels were built with the body's values (Constants.body), so the settings
>   of left_wheel and right_wheel had no effect. Same density (1.5) and grip
>   (1.0) as before in play, but they bounce less (0.5 -> 0.3)
> - Rider: restitution 0.9 (head, torso, arms, thighs), he bounces after a crash
>
> Same values as on master (7bb973b, 9bfa76e, f3e2326)

## Video

**Shown as:** 2 videos side by side, playing together

**Before:** `af3547b`<br>
**After:** `919fc13`

The same crash with the same keys, before and after, slowed down 2 times on the fall.
