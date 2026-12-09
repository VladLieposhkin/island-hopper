import { describe, expect, it } from 'vitest';
import { postcardText, writePostcard } from '../../src/lib/postcard';

const nicosia = { name: 'Nicosia', emoji: '🏙️' };
const troodos = { name: 'Troodos', emoji: '⛰️' };
const paphos = { name: 'Paphos', emoji: '🏛️' };

describe('writePostcard', () => {
  it('writes the example postcard in trip order', () => {
    expect(postcardText(writePostcard([nicosia, troodos, paphos]))).toBe(
      'Greetings from Cyprus!\nNicosia → Troodos → Paphos\n🏙️⛰️🏛️\n3 stops, 0 regrets.',
    );
  });

  it('uses the singular sign-off for one stop', () => {
    const postcard = writePostcard([paphos]);
    expect(postcard.route).toBe('Paphos');
    expect(postcard.signOff).toBe('1 stop, 0 regrets.');
  });

  it('follows the order of the stops', () => {
    expect(writePostcard([paphos, nicosia]).route).toBe('Paphos → Nicosia');
  });
});
