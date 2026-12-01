import { NIGHTS, VEHICLES, isClosed } from '../lib/store.js';
import { sendBookingMail } from '../lib/mail.js';

const MAX = { name: 120, email: 160, phone: 40, notes: 600 };

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Use POST to reserve a car.' });
  }

  const body = typeof req.body === 'string' ? safeParse(req.body) : req.body;
  if (!body) return res.status(400).json({ error: 'We could not read that form.' });

  const night = String(body.night || '');
  if (!NIGHTS[night]) {
    return res.status(400).json({ error: 'Please choose one of the two nights.' });
  }
  if (isClosed(night)) {
    return res.status(409).json({ error: 'That night is fully booked. Please try the other one.' });
  }

  const name = clean(body.name, MAX.name);
  const email = clean(body.email, MAX.email);
  const phone = clean(body.phone, MAX.phone);
  const notes = clean(body.notes, MAX.notes);
  const adults = Math.min(12, Math.max(1, parseInt(body.adults, 10) || 1));
  const children = Math.min(12, Math.max(0, parseInt(body.children, 10) || 0));
  const vehicle = VEHICLES.includes(String(body.vehicle)) ? String(body.vehicle) : 'Other';

  if (!name) return res.status(400).json({ error: 'Please tell us your name.' });
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return res.status(400).json({ error: 'That email address does not look right.' });
  }
  if (phone.replace(/\D/g, '').length < 7) {
    return res.status(400).json({ error: 'Please add a phone number we can reach you on.' });
  }

  const booking = {
    night, name, email, phone, adults, children, vehicle, notes,
    people: adults + children,
    createdAt: new Date().toISOString(),
  };

  // The email IS the booking. If it does not go out, nothing recorded it, so
  // unlike a stored reservation this failure has to reach the guest.
  let mail;
  try {
    mail = await sendBookingMail(booking);
  } catch (err) {
    console.error('mail threw', err);
    mail = { sent: false, error: err.message };
  }

  if (!mail.sent) {
    console.error('booking NOT recorded, mail failed', booking.email, mail);
    return res.status(503).json({
      error: 'We could not record your reservation just now. Please try again in a minute.',
    });
  }

  return res.status(201).json({
    ok: true,
    booking: {
      night, nightLabel: NIGHTS[night].short, time: NIGHTS[night].time,
      name, vehicle, people: booking.people,
    },
  });
}

function clean(value, max) {
  return String(value == null ? '' : value).trim().slice(0, max);
}
function safeParse(raw) {
  try { return JSON.parse(raw); } catch { return null; }
}
