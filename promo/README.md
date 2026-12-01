# Promotional material

Four posts, each rendered in three sizes. Twelve files in `out/`.

| Format | Pixels | Where it goes |
| --- | --- | --- |
| `square` | 1080×1080 | Instagram feed, Facebook feed |
| `portrait` | 1080×1350 | Instagram feed — the tallest the feed allows, so it takes the most screen |
| `story` | 1080×1920 | Instagram and Facebook Stories, Reels covers, WhatsApp status |

| Post | What it says |
| --- | --- |
| `01-announce` | Christmas Car Theater, the event name, the film, the dates, free |
| `02-film` | The film: poster, title, where and when |
| `03-yourcar` | Watch from your own car — the drive-in itself |
| `04-reserve` | Reserve your car, with the dates and the call to action |

**Facebook events and ads need the town.** Every ad carries *Lindale, Texas*
under the dates, and the captions say it too. Set the event location to Lindale
rather than the street address; guests get that with their confirmation.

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
📍 Lindale, Texas — we send the address with your confirmation
🚗 One booking per car — bring everyone riding with you
🎟 Free. You only need to reserve.

Three cars a night. Six spots for the whole season. Link in bio.

### 02 — the film

**The Star** (2017) · Rated PG · 1h 26min

A small, brave donkey breaks loose from the village mill and ends up walking the
road to Bethlehem — and straight into the night Jesus was born. Animated, funny,
and the nativity right at the heart of it.

Showing December 11 and 25 at 7:00 PM in Lindale, Texas. Free. Link in bio.

### 03 — watch from your car

🚗 **Christmas Car Theater**

Windows up, heater on, sound coming through your own radio. You watch *The Star*
from your own seats, in your own car, under a sky full of stars.

December 11 and 25 at 7:00 PM, Lindale, Texas. Free. Link in bio.

### 04 — reserve

Reserve your car 💫

We are showing *The Star* on December 11 and December 25 at 7:00 PM, free, in
our backyard in Lindale, Texas. One booking covers your whole car — bring
everyone riding with you. We send the address once you have reserved.

Link in bio.

### Hashtags

#FollowTheStar #ChristmasDriveIn #TheStarMovie #DriveInMovie
#ChristmasMovieNight #BackyardMovieNight #Lindale #LindaleTexas #EastTexas
#TylerTexas #ChristmasTradition
#FamilyChristmas #FaithAndFamily #ChristmasWithKids

### When to post

1. **Now** — the announcement, to open the six spots
2. **A few days later** — the film post
3. **The week before the 11th** — how it works, plus Stories
4. **The week of each night** — reserve, as a reminder
5. **December 26** — a photo of the cars in the yard, thanking everyone. That is
   what fills next year's nights.
