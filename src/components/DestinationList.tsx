import type { Destination } from '../data/destinations';
import type { Trip } from '../lib/trip';
import CategoryFilter, { type CategoryChoice } from './CategoryFilter';
import DestinationCard from './DestinationCard';

interface DestinationListProps {
  destinations: readonly Destination[];
  category: CategoryChoice;
  trip: Trip;
  onAdd: (id: string) => void;
  onChooseCategory: (choice: CategoryChoice) => void;
}

export default function DestinationList({
  destinations,
  category,
  trip,
  onAdd,
  onChooseCategory,
}: DestinationListProps) {
  const shown = category === 'All' ? destinations : destinations.filter((destination) => destination.category === category);

  return (
    <section className="destinations" aria-labelledby="destinations-heading">
      <h2 id="destinations-heading">Destinations</h2>
      <CategoryFilter chosen={category} onChoose={onChooseCategory} />
      <ul className="destinations__grid">
        {shown.map((destination) => (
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
