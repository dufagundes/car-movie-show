import nodemailer from 'nodemailer';

import { NIGHTS } from './store.js';

/**
 * Mail goes out through the host's own Gmail, over SMTP with an app password.
 * No third-party sending service and no domain to verify: the guest gets a note
 * from a real person's address, which is what you want for a backyard event.
 *
 * Needs GMAIL_USER and GMAIL_APP_PASSWORD. EVENT_ADDRESS and EVENT_CONTACT are
 * optional; the copy adapts when they are missing.
 */

let transport;

function mailer() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return null;
  if (!transport) {
    transport = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: { user, pass },
    });
  }
  return transport;
}

export function mailConfigured() {
  return Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
}

const esc = (s) =>
  String(s == null ? '' : s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
  );

function guestEmail(b) {
  const night = NIGHTS[b.night];
  const address = process.env.EVENT_ADDRESS;
  const contact = process.env.EVENT_CONTACT;

  const lines = [
    `<p style="margin:0 0 16px">Hi ${esc(b.name.split(' ')[0])},</p>`,
    `<p style="margin:0 0 16px">Your spot at <strong>Follow the Star</strong> is held. We are showing <em>The Star</em> in our backyard, and your car is on the list.</p>`,
    `<table style="border-collapse:collapse;margin:0 0 20px">`,
    row('Night', night.label),
    row('Film starts', night.time),
    row('Your car', `${esc(b.vehicle)} — ${b.adults} adult${b.adults === 1 ? '' : 's'}${b.children ? `, ${b.children} child${b.children === 1 ? '' : 'ren'}` : ''}`),
    row('Price', 'Free'),
    row('Where', address ? esc(address) : 'Lindale, Texas'),
    `</table>`,
    `<p style="margin:0 0 16px">Please arrive before 7:00 PM so we can wave you into your spot. Bring blankets — December is December.</p>`,
    // The frequency itself stays off the page and out of this email: it can
    // change on the night. The screen will carry it before the film starts.
    `<p style="margin:0 0 16px"><strong>Hot chocolate and popcorn are on us.</strong> Come by the table before the film starts — no need to bring your own.</p>`,
    `<p style="margin:0 0 16px"><strong>The sound comes through your car radio.</strong> Stay inside with the windows up and the heater on — we will put the station on the screen before the film starts, so you can tune in while you settle.</p>`,
    address
      ? ''
      : `<p style="margin:0 0 16px">We are in <strong>Lindale, Texas</strong>. The exact address follows closer to the night.</p>`,
    contact ? `<p style="margin:0 0 16px">Anything at all, just reply to this email or reach us on ${esc(contact)}.</p>`
            : `<p style="margin:0 0 16px">Anything at all, just reply to this email.</p>`,
    `<p style="margin:24px 0 0;color:#6b6b6b;font-size:13px">Follow the Star · Christmas Drive-In 2026</p>`,
  ];

  return {
    subject: `Your car is in — Follow the Star · ${night.short}`,
    html: `<div style="font-family:Georgia,serif;font-size:16px;line-height:1.6;color:#1d1d1d;max-width:540px">${lines.join('')}</div>`,
  };
}

function hostEmail(b) {
  const night = NIGHTS[b.night];
  return {
    // The prefix never changes, so a single Gmail filter catches every booking.
    subject: `[Follow the Star] New booking — ${b.name} · ${night.short}`,
    html:
      `<div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;font-size:15px;line-height:1.6;max-width:540px">` +
      `<p style="margin:0 0 16px"><strong>${esc(b.name)}</strong> just reserved a car for <strong>${night.short}</strong>.</p>` +
      `<table style="border-collapse:collapse">` +
      row('Night', night.label) +
      row('Email', esc(b.email)) +
      row('Phone', esc(b.phone)) +
      row('Vehicle', esc(b.vehicle)) +
      row('Adults', b.adults) +
      row('Children', b.children) +
      row('Total', b.people + (b.people === 1 ? ' person' : ' people')) +
      `</table></div>`,
  };
}

function row(k, v) {
  return `<tr><td style="padding:4px 18px 4px 0;color:#6b6b6b;white-space:nowrap">${k}</td><td style="padding:4px 0"><strong>${v}</strong></td></tr>`;
}

/**
 * Tells the guest and the host about a booking.
 * Never throws: a reservation that is already stored must not fail because a
 * mail server was slow. Returns what was sent so the caller can log it.
 */
export async function sendBookingMail(booking) {
  const tx = mailer();
  if (!tx) return { sent: false, reason: 'mail_not_configured' };

  const from = `Follow the Star <${process.env.GMAIL_USER}>`;
  const host = process.env.HOST_EMAIL || process.env.GMAIL_USER;
  const guest = guestEmail(booking);
  const notice = hostEmail(booking);

  const results = await Promise.allSettled([
    tx.sendMail({ from, to: booking.email, replyTo: host, ...guest }),
    tx.sendMail({ from, to: host, replyTo: booking.email, ...notice }),
  ]);

  return {
    sent: results.some((r) => r.status === 'fulfilled'),
    guest: results[0].status,
    host: results[1].status,
    error: results.find((r) => r.status === 'rejected')?.reason?.message,
  };
}
