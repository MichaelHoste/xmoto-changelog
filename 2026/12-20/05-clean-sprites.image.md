# Cleaner decorations

## Summary

Some houses sank by half a meter, and faint squares surrounded a few images. Both are fixed, with the current theme of [xmoto.org](https://xmoto.org).

## Commits

### [0f57000](https://github.com/MichaelHoste/xmoto.io/commit/0f570009e9247afc54b79b01d6ca8d01d0cb72f8) Remove dead code; data/ like X-Moto's bin/ (sounds in Textures/Sounds, original Riders names read from the theme's BikerPart sprites), the current Modern theme of xmoto.org

2026-12-20, Michaël Hoste, +51 −198 lines

> - Dead code: unused methods of Level, ParticleSources, Math2D, Infos, the Lua interpreter and Chipmunk (never called by X-Moto's game code either), the .lp-button styles, 3 clearing divs
> - Sounds loaded from data/Textures/Sounds (X-Moto's folder); data/Sounds and data/HighScores removed
> - data/Themes/modern.xml: xmoto.org's current version (11 more sprites), with crappy_grass and the current rock_edge
> - data/Textures/Riders: X-Moto's file names again (same images); Constants.textures names the BikerPart sprites, Theme#biker_file gives their file

### [eebbe1e](https://github.com/MichaelHoste/xmoto.io/commit/eebbe1ea26e39835ffb8d87f1c1217abc4a72a03) Sprite sizes and centers of 0 in the theme kept, like X-Moto: home01 of level 4206 was drawn half a meter too low

2026-12-20, Michaël Hoste, +7 −5 lines

> - Theme::newSpriteFromXML: the defaults (center 0.5, size 1) only for a missing attribute; centerY="0" was read as 0.5 (home01, bird, birdright, tomate, zombie_fat)

### [e6ed929](https://github.com/MichaelHoste/xmoto.io/commit/e6ed9295f651039a9a73cbac20b5bf2bf223934c) X-Moto's alpha test for the sprites of the level, made at the load of their textures; X-Moto's checkball frames back

2026-12-20, Michaël Hoste, +70 −9 lines

> - GameRenderer::_RenderSprite and _RenderGameStatus: glAlphaFunc(GL_GEQUAL, 0.5f), except blendmode="add": a pixel under 50% of opacity isn't drawn
> - AlphaTest.texture: a copy of the image without these pixels, made once (the files stay X-Moto's; the particles and the additive sprites use the originals); works with every renderer
> - The faint square of checkball_235_01 to 04 is hidden like in X-Moto: its frames instead of ours; Nenufart invisible like in X-Moto

### [1764808](https://github.com/MichaelHoste/xmoto.io/commit/1764808b1d8e2e73e49043b8a88f471042d3dc46) The alpha test of the level's sprites in Assets#sprite_texture: shorter calls, no AlphaTest class

2026-12-20, Michaël Hoste, +56 −63 lines

> - @assets.sprite_texture(name, blendmode) gets the url itself (was AlphaTest.texture(@assets.get_url(name), blendmode))
> - The same drawing (identical frames on levels 1, 707, 10032, 4206, 943 and 6313)

## Image

**Shown as:** slider to drag, 2 images

**Before:** `f28ccda`<br>
**After:** `1764808`

Level 4206, the house (home01).
