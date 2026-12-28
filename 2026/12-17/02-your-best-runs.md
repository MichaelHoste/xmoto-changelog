# Your best runs are kept

## Summary

Your browser remembers your best run on each level. It becomes your ghost, and it's a real X-Moto replay.

## Commits

### [3cf0858](https://github.com/MichaelHoste/xmoto.io/commit/3cf085816bbaeebbf8e9a444caeaf2bbede46a3c) Runs recorded as X-Moto replays (.rpl), best runs kept by the browser

2026-12-17, Michaël Hoste, +853 −421 lines

> The run of the player is recorded like X-Moto records it (ReplayRecorder:
> Replay::storeState, storeBlocks, saveReplay_1/_3, getSerializedBikeState,
> SceneEvent::serialize): the events of the level and the state of the bike
> 25 times per second, format 3 in the levels with physics blocks, else 1.
> X-Moto reads the files (--replayInfos).
>
> The best run of each level is kept in IndexedDB (LocalRecords, apart from
> the other versions of the site): it becomes the ghost of the player, its
> time is under the chrono with the world record (like setScoresTimes) and
> in the list of levels ("Your best").
>
> Our replays (keys and snapshots of the bike) are removed: Replay, Ghost,
> ReplayConversionService, the POST of the scores, BikePhysics.snapshot,
> lz-string. yarn test:recording plays levels, saves the runs and reads
> them back.
