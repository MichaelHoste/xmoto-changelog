# Faster on phones, with settings

## Summary

Small pauses are gone, and a settings menu lets you choose between a finer image and a smoother game.

## Commits

### [521b312](https://github.com/MichaelHoste/xmoto.io/commit/521b31279be1b9057c79d3ca64ce9076f0da7061) ?fps=true: the frames per second, the times of an update and a render, the resolution drawn

2026-12-19, Michaël Hoste, +57 −1 lines

### [60f5b9e](https://github.com/MichaelHoste/xmoto.io/commit/60f5b9e27cf5f94df800c2a901aabd94274444b0) ?resolution=: the pixels drawn per pixel of the page (to compare, with ?fps=true)

2026-12-19, Michaël Hoste, +15 −4 lines

### [5989d48](https://github.com/MichaelHoste/xmoto.io/commit/5989d483e8aed6efa155bef5b7e6af0ad73b62ba) Physics: less garbage (ODE rows and contacts reused, collision checks without closures nor result arrays), the same results bit for bit

2026-12-19, Michaël Hoste, +269 −115 lines

### [5915139](https://github.com/MichaelHoste/xmoto.io/commit/591513953dd17ead73ac3bdd8f0510b4856a49be) Touch controls: a press only changes opacity and transform (the glow painted once), the zones found once, the faded class only when it changes

2026-12-19, Michaël Hoste, +56 −18 lines

### [9012d08](https://github.com/MichaelHoste/xmoto.io/commit/9012d086301d4e2fb5d779b9c301d2bdd919151d) Time panel: the time in a BitmapText (its font drawn once), not a Text drawn again and uploaded at each frame

2026-12-19, Michaël Hoste, +27 −6 lines

### [9ff9448](https://github.com/MichaelHoste/xmoto.io/commit/9ff94480126f6e442b75ac6d0ea5944e216a07f1) ?antialiasing=false (to compare); the box of a message of the script drawn again only when its size changes

2026-12-19, Michaël Hoste, +16 −5 lines

### [21a6c1b](https://github.com/MichaelHoste/xmoto.io/commit/21a6c1bd8e3042bcf68458f3c9da76d60c419887) Mobile: a settings menu (sound, antialiasing, resolution, show fps; kept by the browser), defaults on a phone: no antialiasing, resolution 2

2026-12-19, Michaël Hoste, +206 −27 lines

### [0ee3ac5](https://github.com/MichaelHoste/xmoto.io/commit/0ee3ac5078dc25f4760fafc33e4630314b999cb3) Touch controls: the gear blue as soon as it's touched (the color of its open menu)

2026-12-19, Michaël Hoste, +5 −0 lines

## Image

**Shown as:** image

**Version:** `0ee3ac5`

A phone in landscape with the settings menu open, level 943.
