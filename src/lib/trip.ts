/** A trip is an ordered list of unique destination IDs. */
export type Trip = readonly string[];

export type Direction = 'up' | 'down';

export function addStop(trip: Trip, id: string): Trip {
  return trip.includes(id) ? trip : [...trip, id];
}

export function removeStop(trip: Trip, id: string): Trip {
  return trip.filter((stopId) => stopId !== id);
}

/** Moves a stop one place up or down. Returns the same trip if the move is not possible. */
export function moveStop(trip: Trip, id: string, direction: Direction): Trip {
  const from = trip.indexOf(id);
  const to = direction === 'up' ? from - 1 : from + 1;
  if (from === -1 || to < 0 || to >= trip.length) {
    return trip;
  }
  const next = [...trip];
  [next[from], next[to]] = [next[to]!, next[from]!];
  return next;
}

/**
 * Turns untrusted data into a valid trip: keeps only known string IDs,
 * drops duplicates and preserves the original order.
 */
export function sanitizeTrip(value: unknown, knownIds: readonly string[]): Trip {
  if (!Array.isArray(value)) {
    return [];
  }
  const result: string[] = [];
  for (const item of value) {
    if (typeof item === 'string' && knownIds.includes(item) && !result.includes(item)) {
      result.push(item);
    }
  }
  return result;
}

export function formatStopCount(count: number): string {
  return `${count} ${count === 1 ? 'stop' : 'stops'}`;
}
