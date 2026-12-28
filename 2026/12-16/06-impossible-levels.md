# Impossible levels can be won

## Summary

Playing back every world record revealed the last differences with X-Moto. Some levels had a flower that couldn't be touched. All but 2 records now give the same result as in the original.

## Commits

### [2140446](https://github.com/MichaelHoste/xmoto.io/commit/21404469c1587fe2b02c03bee79093b113b6a79e) Entities of size 0 touched, somersault and wheel script hooks

2026-12-16, Michaël Hoste, +306 −65 lines

> Found by checking the world records (254 different => 58):
>
> - Entities with r="0.0" are touched, like in X-Moto: 50 flowers,
>   13 strawberries and 256 wreckers in 91 levels (some couldn't be won)
> - The bike calls OnSomersault/OnSomersaultBy (port of X-Moto's
>   SomersaultCounter) and OnWheel1Touchs/OnWheel2Touchs (+By)
> - Replay check: unbiased decoding of the states, Hermite spline on all
>   states, extrapolation before teleports and during direction changes,
>   mirrored inactive rider, speed from the chord between 2 states;
>   tolerances for the precision of the replays (1cm wheels, 4cm rider,
>   wrecker grazes, flowers); keys, wheel contacts and math.random are
>   not checkable

### [18200a3](https://github.com/MichaelHoste/xmoto.io/commit/18200a3bab676a57f6e3f2890520ede262e54836) Entity grid and touched list of X-Moto, penalties, script main chunk

2026-12-16, Michaël Hoste, +483 −85 lines

> Found by checking the world records (58 different => 2):
>
> - The bike touches the entities of X-Moto's grid (~3x3m cells, in its
>   order) and keeps them touched until it's around them again, like
>   m_EntitiesTouching: the last strawberry wins on a flower touched
>   before a teleportation
> - Game.AddPenaltyTime added the current time: the penalty was in the
>   field `time` of the event (its time), now `penalty` (also when reading
>   the official replays)
> - The actions of the main chunk of the script are done at the load and
>   not recorded (Scene::prePlayLevel); a watched replay loads the script
>   (no OnLoad, Tick, hooks or keys) and does them in the first step
> - A watched replay has no player in X-Moto: what the script does to the
>   players (kill, win, gravity, forces) does nothing
> - Replay check: precision measured with our physics recorded like X-Moto
>   (test/replays/check_precision.js: 4cm), the rider facing the other way
>   simulated, zone edges and winning entities skimmed, the start pose
>   facing right, the states interpolated without the penalties, events
>   paired near first
