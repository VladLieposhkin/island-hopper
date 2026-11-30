import { DESTINATIONS, findDestination, type Destination } from '../data/destinations';
import type { Trip } from '../lib/trip';

interface TripMapProps {
  trip: Trip;
}

type Point = readonly [x: number, y: number];

const WIDTH = 250;
const HEIGHT = 150;

/**
 * Projects a latitude and longitude onto the map's viewBox. Longitude degrees are
 * stretched less than latitude degrees because they are shorter at Cyprus's latitude.
 */
function project(lat: number, lon: number): Point {
  return [(lon - 32.2) * 100, (35.78 - lat) * 122];
}

/** A simplified outline of the island's coastline, clockwise from Cape Arnauti. */
const COASTLINE: readonly (readonly [lat: number, lon: number])[] = [
  [35.1, 32.27],
  [35.04, 32.4],
  [35.15, 32.55],
  [35.18, 32.68],
  [35.17, 32.86],
  [35.2, 32.93],
  [35.4, 32.92],
  [35.34, 33.32],
  [35.36, 33.6],
  [35.42, 33.9],
  [35.48, 34.1],
  [35.6, 34.4],
  [35.7, 34.59],
  [35.58, 34.45],
  [35.42, 34.2],
  [35.33, 34.0],
  [35.12, 33.95],
  [34.96, 34.08],
  [34.98, 34.0],
  [34.97, 33.9],
  [34.91, 33.64],
  [34.82, 33.62],
  [34.75, 33.45],
  [34.67, 33.04],
  [34.57, 33.03],
  [34.65, 32.9],
  [34.66, 32.7],
  [34.66, 32.63],
  [34.75, 32.42],
  [34.85, 32.37],
  [34.98, 32.33],
];

const COASTLINE_PATH = `M${COASTLINE.map(([lat, lon]) => project(lat, lon).join(',')).join(' L')} Z`;

/** Where each destination's name sits relative to its dot, so labels don't collide. */
const LABEL_BELOW = new Set(['paphos', 'limassol', 'larnaca']);

function pointOf(destination: Destination): Point {
  return project(destination.coordinates.lat, destination.coordinates.lon);
}

function describe(trip: Trip): string {
  const names = trip.map((id) => findDestination(id)?.name).filter((name) => name !== undefined);
  if (names.length === 0) return 'Map of Cyprus showing the six destinations. Your trip has no stops yet.';
  if (names.length === 1) return `Map of Cyprus showing your trip: ${names[0]}.`;
  return `Map of Cyprus showing your route: ${names.join(', then ')}.`;
}

export default function TripMap({ trip }: TripMapProps) {
  const route = trip
    .map((id) => findDestination(id))
    .filter((destination) => destination !== undefined)
    .map((destination) => pointOf(destination).join(','))
    .join(' ');

  return (
    <figure className="trip-map">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={describe(trip)} data-testid="trip-map">
        <rect className="trip-map__sea" width={WIDTH} height={HEIGHT} rx="8" />
        <path className="trip-map__land" d={COASTLINE_PATH} />
        {trip.length > 1 && <polyline className="trip-map__route" points={route} />}
        {DESTINATIONS.map((destination) => {
          const [x, y] = pointOf(destination);
          const stop = trip.indexOf(destination.id);
          const inTrip = stop !== -1;
          const below = LABEL_BELOW.has(destination.id);
          return (
            <g
              key={destination.id}
              className={inTrip ? 'trip-map__place trip-map__place--stop' : 'trip-map__place'}
              data-place={destination.id}
              aria-hidden="true"
            >
              <circle cx={x} cy={y} r={inTrip ? 6.5 : 3} />
              {inTrip && (
                <text className="trip-map__number" x={x} y={y}>
                  {stop + 1}
                </text>
              )}
              <text className="trip-map__label" x={x} y={below ? y + (inTrip ? 15 : 11) : y - (inTrip ? 10 : 6)}>
                {destination.name}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
