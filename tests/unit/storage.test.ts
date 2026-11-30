import { describe, expect, it, vi } from 'vitest';
import { loadTrip, saveTrip, TRIP_STORAGE_KEY } from '../../src/lib/storage';

const known = ['nicosia', 'paphos', 'troodos'];

describe('loadTrip', () => {
  it('returns an empty trip when nothing is saved', () => {
    expect(loadTrip(known)).toEqual([]);
  });

  it('returns the saved trip', () => {
    localStorage.setItem(TRIP_STORAGE_KEY, JSON.stringify(['troodos', 'paphos']));
    expect(loadTrip(known)).toEqual(['troodos', 'paphos']);
  });

  it('returns an empty trip when the saved value is not valid JSON', () => {
    localStorage.setItem(TRIP_STORAGE_KEY, '{not json');
    expect(loadTrip(known)).toEqual([]);
  });

  it('removes unknown and duplicate IDs from saved data', () => {
    localStorage.setItem(TRIP_STORAGE_KEY, JSON.stringify(['paphos', 'atlantis', 'paphos']));
    expect(loadTrip(known)).toEqual(['paphos']);
  });

  it('returns an empty trip when storage throws', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('denied');
    });
    expect(loadTrip(known)).toEqual([]);
  });
});

describe('saveTrip', () => {
  it('saves the trip so it can be loaded again', () => {
    expect(saveTrip(['nicosia', 'troodos'])).toBe(true);
    expect(loadTrip(known)).toEqual(['nicosia', 'troodos']);
  });

  it('returns false when storage throws', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota exceeded');
    });
    expect(saveTrip(['nicosia'])).toBe(false);
  });
});
