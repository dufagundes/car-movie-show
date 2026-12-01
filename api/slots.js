import { NIGHTS, closedNights } from '../lib/store.js';

/** What the page needs to render the two nights: capacity, and whether open. */
export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Use GET.' });
  }

  const closed = closedNights();
  const nights = Object.fromEntries(
    Object.entries(NIGHTS).map(([key, n]) => [
      key,
      { label: n.label, short: n.short, time: n.time, capacity: n.capacity, closed: closed.includes(key) },
    ])
  );

  res.setHeader('cache-control', 'no-store');
  return res.status(200).json({ nights, closed });
}
