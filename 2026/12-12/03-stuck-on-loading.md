# No more endless loading

## Summary

Returning players could stay stuck on "Loading" because of an old file kept by their browser.

## Commits

### [af3547b](https://github.com/MichaelHoste/xmoto.io/commit/af3547b6edf00c05588f98ef7995c229e2e1fc72) Theme never cached (levels stuck on "Loading" with an old theme) + replay fixes

2026-12-12, Michaël Hoste, +3 −2 lines

> - data/ is cached for years: an old modern.xml lists textures that don't exist
>   anymore, and the level never finished loading for returning visitors
> - Ghosts get their angular velocity back at each key step
> - Win/fail messages: time at 100 steps per second, not 60
