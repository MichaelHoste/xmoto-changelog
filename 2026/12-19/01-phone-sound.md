# A better engine on phones

## Summary

No more crackling, and an idle engine you can hear on the small speaker of a phone.

## Commits

### [80e70b5](https://github.com/MichaelHoste/xmoto.io/commit/80e70b5c479d99db50eb50e8a45e0b3a5d0126bb) Sound on a phone: the engine starts at the end of a tap, one AudioContext for the page (pixi-sound's); finish panel buttons: the icon gap on the text side only

2026-12-19, Michaël Hoste, +48 −24 lines

### [6242f84](https://github.com/MichaelHoste/xmoto.io/commit/6242f8461c56a7f8b0a34c8a4c6e223d4a5694fa) Sound: the changes of the engine scheduled 40ms ahead, a big audio buffer for the page on a phone

2026-12-19, Michaël Hoste, +29 −11 lines

### [ed96971](https://github.com/MichaelHoste/xmoto.io/commit/ed9697103f8cf7990e8e99b4f67ea1c7848af561) Sound: back to before the lookahead and the big buffer on a phone (no better): one AudioContext, the unlock at the end of a tap

2026-12-19, Michaël Hoste, +11 −29 lines

### [29e86a7](https://github.com/MichaelHoste/xmoto.io/commit/29e86a75afac88a307e6bd5902c7e8fa16622146) Sound on a phone: a bigger buffer, no crackles (latencyHint 80ms for Chrome, 44.1kHz for Firefox)

2026-12-19, Michaël Hoste, +22 −2 lines

### [09df59c](https://github.com/MichaelHoste/xmoto.io/commit/09df59c5c3ea5f4df9e38d91744e4876efe935d6) Engine sound: the exhaust noise only under throttle (at idle it was a wind, alone on a phone)

2026-12-19, Michaël Hoste, +4 −3 lines

### [0be035a](https://github.com/MichaelHoste/xmoto.io/commit/0be035a2e1dacd131563534965d3b5373739aad5) Engine sound on a phone: the harmonics of the fundamental around 600Hz, mostly at idle (its speaker can't play the 15-120Hz of the idle engine)

2026-12-19, Michaël Hoste, +24 −0 lines

### [f2ab70c](https://github.com/MichaelHoste/xmoto.io/commit/f2ab70c7da3a1602ad7023ebcab1ad969a78186a) Engine sound on a phone: the idle harmonics softer (450Hz, wide), quieter, and only at idle (gone with the throttle)

2026-12-19, Michaël Hoste, +11 −10 lines

### [e475050](https://github.com/MichaelHoste/xmoto.io/commit/e475050ef1ae23406f9f51b31e93ced1554598b6) Engine sound on a phone: the idle pulses slower (15/s), lower (320Hz) and quieter

2026-12-19, Michaël Hoste, +20 −11 lines

### [89bd150](https://github.com/MichaelHoste/xmoto.io/commit/89bd15000316adaf982bd292a2db5b8b4918da97) Engine sound on a phone: the idle pulses 2 times quieter

2026-12-19, Michaël Hoste, +2 −2 lines

### [7d7b51c](https://github.com/MichaelHoste/xmoto.io/commit/7d7b51ca5e0b2ec156d40d36a3bf07e8594f5924) Engine sound on a phone: the idle pulses 40% quieter and 20% faster (18/s)

2026-12-19, Michaël Hoste, +10 −9 lines

### [988e1cd](https://github.com/MichaelHoste/xmoto.io/commit/988e1cd94fe76e51f86d881040fee7632b77d071) Engine sound on a phone: the idle pulses in one place (PHONE_IDLE), 30% quieter, a bit higher (380Hz), 20% faster (~22/s)

2026-12-19, Michaël Hoste, +39 −36 lines

### [9a80b1d](https://github.com/MichaelHoste/xmoto.io/commit/9a80b1d2ffc8863f70bb1cae22e57ccb80618648) Engine sound on a phone: the idle at 25 pulses/s, 20% quieter, a bit higher (430Hz), with small irregularities in its beat

2026-12-19, Michaël Hoste, +23 −10 lines

### [6443987](https://github.com/MichaelHoste/xmoto.io/commit/6443987af0f04019e2dae11336d5beeca838b5c7) Engine sound on a phone: the idle pulses 40% quieter

2026-12-19, Michaël Hoste, +1 −1 lines
