import { findDestination } from '../data/destinations';
import { formatStopCount, type Trip } from './trip';

export interface Postcard {
  heading: string;
  route: string;
  emojis: string;
  signOff: string;
}

/** Builds the postcard for a trip. It is derived from the trip and never stored. */
export function buildPostcard(trip: Trip): Postcard {
  const stops = trip.flatMap((id) => findDestination(id) ?? []);
  return {
    heading: 'Greetings from Cyprus!',
    route: stops.map((stop) => stop.name).join(' → '),
    emojis: stops.map((stop) => stop.emoji).join(''),
    signOff: `${formatStopCount(stops.length)}, 0 regrets.`,
  };
}

/** The postcard as plain text, one line per part, for the clipboard. */
export function postcardText(postcard: Postcard): string {
  return [postcard.heading, postcard.route, postcard.emojis, postcard.signOff].join('\n');
}
