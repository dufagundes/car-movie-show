import { NIGHTS, closedNights } from '../lib/store.js';
import { mailConfigured } from '../lib/mail.js';

/** Which pieces are wired up. Never reveals a value, so it is safe to leave public. */
export default function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  return res.status(200).json({
    ok: mailConfigured(),
    mail: { configured: mailConfigured(), from: process.env.GMAIL_USER ? 'set' : 'missing' },
    eventAddress: { configured: Boolean(process.env.EVENT_ADDRESS) },
    nights: Object.keys(NIGHTS),
    closed: closedNights(),
  });
}
