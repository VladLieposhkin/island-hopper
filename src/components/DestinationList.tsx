import type { Destination } from '../data/destinations';
import type { Trip } from '../lib/trip';
import type { CategoryFilter as Filter } from '../lib/filter';
import CategoryFilter from './CategoryFilter';
import DestinationCard from './DestinationCard';

interface DestinationListProps {
  destinations: readonly Destination[];
  trip: Trip;
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  onAdd: (id: string) => void;
}

export default function DestinationList({ destinations, trip, filter, onFilterChange, onAdd }: DestinationListProps) {
  return (
    <section className="destinations" aria-labelledby="destinations-heading">
      <h2 id="destinations-heading">Destinations</h2>
      <CategoryFilter value={filter} onChange={onFilterChange} />
      <ul className="destinations__grid">
        {destinations.map((destination) => (
          <DestinationCard
            key={destination.id}
            destination={destination}
            inTrip={trip.includes(destination.id)}
            onAdd={onAdd}
          />
        ))}
      </ul>
    </section>
  );
}
