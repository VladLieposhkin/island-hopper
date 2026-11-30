import { sanitizeTrip, type Trip } from './trip';

export const TRIP_STORAGE_KEY = 'island-hopper:trip';

/** Reads the saved trip. Missing, corrupt or unavailable storage yields an empty trip. */
export function loadTrip(knownIds: readonly string[], storage: Storage = window.localStorage): Trip {
  try {
    const raw = storage.getItem(TRIP_STORAGE_KEY);
    return raw === null ? [] : sanitizeTrip(JSON.parse(raw), knownIds);
  } catch {
    return [];
  }
}

/** Saves the trip. Returns false if storage is unavailable (for example, private browsing quotas). */
export function saveTrip(trip: Trip, storage: Storage = window.localStorage): boolean {
  try {
    storage.setItem(TRIP_STORAGE_KEY, JSON.stringify(trip));
    return true;
  } catch {
    return false;
  }
}
