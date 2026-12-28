# The sky of X-Moto

## Summary

Same proportions, same place, same colors as the original. [Ninja's Drawing](https://xmoto.io/?level=6313) gets back its white paper.

## Commits

### [44a99e9](https://github.com/MichaelHoste/xmoto.io/commit/44a99e91094e7d1ea24c0764e97279d39659bb56) Opaque sky like X-Moto, with the colors of the file under its transparent pixels

2026-12-20, Michaël Hoste, +134 −2 lines

> - GameRenderer::_RenderSky draws the sky without blending (BLEND_MODE_NONE): a semi-transparent sky image is drawn opaque (57 levels: 13193 bright purple, 3040 light glass, 12748 cyan...); else it piled up on the previous frames (the canvas isn't cleared)
> - Sky.opaque_texture: an opaque copy of the image, made once; PngPixels reads the colors of the PNG file under the transparent pixels, lost by the browser (the white paper of Notebook, level 6313)
> - Checked with X-Moto 0.6.3

### [31e1974](https://github.com/MichaelHoste/xmoto.io/commit/31e1974573214865aaceb4bb16aaef63b9212b97) The sky of X-Moto on a 4:3 screen at any size: its proportions, its size compared to the world and its position

2026-12-20, Michaël Hoste, +41 −40 lines

> - GameRenderer::_RenderSky stretches the texture on the screen (1/zoom tiles across and down: a tall window stretches the sky); ours is X-Moto's sky on its default 4:3 screen (800x600 at our scale), centered on the camera like ours: the same sky at every size, wider or taller screens show more of it
> - The texture is placed like X-Moto: camX * offset + drift, -camY * offset tiles at the corner of that screen; the camera shift was halved (FOV_COMPENSATION, removed)
> - Checked with X-Moto 0.6.3 at 800x600 (6313, 3040, 4206, 12286): the lines of Notebook at the same pixels

### [dca5b70](https://github.com/MichaelHoste/xmoto.io/commit/dca5b70586a547f0afca1e9f3ec6f12a0034e1cd) The opaque sky in Assets#sky_texture like the sprites; PngPixels renamed PngDecoder

2026-12-20, Michaël Hoste, +59 −53 lines

> - Sky only calls @assets.sky_texture(name): Assets loads the skies (its list @skies), reads the pixels of their PNG files and makes the opaque copy once (Assets.opaque)
> - PngDecoder (was PngPixels): decodes a PNG file into its pixels as written in the file (the browser loses the colors under the transparent pixels; X-Moto shows them in the sky)
> - The same drawing (identical frames on 11 sky levels, WebGL and canvas)

### [c6e9891](https://github.com/MichaelHoste/xmoto.io/commit/c6e989154a37ac77c1edb6145cea4afbe5039e9f) The sky drawn by Sky#draw_layer on Camera#xmoto_screen: no copy of ZOOM_DEFAULT, simpler code and comments

2026-12-20, Michaël Hoste, +40 −52 lines

> - Camera#xmoto_screen: the screen of X-Moto at 4:3, at our scale and centered on the camera (was Sky#xmoto_screen, with a copy of the private ZOOM_DEFAULT: Camera.ZOOM_DEFAULT)
> - Sky#draw_layer: one method for a layer, like _RenderSky (was fit and place, with the fitted_* attributes); the tile scale and position set at each frame
> - The same drawing (identical frames on 10 sky levels, WebGL and canvas, with the wind and on a 600x900 page)

## Image

**Shown as:** slider to drag, 2 images

**Before:** `e6ed929`<br>
**After:** `c6e9891`

Level 6313 (the squared paper). A second one: level 13193, whose sky is bright purple.
