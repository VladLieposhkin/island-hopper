import type { Destination } from '../data/destinations';

interface DestinationCardProps {
  destination: Destination;
  inTrip: boolean;
  onAdd: (id: string) => void;
}

export default function DestinationCard({ destination, inTrip, onAdd }: DestinationCardProps) {
  return (
    <li className="card">
      <div className="card__visual">
        <span role="img" aria-label={destination.emojiLabel}>
          {destination.emoji}
        </span>
      </div>
      <div className="card__body">
        <h3 className="card__title">
          {destination.name}
        </h3>
        <p className="card__category">
          <span className="sr-only">Category: </span>
          {destination.category}
        </p>
        <p className="card__description">{destination.description}</p>
        {inTrip ? (
          // aria-disabled (rather than disabled) keeps keyboard focus on the control after adding.
          <button type="button" className="button button--added" aria-disabled="true">
            <span aria-hidden="true">✓ </span>
            {destination.name} is in My Trip
          </button>
        ) : (
          <button type="button" className="button button--primary" onClick={() => onAdd(destination.id)}>
            Add {destination.name} to My Trip
          </button>
        )}
      </div>
    </li>
  );
}
