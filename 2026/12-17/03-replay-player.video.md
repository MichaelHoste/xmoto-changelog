# Replays like a video

## Summary

Pause, go back, move along the timeline, slow down or speed up: a replay is watched like a video.

## Commits

### [19973e1](https://github.com/MichaelHoste/xmoto.io/commit/19973e1dd6f421dd1149ae53e8f537f67b746dfe) Watched replays: a player like a video

2026-12-17, Michaël Hoste, +577 −28 lines

> A click on the game plays or pauses the replay (a big icon fades in the
> middle). A bar at the bottom of the game, hidden after a while: the
> timeline (a click or a drag moves in time, the time under the cursor),
> play/pause/watch again, the time, the speed (×0.5 to ×3) and the
> fullscreen. Space plays or pauses, ← and → move by 5 seconds.
>
> The clock of the game goes at Level#speed and stops when Level#paused.
> Moving in time plays the steps (Physics#step) without drawing nor sound
> (Level#silent), from the start when going back: watched, the level only
> applies the events of the replay. The recorded positions of the physics
> blocks are only applied at the end of a move (they only depend on the
> time): 60s in ~0.2s with 329 blocks.

### [0893e1d](https://github.com/MichaelHoste/xmoto.io/commit/0893e1d5f99d4c77c66054620c1411757fdad351) Replay player: going back in time keeps the bike (no blink); silent heart in the filter

2026-12-18, Michaël Hoste, +36 −5 lines

### [b6bc945](https://github.com/MichaelHoste/xmoto.io/commit/b6bc94573762f6d7b1b7df6812ad92428b9fa3e9) Watched replays: the bike jumps at the teleportations with the camera

2026-12-18, Michaël Hoste, +35 −4 lines

## Video

**Shown as:** video

**Version:** `b6bc945`

The world record of level 943: play, pause, the timeline dragged back, then ×0.5. About 12 seconds, the mouse visible.
