# A start screen

## Summary

The game opens on the bike, seen close, with the logo and one button. On a phone held upright, the screen turns only once, when you tap.

## Commits

### [ee8ecb5](https://github.com/MichaelHoste/xmoto.io/commit/ee8ecb5ee909852fd19a7f6bb8cba51703fc2edb) The game starts fullscreen on a computer too ("Click to play"); one rotation only on a phone held upright

2026-12-22, Michaël Hoste, +98 −32 lines

> - A computer: the start screen of the phone over the game, a click or a key puts the game fullscreen (the browsers want a gesture) and starts the level again; once per page, if the browser can go fullscreen
> - A phone held upright: the start screen is upright and hides the game until the screen has turned (the game, already turned a quarter by the page, seemed to turn a second time when the landscape was locked)
> - The logo of the page (images/logo.svg and its strawberry) on the start screen of a phone, instead of the text "X-Moto"
> - The play button at the center of the start screen; the name of the level shows after it, not behind it

### [61e7fee](https://github.com/MichaelHoste/xmoto.io/commit/61e7fee8f605de4e7e0df063c8c860e8020e6dae) A phone held upright: "play" goes fullscreen without turning the screen, the list of levels turns it

2026-12-22, Michaël Hoste, +35 −46 lines

> - Fullscreen locks the orientation the page has: upright, the game is already turned a quarter by the page, a landscape lock turned the screen for nothing. The start screen is over the game again, turned with it
> - The list of levels turns the screen to landscape when it opens (XMotoMobile.landscape: Android, in fullscreen), or the keyboard of its filter would be sideways; it stays in landscape then
> - The layout follows a phone that turns while the filter is focused (another width: not the keyboard)

### [c426ec0](https://github.com/MichaelHoste/xmoto.io/commit/c426ec0a930546309d588fdf70926f75bdd248d6) A phone held upright: the screen turns to landscape at "play" again, not when the list of levels opens

2026-12-22, Michaël Hoste, +13 −23 lines

> - Fullscreen always locks the landscape (Android): the keyboard of the filter of the levels is the right way up from the start; no more XMotoMobile.landscape
> - The start screen stays over the game, turned with it
> - AGENTS.md: the versions tried and rejected

### [6a74821](https://github.com/MichaelHoste/xmoto.io/commit/6a74821647c2b05906ce71c587c807fd94484d07) A phone held upright: the level upright behind the start screen, the screen turns once at "play"

2026-12-22, Michaël Hoste, +84 −15 lines

> - Before "Tap to play", the page doesn't turn the game a quarter (class mobile-upright): the logo above the bike, the button below. After the tap, the game stays upright until Android has turned the screen to landscape (an iPhone can't: the page turns the game at once)
> - Level#preview: the level behind that start screen. As high as X-Moto's screen (the parallax layers don't show their ends), the bike at the center, without the clock, the messages, the ghosts and their labels
> - XMotoMobile.fullscreen returns a promise: true if the screen is locked in landscape

### [242d741](https://github.com/MichaelHoste/xmoto.io/commit/242d741d75514410eb048e5bf1d1df0a91ec76fe) The start screen of a computer and of a phone in landscape like the one of a phone held upright

2026-12-22, Michaël Hoste, +43 −56 lines

> - The level in color behind it, closer (Camera: PREVIEW_ZOOM), only the bike at the center (Level#preview: the start screen is shown), without the dark backdrop nor the buttons of the game
> - One layout for the three: the logo (a phone) above the bike, the button below, a shade at the top and at the bottom; their sizes follow the size of the screen. A shadow behind the logo

## Image

**Shown as:** image

**Version:** `242d741`

The start screen on a phone upright and in landscape, next to each other.
