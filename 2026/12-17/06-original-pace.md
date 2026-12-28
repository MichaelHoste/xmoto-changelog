# Animations at X-Moto’s exact pace

## Summary

Every animation of the theme advances exactly when it does in the original.

## Commits

### [2412801](https://github.com/MichaelHoste/xmoto.io/commit/24128017b0b987b9b3997540e3bebf9c3867b54c) Animations of the theme at the speed of X-Moto

2026-12-17, Michaël Hoste, +57 −20 lines

> Port of AnimationSprite::getCurrentFrame (SpriteAnimations): a sprite of
> the theme has one frame shared by everything that shows it, which moves
> only when it's drawn, on the draws of X-Moto (50 per second): a frame
> stays until the first draw strictly after its delay (32-bit floats), so
> 0.04s lasts 0.06s. A sprite without delay has 0.1s (it stayed on its
> first frame). Used by the entities, the animated textures of the blocks,
> the limits and the sky, the stars and the strawberries left.
