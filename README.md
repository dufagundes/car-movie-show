# Follow the Star — Christmas Drive-In

Booking site for a backyard drive-in screening of **The Star** (2017, 86 min, PG),
held in a private backyard in Lindale, Texas.

- **Showtimes:** Friday December 11 and Friday December 25, 2026, film at 7:00 PM
- **Capacity:** 3 cars per night, 6 in total
- **Booking unit:** one reservation per car, not per person

## How it works

There is no database. **Email is the record.** Every reservation sends two
messages from the host's own Gmail: a confirmation to the guest and a notice to
the host. The host's inbox is the guest list.

That is a deliberate trade for six spots among invited guests. What it costs:
the page cannot show a live count, and nothing closes a night automatically.
What it buys: one system instead of two, and no store to keep alive.

A night is closed by hand with the `CLOSED_NIGHTS` variable — `dec11`,
`dec25`, or both comma-separated. A closed night greys out on the page and its
submissions are refused.

| Path | What it is |
| --- | --- |
| `index.html` | The page: hero, the film, the two nights, the form, the yard |
| `api/bookings.js` | `POST` — validates and emails. Returns 503 if the mail fails, because nothing else recorded it |
| `api/slots.js` | `GET` — capacity and which nights are closed |
| `api/health.js` | `GET` — which pieces are configured. Reveals no values |
| `lib/mail.js` | The two emails, sent over Gmail SMTP |
| `lib/store.js` | The nights, the vehicle list, and the closed-night check |

## Going live on Vercel

1. **Create the project** — import this repository at [vercel.com/new](https://vercel.com/new). No build step; it is a static page plus two functions.
2. **Set the mail variables** — *Settings → Environment Variables*: `GMAIL_USER` and `GMAIL_APP_PASSWORD`, plus optional `EVENT_ADDRESS`, `EVENT_CONTACT` and `HOST_EMAIL`.
3. **Redeploy** so the functions pick up the variables.

Check it worked: `/api/health` should answer `"ok": true`.

## Email

Confirmations go out through the host's own Gmail over SMTP, so there is no
third-party sending service and no domain to verify. Each booking sends two
messages: a confirmation to the guest, and a notice to the host.

Set up, in *Settings -> Environment Variables*:

| Variable | What it is |
| --- | --- |
| `GMAIL_USER` | The Gmail address the mail is sent from |
| `GMAIL_APP_PASSWORD` | A 16-character **app password**, not the account password |
| `HOST_EMAIL` | Optional. Where the notice goes, if not `GMAIL_USER` |
| `EVENT_ADDRESS` | Optional. Included in the guest's confirmation when set |
| `EVENT_CONTACT` | Optional. A phone or WhatsApp number for the confirmation |

The app password comes from the Google account, under *Security -> 2-Step
Verification -> App passwords*. Two-step verification has to be on first, or
that page does not appear, and a normal Gmail password is rejected over SMTP.

With `GMAIL_USER` or `GMAIL_APP_PASSWORD` missing, bookings still work and are
still stored; nothing is sent and the server logs that it skipped the mail.
A failure to send never fails a booking that is already held.

## Reading the bookings

They are in the host's inbox. Every notice is subject-prefixed
`[Follow the Star] New booking` so one Gmail filter collects them all.


## Changing the event

The two nights, their times and the capacity live in one place — `NIGHTS` at the
top of `lib/store.js`. The page's own copy of the dates is in `index.html`
(search for `December 11`).

To close a night, set `CLOSED_NIGHTS` in the Vercel environment variables and
redeploy.

## Local development

```
npm install
vercel dev
```

Copy `.env.example` to `.env` and fill it in first, or the booking endpoint
answers 503 and the page shows its "not switched on" message.
