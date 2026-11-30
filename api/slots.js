import { NIGHTS, counts } from '../lib/store.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Use GET.' });
  }

  try {
    const taken = await counts();
    const nights = Object.fromEntries(
      Object.entries(NIGHTS).map(([key, night]) => [
        key,
        {
          label: night.label,
          time: night.time,
          capacity: night.capacity,
          taken: taken[key],
          left: Math.max(0, night.capacity - taken[key]),
        },
      ])
    );

    res.setHeader('cache-control', 'no-store');
    return res.status(200).json({ counts: taken, nights });
  } catch (err) {
    console.error('slots failed', err);
    return res.status(500).json({ error: 'Could not read availability.' });
  }
}
