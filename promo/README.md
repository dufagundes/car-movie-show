# Promotional material

| File | What it is |
| --- | --- |
| `instagram.html` | The source of the carousel. Five 1080×1080 slides, same colors and type as the site. |
| `render.mjs` | Renders each slide to a PNG and refuses to pass if anything would be cropped. |
| `captions.md` | Caption text, hashtags and a posting schedule. |
| `out/*.png` | The finished 1080×1080 images, ready to upload. |

## Re-rendering after an edit

```
node promo/render.mjs
```

It prints one line per slide. `ok` means the slide fits the frame; `CLIPPED`
means content runs past 1080×1080 and would be cut off in the PNG, and the
script exits non-zero so a bad image is never shipped by accident.

Fonts come from Google Fonts at render time, so the machine needs network access
for the type to come out right.

## Artwork

All illustration is original SVG drawn for this event — the backyard with the
screen and three cars, and the Star over the Bethlehem hills with Bo, Ruth and
Dave. No stills, posters or artwork from the film are used, so the material is
safe to post publicly.
