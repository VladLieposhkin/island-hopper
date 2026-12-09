import { describe, expect, it } from 'vitest';
import { postcardLines } from '../../src/lib/trip';

describe('postcardLines', () => {
  it('writes the example postcard', () => {
    expect(
      postcardLines([
        { name: 'Nicosia', emoji: '🏙️' },
        { name: 'Troodos', emoji: '⛰️' },
        { name: 'Paphos', emoji: '🏛️' },
      ]),
    ).toEqual(['Greetings from Cyprus!', 'Nicosia → Troodos → Paphos', '🏙️⛰️🏛️', '3 stops, 0 regrets.']);
  });

  it('uses the singular for one stop', () => {
    expect(postcardLines([{ name: 'Paphos', emoji: '🏛️' }])[3]).toBe('1 stop, 0 regrets.');
  });
});
