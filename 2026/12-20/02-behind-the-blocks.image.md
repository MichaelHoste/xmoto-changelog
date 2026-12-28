# 12,765 decorations go back in their place

## Summary

In 619 levels, decorations were drawn in front of the blocks instead of behind. The seaweed of [The Aquarium](https://xmoto.io/?level=1686) is under water again.

## Commits

### [fb93df9](https://github.com/MichaelHoste/xmoto.io/commit/fb93df9967dc9c189f547a5692ebfc4edd026553) Entity z like X-Moto: only <param name="z">, -1 by default; the decorations behind the blocks again (12,765 sprites in 619 levels)

2026-12-20, Michaël Hoste, +20 −5 lines

> - Entity::readFromXml reads z only from <param name="z"> (atof), else ENTITY_DEFAULT_Z (-1); the z of <size> was read here and not by X-Moto
> - _RenderSprites: the decorations (ET_NONE: Sprite, Dummy...) by their z, behind the blocks if < 0; the strawberries, wreckers, flowers and checkpoints in the middle whatever their z
> - 12,765 decorations without a z param were drawn over the blocks (the seaweed of level 1686 in front of the water), 73 in front instead of behind, 67 checkpoints behind
> - Block texture scale: 0 kept like X-Moto (atof, "1" if missing); the gravity of the particles: 0 kept (?debug=true)
> - The same result for each of the 96 replays of yarn test:replays (the order the entities are touched is unchanged)

## Image

**Shown as:** slider to drag, 2 images

**Before:** `1781763`<br>
**After:** `fb93df9`

Level 1686, the seaweed and the water.
