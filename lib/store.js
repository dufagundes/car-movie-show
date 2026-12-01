/**
 * The two screenings.
 *
 * There is no database. Email is the record: every booking lands in the host's
 * inbox, which is searchable, backed up and already read daily. For six spots
 * among invited guests, a counter is not worth a second system to keep alive.
 *
 * A night is closed by listing its key in CLOSED_NIGHTS, e.g. "dec11" or
 * "dec11,dec25". That is the manual replacement for an automatic sell-out.
 */
export const NIGHTS = {
  dec11: { label: 'Friday, December 11, 2026', short: 'December 11', time: '7:00 PM', capacity: 3 },
  dec25: { label: 'Friday, December 25, 2026', short: 'December 25', time: '7:00 PM', capacity: 3 },
};

/** Vehicle types the form offers; anything else is recorded as "Other". */
export const VEHICLES = ['Sedan', 'SUV', 'Pickup', 'Minivan', 'Other'];

/** Night keys the host has closed by hand. */
export function closedNights() {
  return String(process.env.CLOSED_NIGHTS || '')
    .split(',')
    .map((s) => s.trim())
    .filter((s) => Object.prototype.hasOwnProperty.call(NIGHTS, s));
}

export function isClosed(night) {
  return closedNights().includes(night);
}
