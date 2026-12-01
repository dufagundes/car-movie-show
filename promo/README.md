# Promotional material

Four posts, each rendered in three sizes. Twelve files in `out/`.

| Format | Pixels | Where it goes |
| --- | --- | --- |
| `square` | 1080×1080 | Instagram feed, Facebook feed |
| `portrait` | 1080×1350 | Instagram feed — the tallest the feed allows, so it takes the most screen |
| `story` | 1080×1920 | Instagram and Facebook Stories, Reels covers, WhatsApp status |

| Post | What it says |
| --- | --- |
| `01-announce` | The event: name, dates, free, three cars a night |
| `02-film` | The film: poster, rating, runtime, the hook |
| `03-howitworks` | One booking per car, and the three steps |
| `04-lastcall` | Six spots, two nights — for when they start going |

**Facebook link posts need no image.** Pasting the site URL pulls the title,
description and the characters artwork straight from the page's Open Graph
tags. Use a graphic only when posting as an image rather than a link.

## Re-rendering

```
node promo/render.mjs
```

One line per ad. `CROPPED` means content runs past the frame and would be cut
off in the file, and the run exits non-zero, so a bad image cannot ship by
accident. The artwork is allowed to bleed; only the content is checked.

## Changing them

Everything is generated: the layouts live in `ads/ads.html`, and that file is
written by the build block kept in the project history rather than edited by
hand. Change a date or a line of copy in one place and all twelve re-render
together. The shared look is in `ads/_css.css`, the per-format type scale in
`ads/_scale.json`, and the list of posts and sizes in `ads/_meta.json`.

Fonts come from Google Fonts at render time, so the machine needs network
access for the type to come out right.

## Artwork

`assets/poster.jpg` is the film's official poster, from TMDB. `characters.jpg`
and `drive-in.jpg` came from the reference prototype. All are 780px or smaller
on the long edge, which is fine at these sizes but is why the hero on the site
is placed rather than stretched.

---

## Captions

The site URL goes in the Instagram bio, and in the caption on Facebook where
links work.

### 01 — the announcement

🎄 **Follow the Star — Christmas Drive-In 2026**

We are opening the backyard for two nights of Christmas. Pull in, stay in your
car, and watch *The Star* on the big screen — the nativity told by the animals
who were standing right there.

🗓 Friday, December 11
🗓 Friday, December 25
🕖 Film at 7:00 PM
🚗 One booking per car — bring everyone riding with you
🎟 Free. You only need to reserve.

Three cars a night. Six spots for the whole season. Link in bio.

### 02 — the film

**The Star** (2017) · Rated PG · 1h 26min

A small, brave donkey breaks loose from the village mill and ends up walking the
road to Bethlehem — and straight into the night Jesus was born. Animated, funny,
and the nativity right at the heart of it.

Showing December 11 and 25 at 7:00 PM. Free. Link in bio.

### 03 — how it works

One booking covers your whole car 🚗

Not a ticket each — a parking spot. A couple, a family, a carful of friends, all
on one reservation. Arrive before 7, we wave you into your spot, and the sound
comes through your own car radio with the heater on.

Three cars a night, two nights, six spots in all. Link in bio.

### 04 — last call

Six spots. Two nights. When they are gone, they are gone until next December.

*The Star*, December 11 and 25, 7:00 PM, free, in our backyard. Link in bio 💫

*(Swap in the real number once they start going: "Two spots left for the 11th.")*

### Hashtags

#FollowTheStar #ChristmasDriveIn #TheStarMovie #DriveInMovie
#ChristmasMovieNight #BackyardMovieNight #EastTexas #ChristmasTradition
#FamilyChristmas #FaithAndFamily #ChristmasWithKids

### When to post

1. **Now** — the announcement, to open the six spots
2. **A few days later** — the film post
3. **The week before the 11th** — how it works, plus Stories
4. **When spots start going** — last call, with the real number
5. **December 26** — a photo of the cars in the yard, thanking everyone. That is
   what fills next year's nights.
