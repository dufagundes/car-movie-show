# Follow the Star — Christmas Drive-In

Booking site for a backyard drive-in screening of **The Star** (2017, 86 min, PG),
held in a private backyard in East Texas.

- **Showtimes:** Friday December 11 and Friday December 25, 2026, film at 7:00 PM
- **Capacity:** 3 cars per night, 6 in total
- **Booking unit:** one reservation per car, not per person

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The public page: hero, the film, showtimes, booking form |
| `admin.html` | Private guest list; asks for the admin key |
| `api/slots.js` | `GET /api/slots` — how many cars are left per night |
| `api/bookings.js` | `POST /api/bookings` — take a spot. `GET` with the admin key — the guest list |
| `lib/store.js` | Redis storage, slot counting, the two nights' definitions |

The page is static and degrades on its own: with no backend reachable it still
renders and shows 3 of 3 cars, and the submit button explains that reservations
are not switched on.

## Going live on Vercel

1. **Create the project** — import this repository at [vercel.com/new](https://vercel.com/new). No build step; it is a static page plus two functions.
2. **Add the database** — in the project, *Storage → Create Database → Upstash Redis* (free tier is plenty for six bookings). Connect it to the project; Vercel sets `KV_REST_API_URL` and `KV_REST_API_TOKEN` for you.
3. **Set the admin key** — *Settings → Environment Variables*, add `ADMIN_KEY` with any long random string. This is what `admin.html` asks for.
4. **Redeploy** so the functions pick up the variables.

Check it worked: `/api/slots` should answer with `3` left on each night.

## Reading the bookings

Open `/admin.html` on the live site and enter `ADMIN_KEY`. Guest details are
stored in Redis and are never exposed on the public page or in a public URL.

## Changing the event

The two nights, their times and the capacity live in one place — `NIGHTS` at the
top of `lib/store.js`. The page's own copy of the dates is in `index.html`
(search for `December 11`), and the car capacity for the display is `CAPACITY`
in the page script.

## Local development

```
npm install
vercel dev
```

Copy `.env.example` to `.env` and fill it in first, or the booking endpoint
answers 503 and the page shows its "not switched on" message.
