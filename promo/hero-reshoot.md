# Re-generating the hero image

The art in `assets/characters.jpg` is right. It is just **448×395**, so the page
can only place it small and fade its edges. This replaces it with the same
scene, wide and sharp.

## Settings

| | |
|---|---|
| Model | **Nano Banana Pro** |
| Aspect ratio | **21:9** |
| Resolution | **4k** |
| Reference image | **attach `assets/characters.jpg`** |

Attaching the reference is the part that matters. It keeps the same donkey,
the same dove, the same sheep and the same lighting. Describing them again from
scratch gives three different animals.

## The prompt

> Using the attached image as the style and character reference, re-stage the
> same scene as a wide cinematic banner. Keep the exact same three characters:
> the brown donkey with the dark mane, the white dove perched on his back, and
> the cream woolly sheep beside him. Same 3D animated family-film rendering,
> same warm rim light on their fur, same friendly expressions looking slightly
> up and off to the left.
>
> Place all three characters in the LEFT THIRD of the frame, standing on a dark
> desert ridge, full body, lit from behind by starlight. The Star of Bethlehem
> blazes in the upper left area, roughly a third of the way across, with long
> soft rays and a golden halo. The RIGHT HALF of the frame is open night sky and
> distant landscape only: deep midnight blue, scattered stars, soft dark clouds,
> layered hills, and the small town of Bethlehem glowing faintly on the far
> horizon, low down and small. Keep the right half dark, calm and uncluttered.
>
> Deep navy and gold palette. No text, no letters, no numbers, no logos, no
> watermark, no border, no people.

## Why the composition is specified that way

The headline, the dates and the reserve button all sit on the **right half** of
the page. Anything bright or busy over there fights the words, and the star in
the current image sits exactly where the word FOLLOW goes. Keeping the right
half dark and empty is what lets the image run full width with no mask and no
scrim.

## Once it is generated

Tell me. I will pull it through the connector, drop it in as
`assets/hero-wide.jpg`, remove the fade-out mask the small image needs, and let
it run edge to edge.

---

## The other two, when you get to them

**Drive-in** — Nano Banana Pro, `16:9`, 2k, reference `assets/drive-in.jpg`

> Using the attached image as reference, re-render the same backyard drive-in
> at night, wider and sharper. Cars parked on grass facing a large glowing
> screen, warm string lights strung overhead, a bright star in the deep navy
> sky, trees at the edges. Same warm cosy mood. No text, no letters, no logos,
> no watermark. Do not render anything readable on the screen itself — leave it
> a soft warm glow.

That last line matters: the current one shows the film's actual characters on
the screen, which is the one part of it I would rather not publish.

**Poster** — Nano Banana Pro, `2:3`, 2k, reference `assets/poster.jpg`

> Using the attached image as reference, re-render the same vertical poster
> artwork, sharper and larger. The donkey, the sheep and the dove on the road to
> Bethlehem beneath the star, deep navy and gold. No text, no letters, no title,
> no logos, no watermark.
