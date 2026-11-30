export type Category = 'City' | 'Coast' | 'History' | 'Mountains';

export interface Destination {
  /** Stable identifier used for persistence. Never change an existing ID. */
  id: string;
  name: string;
  category: Category;
  description: string;
  /** Decorative emoji rendered locally. */
  emoji: string;
  /** Text alternative describing the emoji. */
  emojiLabel: string;
}

export const DESTINATIONS: readonly Destination[] = [
  {
    id: 'nicosia',
    name: 'Nicosia',
    category: 'City',
    description: 'Wander the old town inside its Venetian walls and browse busy little streets.',
    emoji: '🏙️',
    emojiLabel: 'City buildings',
  },
  {
    id: 'larnaca',
    name: 'Larnaca',
    category: 'Coast',
    description: 'Stroll the palm-lined seafront and look out for flamingos on the salt lake.',
    emoji: '🦩',
    emojiLabel: 'Flamingo',
  },
  {
    id: 'limassol',
    name: 'Limassol',
    category: 'Coast',
    description: 'Walk the marina, explore the castle and enjoy a long promenade by the sea.',
    emoji: '⛵',
    emojiLabel: 'Sailing boat',
  },
  {
    id: 'paphos',
    name: 'Paphos',
    category: 'History',
    description: 'Discover ancient mosaics, tombs and a harbour fort full of stories.',
    emoji: '🏛️',
    emojiLabel: 'Ancient columns',
  },
  {
    id: 'troodos',
    name: 'Troodos',
    category: 'Mountains',
    description: 'Breathe pine-scented air on cool mountain trails and visit hillside villages.',
    emoji: '⛰️',
    emojiLabel: 'Mountain',
  },
  {
    id: 'ayia-napa',
    name: 'Ayia Napa',
    category: 'Coast',
    description: 'Swim in clear water and walk the sea caves along the rocky coastline.',
    emoji: '🏖️',
    emojiLabel: 'Beach with umbrella',
  },
];

export function findDestination(id: string): Destination | undefined {
  return DESTINATIONS.find((destination) => destination.id === id);
}
