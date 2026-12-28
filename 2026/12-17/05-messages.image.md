# Messages like in X-Moto

## Summary

The messages of the levels and of the game have the look and the small bounce of the original, and a crash tells you how to start again.

## Commits

### [f35b038](https://github.com/MichaelHoste/xmoto.io/commit/f35b0388ef9a9a53e9ec8b93b8b31bb58d317c88) "Press ENTER to try again" after a death, end sound of a watched replay

2026-12-17, Michaël Hoste, +35 −2 lines

> When the player dies, the messages are cleared and how to go on is shown
> like X-Moto's StateDeadJust (a "once" message of 2.6s: "Press ENTER to try
> again", with the checkpoint line if one was reached; not the line of the
> menu, there is none here). A watched replay that reaches the end plays the
> sound of the end of the level (X-Moto plays none).

### [6c264c9](https://github.com/MichaelHoste/xmoto.io/commit/6c264c952f7e2409f9a745755bcfdb4bfcdd6492) Game messages like X-Moto: packed, in a box, under the death shade

2026-12-17, Michaël Hoste, +118 −47 lines

> Port of Scene::gameMessage, packGameMessages, updateGameMessages and
> GameRenderer::_RenderGameMessages: the messages created less than 0.4s
> apart are one message (lines centered), they move to their place with the
> spring of X-Moto (counted in lines). Medium font, white with a black copy.
> The messages of the script are under the middle on a black box at half the
> alpha, under the dark screen of a death; the messages of the game ("Press
> ENTER to try again") are higher, without box, above it.

## Image

**Shown as:** image

**Version:** `6c264c9`

A crash on level 943: the dark screen with "Press ENTER to try again".
