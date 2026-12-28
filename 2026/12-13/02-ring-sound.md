# The rings go "ring"

## Summary

Twelve levels change the sound of the strawberries. In [Green Hill Zone Act 1](https://xmoto.io/?level=943), you now hear the rings.

## Commits

### [f9193f7](https://github.com/MichaelHoste/xmoto.io/commit/f9193f70097971a6f07386480fd5b6adc33bf6dd) Play the sounds replaced by the level (theme_replacements)

2026-12-13, Michaël Hoste, +21 −11 lines

> 12 levels (ex. l943) replace the strawberry sound with "ring", but the
> default one was always played:
>
> - `Sounds.parse` looked in the sprite replacements instead of the sound
>   ones, with a variable that doesn't exist (`name`);
> - the listeners played the default names, whatever the level asked for.
>
> `Sounds` now keeps the theme sound of each event, and the listeners play
> it with `play_theme_sound`. A replacement that isn't in the theme logs an
> error and falls back to the default sound.
