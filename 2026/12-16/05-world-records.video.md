# Watch and race the world records

## Summary

The [world records](https://xmoto.org) of 3,315 levels are one click away: watch the run, or race its ghost. You can also drop your own X-Moto replays (.rpl) on the page.

## Commits

### [bbd75c0](https://github.com/MichaelHoste/xmoto.io/commit/bbd75c0415cae151248c4bf9a1dbe7be67dfec91) Official X-Moto replays (.rpl) and world-record check

2026-12-16, Michaël Hoste, +1350 −80 lines

> - OfficialReplay reads X-Moto replays (formats 0, 1 and 3): bike states,
>   level events, physics blocks, finish time
> - OfficialGhost plays them like X-Moto's FileGhost: race against them, or
>   watch them (the level isn't played, the recorded events are applied)
> - index.html: drop a .rpl on the page (shift: watch), or ?rpl=url&watch=true;
>   data/Levels/levels.json maps level ids to files
> - Script actions are typed X-Moto events (GameScene#apply_event), logged
>   like X-Moto records them in its replays
> - yarn test:replays: plays official replays through the level rules and
>   compares the events and the finish time with the recorded ones

### [8b45a32](https://github.com/MichaelHoste/xmoto.io/commit/8b45a32a750c70db3aa48a9b8866060fb74f6f34) World record of each level: watch it or race it

2026-12-16, Michaël Hoste, +257 −24 lines

> - test/replays/download_world_records.js copies the world records of
>   xmoto.org (3315 levels) into records/: not in git, kept on the server
>   by deploy.sh, uploaded apart with rsync
> - index.html shows the record of the level (holder, time) with Watch,
>   Race it and Play alone; ?level=N&record=watch|race
> - Replay check: the interpolated frame rotation is a rotation again
>   (Game.GetPlayerAngle gave NaN)

### [d773404](https://github.com/MichaelHoste/xmoto.io/commit/d7734040f5d05777506646b1c14018370a381dea) World record above the game, with outlined buttons

2026-12-16, Michaël Hoste, +50 −26 lines

> The record of the level is shown above the top left corner of the game.
> Watch and Race it are outlined blue buttons; the button of the current
> mode becomes "Play alone" at the same place.

### [3f997ba](https://github.com/MichaelHoste/xmoto.io/commit/3f997ba30d2dc0bf760b162c8419ea6af9e868d8) World record: long player names cut with an ellipsis

2026-12-16, Michaël Hoste, +10 −1 lines

> The full name is shown on hover.

## Video

**Shown as:** video

**Version:** `3f997ba`

Level 943: the record is raced, the ghost in front of the bike, about 10 seconds. The record is shown above the game.
