import { storeStatus } from '../lib/store.js';
import { mailConfigured } from '../lib/mail.js';

/**
 * Says which pieces are wired up, without ever revealing a value.
 * Public on purpose: it exposes nothing an attacker could use, and it turns
 * "why is the form not working" into a single request.
 */
export default function handler(req, res) {
  const store = storeStatus();
  res.setHeader('cache-control', 'no-store');
  return res.status(200).json({
    ok: store.configured,
    redis: { configured: store.configured, variablesFound: store.present },
    mail: { configured: mailConfigured() },
    adminKey: { configured: Boolean(process.env.ADMIN_KEY) },
    eventAddress: { configured: Boolean(process.env.EVENT_ADDRESS) },
  });
}
