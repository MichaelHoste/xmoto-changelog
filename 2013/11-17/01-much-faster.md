# Much faster on big levels

## Summary

The game only draws what is on the screen, and draws the scenery once instead of at every image.

## Commits

### [86c3727](https://github.com/MichaelHoste/xmoto.io/commit/86c372753e6783e9fc7c0f27cb3b5daca495d817) work on optimizations

2013-11-16, Michaël Hoste, +18 −17 lines

### [35563b3](https://github.com/MichaelHoste/xmoto.io/commit/35563b3282d324a1e4bb944cc96b014850d17be7) big optimization : only draw blocks and edges that are on the screen zone (with help of aabb from box2D)

2013-11-17, Michaël Hoste, +126 −24 lines

### [8c3c8f2](https://github.com/MichaelHoste/xmoto.io/commit/8c3c8f24452d9cbf84832c18fc6721dd34edaede) optimization : start of double buffer (second canvas)

2013-11-17, Michaël Hoste, +35 −25 lines

### [249358c](https://github.com/MichaelHoste/xmoto.io/commit/249358cc20ee9e21889ac9c3c4b79803e29d8730) double buffering optimization : it works but I still have to refresh the buffer canvas and deal with the zoom when I copy the buffer into the main canvas

2013-11-17, Michaël Hoste, +73 −43 lines

### [2ec4fbb](https://github.com/MichaelHoste/xmoto.io/commit/2ec4fbbd7f8d7244ff9204b5fd304929d4da80b2) adaptation of code for buffer of any size

2013-11-17, Michaël Hoste, +3 −3 lines

### [8a4d63d](https://github.com/MichaelHoste/xmoto.io/commit/8a4d63d9034f51a3a260aa9e644feb6ba2bbf417) double buffering : the buffer is copied at the right position on the canvas (even with the zoom)

2013-11-17, Michaël Hoste, +22 −11 lines

### [4fca03d](https://github.com/MichaelHoste/xmoto.io/commit/4fca03d32b1c2fc2619f89f967744dad7a8953bc) really nice use of double buffering. The buffer redraw automatcally at the moto position when the view of the main canvas go outside of what's in the buffer

2013-11-17, Michaël Hoste, +41 −19 lines

### [fa6fa3e](https://github.com/MichaelHoste/xmoto.io/commit/fa6fa3e98d8cca319a9e08131ba3d42ed0b551cb) double buffer refactoring

2013-11-17, Michaël Hoste, +64 −52 lines

### [daedddf](https://github.com/MichaelHoste/xmoto.io/commit/daedddf9405bb8a418262d84ced637b8754aee0f) buffer scale optimization

2013-11-17, Michaël Hoste, +13 −5 lines

### [758c609](https://github.com/MichaelHoste/xmoto.io/commit/758c609059dd9ffb4d958b2808f46ff7a31c8d4b) don't display entities that are not on the screen

2013-11-22, Michaël Hoste, +57 −36 lines
