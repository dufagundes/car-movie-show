import { NIGHTS, VEHICLES, book, allBookings } from '../lib/store.js';
import { sendBookingMail } from '../lib/mail.js';

const MAX = { name: 120, email: 160, phone: 40, notes: 600 };

export default async function handler(req, res) {
  if (req.method === 'GET') return listForHost(req, res);

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Use POST to reserve a car.' });
  }

  const body = typeof req.body === 'string' ? safeParse(req.body) : req.body;
  if (!body) return res.status(400).json({ error: 'We could not read that form.' });

  const night = String(body.night || '');
  if (!NIGHTS[night]) {
    return res.status(400).json({ error: 'Please choose one of the two nights.' });
  }

  const name = clean(body.name, MAX.name);
  const email = clean(body.email, MAX.email);
  const phone = clean(body.phone, MAX.phone);
  const notes = clean(body.notes, MAX.notes);
  const adults = Math.min(12, Math.max(1, parseInt(body.adults, 10) || 1));
  const children = Math.min(12, Math.max(0, parseInt(body.children, 10) || 0));
  const vehicle = VEHICLES.includes(String(body.vehicle)) ? String(body.vehicle) : 'Other';
  const people = adults + children;

  if (!name) return res.status(400).json({ error: 'Please tell us your name.' });
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return res.status(400).json({ error: 'That email address does not look right.' });
  }
  if (phone.replace(/\D/g, '').length < 7) {
    return res.status(400).json({ error: 'Please add a phone number we can reach you on.' });
  }

  try {
    const record = await book(night, { name, email, phone, adults, children, people, vehicle, notes });

    // The spot is already held. Mail is a courtesy on top of that, so a slow or
    // misconfigured mail server must never turn a good booking into an error.
    const mail = await sendBookingMail(record).catch((err) => ({ sent: false, error: err.message }));
    if (!mail.sent) console.warn('booking stored but mail not sent', record.id, mail);

    return res.status(201).json({
      ok: true,
      booking: {
        id: record.id,
        night: record.night,
        nightLabel: record.nightLabel,
        time: NIGHTS[night].time,
        name: record.name,
        people: record.people,
        vehicle: record.vehicle,
        emailed: mail.sent,
      },
    });
  } catch (err) {
    if (err.code === 'night_full') {
      return res.status(409).json({ error: 'That night just filled up. Try the other one.' });
    }
    if (err.code === 'store_not_configured') {
      console.error('Redis env vars are missing; see README.');
      return res.status(503).json({
        error: 'Reservations are not switched on yet. Please check back shortly.',
      });
    }
    console.error('booking failed', err);
    return res.status(500).json({ error: 'Something went wrong on our end. Please try again.' });
  }
}

/** The host reads the guest list with the admin key. */
async function listForHost(req, res) {
  const expected = process.env.ADMIN_KEY;
  const given = req.headers['x-admin-key'] || (req.query && req.query.key) || '';

  if (!expected) return res.status(503).json({ error: 'ADMIN_KEY is not set.' });
  if (given !== expected) return res.status(401).json({ error: 'Wrong key.' });

  try {
    const bookings = await allBookings();
    res.setHeader('cache-control', 'no-store');
    return res.status(200).json({ bookings, nights: NIGHTS });
  } catch (err) {
    console.error('list failed', err);
    return res.status(500).json({ error: 'Could not read the bookings.' });
  }
}

function clean(value, max) {
  return String(value == null ? '' : value).trim().slice(0, max);
}
function safeParse(raw) {
  try { return JSON.parse(raw); } catch { return null; }
}
