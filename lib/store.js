import { Redis } from '@upstash/redis';

/** The two screenings. Capacity is per night, in cars. */
export const NIGHTS = {
  dec11: { label: 'Friday, December 11, 2026', time: '7:00 PM', capacity: 3 },
  dec25: { label: 'Friday, December 25, 2026', time: '7:00 PM', capacity: 3 },
};

/** Vehicle types the form offers; anything else is stored as "Other". */
export const VEHICLES = ['Sedan', 'SUV', 'Pickup', 'Minivan'];

const COUNT_KEY = (night) => `ccms:count:${night}`;
const LIST_KEY = 'ccms:bookings';

let client;

/**
 * Returns the Redis client, or null when the store is not configured yet.
 *
 * Vercel's own KV naming and Upstash's marketplace integration inject different
 * variable names for the same database, so both are accepted rather than
 * betting on which one the dashboard happens to write.
 */
export function redis() {
  if (client) return client;
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  client = new Redis({ url, token });
  return client;
}

/** Which variables are present, for the health endpoint. Never their values. */
export function storeStatus() {
  const names = [
    'KV_REST_API_URL', 'KV_REST_API_TOKEN',
    'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN',
  ];
  return {
    configured: Boolean(redis()),
    present: names.filter((n) => Boolean(process.env[n])),
  };
}

/** Cars already booked per night. */
export async function counts() {
  const db = redis();
  const keys = Object.keys(NIGHTS);
  if (!db) return Object.fromEntries(keys.map((k) => [k, 0]));

  const values = await db.mget(...keys.map(COUNT_KEY));
  return Object.fromEntries(
    keys.map((k, i) => [k, Math.max(0, Number(values[i]) || 0)])
  );
}

/**
 * Takes one car slot on `night` and stores the booking.
 * Increments first so two people submitting at the same moment cannot both win
 * the last spot; if the increment overshoots capacity it is rolled back.
 */
export async function book(night, booking) {
  const db = redis();
  if (!db) {
    const err = new Error('store_not_configured');
    err.code = 'store_not_configured';
    throw err;
  }

  const { capacity } = NIGHTS[night];
  const taken = await db.incr(COUNT_KEY(night));

  if (taken > capacity) {
    await db.decr(COUNT_KEY(night));
    const err = new Error('night_full');
    err.code = 'night_full';
    throw err;
  }

  const record = {
    id: `${night}-${taken}-${Date.now().toString(36)}`,
    night,
    nightLabel: NIGHTS[night].label,
    spot: taken,
    ...booking,
    createdAt: new Date().toISOString(),
  };

  await db.rpush(LIST_KEY, JSON.stringify(record));
  return record;
}

/** Every booking, oldest first. */
export async function allBookings() {
  const db = redis();
  if (!db) return [];
  const rows = await db.lrange(LIST_KEY, 0, -1);
  return rows
    .map((row) => (typeof row === 'string' ? safeParse(row) : row))
    .filter(Boolean);
}

function safeParse(row) {
  try { return JSON.parse(row); } catch { return null; }
}
