import { describe, expect, it } from 'vitest';
import { buildPostcard, postcardText } from '../../src/lib/postcard';

describe('buildPostcard', () => {
  it('builds the example postcard for Nicosia, Troodos, Paphos', () => {
    expect(postcardText(buildPostcard(['nicosia', 'troodos', 'paphos']))).toBe(
      'Greetings from Cyprus!\nNicosia → Troodos → Paphos\n🏙️⛰️🏛️\n3 stops, 0 regrets.',
    );
  });

  it('uses the singular sign-off for one stop', () => {
    expect(buildPostcard(['paphos']).signOff).toBe('1 stop, 0 regrets.');
  });

  it('follows trip order', () => {
    expect(buildPostcard(['paphos', 'nicosia']).route).toBe('Paphos → Nicosia');
  });
});
