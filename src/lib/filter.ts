import type { Category, Destination } from '../data/destinations';

export type CategoryFilter = 'All' | Category;

export const FILTER_OPTIONS: readonly CategoryFilter[] = ['All', 'City', 'Coast', 'History', 'Mountains'];

export function filterDestinations(destinations: readonly Destination[], filter: CategoryFilter): Destination[] {
  return filter === 'All' ? [...destinations] : destinations.filter((destination) => destination.category === filter);
}

/** The status message announced when a category is chosen. */
export function filterStatusMessage(filter: CategoryFilter, total: number, shown: number): string {
  if (filter === 'All') return `Showing all ${total} destinations`;
  return `Showing ${shown} ${filter} ${shown === 1 ? 'destination' : 'destinations'}`;
}
