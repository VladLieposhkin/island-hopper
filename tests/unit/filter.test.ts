import { describe, expect, it } from 'vitest';
import { DESTINATIONS } from '../../src/data/destinations';
import { FILTER_OPTIONS, filterDestinations, filterStatusMessage } from '../../src/lib/filter';

const names = (filter: Parameters<typeof filterDestinations>[1]) =>
  filterDestinations(DESTINATIONS, filter).map((destination) => destination.name);

describe('filterDestinations', () => {
  it('offers All, City, Coast, History and Mountains in that order', () => {
    expect(FILTER_OPTIONS).toEqual(['All', 'City', 'Coast', 'History', 'Mountains']);
  });

  it('returns every destination for All', () => {
    expect(names('All')).toEqual(['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa']);
  });

  it('returns exactly the destinations of each category', () => {
    expect(names('City')).toEqual(['Nicosia']);
    expect(names('Coast')).toEqual(['Larnaca', 'Limassol', 'Ayia Napa']);
    expect(names('History')).toEqual(['Paphos']);
    expect(names('Mountains')).toEqual(['Troodos']);
  });
});

describe('filterStatusMessage', () => {
  it('announces a category with its count', () => {
    expect(filterStatusMessage('Coast', 6, 3)).toBe('Showing 3 Coast destinations');
    expect(filterStatusMessage('City', 6, 1)).toBe('Showing 1 City destination');
  });

  it('announces All with the total', () => {
    expect(filterStatusMessage('All', 6, 6)).toBe('Showing all 6 destinations');
  });
});
