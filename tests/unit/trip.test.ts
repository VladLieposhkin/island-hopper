import { describe, expect, it } from 'vitest';
import { addStop, formatStopCount, moveStop, removeStop, sanitizeTrip } from '../../src/lib/trip';

describe('addStop', () => {
  it('appends a destination to the end of the trip', () => {
    expect(addStop(['nicosia'], 'paphos')).toEqual(['nicosia', 'paphos']);
  });

  it('does not add a destination twice', () => {
    const trip = ['nicosia', 'paphos'];
    expect(addStop(trip, 'nicosia')).toBe(trip);
  });

  it('does not mutate the original trip', () => {
    const trip = ['nicosia'];
    addStop(trip, 'paphos');
    expect(trip).toEqual(['nicosia']);
  });
});

describe('removeStop', () => {
  it('removes the destination and keeps the order of the rest', () => {
    expect(removeStop(['nicosia', 'paphos', 'troodos'], 'paphos')).toEqual(['nicosia', 'troodos']);
  });

  it('ignores destinations that are not in the trip', () => {
    expect(removeStop(['nicosia'], 'paphos')).toEqual(['nicosia']);
  });
});

describe('moveStop', () => {
  const trip = ['nicosia', 'paphos', 'troodos'];

  it('moves a stop up', () => {
    expect(moveStop(trip, 'paphos', 'up')).toEqual(['paphos', 'nicosia', 'troodos']);
  });

  it('moves a stop down', () => {
    expect(moveStop(trip, 'paphos', 'down')).toEqual(['nicosia', 'troodos', 'paphos']);
  });

  it('returns the same trip when the move is not possible', () => {
    expect(moveStop(trip, 'nicosia', 'up')).toBe(trip);
    expect(moveStop(trip, 'troodos', 'down')).toBe(trip);
    expect(moveStop(trip, 'larnaca', 'up')).toBe(trip);
  });

  it('does not mutate the original trip', () => {
    moveStop(trip, 'paphos', 'up');
    expect(trip).toEqual(['nicosia', 'paphos', 'troodos']);
  });
});

describe('sanitizeTrip', () => {
  const known = ['nicosia', 'paphos', 'troodos'];

  it('keeps valid IDs in order', () => {
    expect(sanitizeTrip(['troodos', 'nicosia'], known)).toEqual(['troodos', 'nicosia']);
  });

  it('drops unknown IDs, non-strings and duplicates', () => {
    expect(sanitizeTrip(['paphos', 'atlantis', 42, null, 'paphos', 'nicosia'], known)).toEqual(['paphos', 'nicosia']);
  });

  it.each([null, undefined, 'paphos', 7, { 0: 'paphos' }])('returns an empty trip for %j', (value) => {
    expect(sanitizeTrip(value, known)).toEqual([]);
  });
});

describe('formatStopCount', () => {
  it.each([
    [0, '0 stops'],
    [1, '1 stop'],
    [2, '2 stops'],
  ])('formats %i as "%s"', (count, expected) => {
    expect(formatStopCount(count)).toBe(expected);
  });
});
