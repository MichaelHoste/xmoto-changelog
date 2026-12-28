# No more stuck throttle

## Summary

Switching to another tab with a key pressed no longer leaves the bike at full speed. And animations keep the pace of X-Moto.

## Commits

### [d01f614](https://github.com/MichaelHoste/xmoto.io/commit/d01f6149418d458ea0977b2bdc564286ac5d225a) One clock for the game (level.time), keys released when leaving the page

2026-12-15, Michaël Hoste, +109 −103 lines

> Same game loop as master (0dfc5e4):
> - level.time: ms since the first frame of the level, from the time given by
>   requestAnimationFrame. Physics, timer, sky, animations and wind use it
>   instead of performance.now()
> - The animations all start at 0: no more animation_start. Animations with no
>   delay stay on their first frame
> - Entities no longer run on the Pixi Ticker: AnimatedSprite without autoUpdate,
>   frames from level.time (same speed as before)
> - The physics no longer catches up the end of the loading when a level opens
> - Keys released when the page loses the focus (ex. other tab): the throttle
>   stayed on (Input from master)

### [2b50d4c](https://github.com/MichaelHoste/xmoto.io/commit/2b50d4c9a85f8b20e18bc20bd66a8cf01edb5ef6) Animated entities at the speed of the theme (no more ANIMATION_SPEED_FACTOR)

2026-12-15, Michaël Hoste, +1 −6 lines

> The factor (0.96) came from the Planck.js migration: animationSpeed went
> from (1 / delay) / 60 to (1 / delay) / 100 * 1.6. A frame now lasts `delay`
> seconds, like X-Moto and like the sky, blocks and limits.
