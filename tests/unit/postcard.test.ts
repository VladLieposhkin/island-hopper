import { describe, expect, it } from 'vitest';
import { buildPostcard, postcardText } from '../../src/lib/postcard';

describe('buildPostcard', () => {
  it('builds the example postcard in trip order', () => {
    const postcard = buildPostcard(['nicosia', 'troodos', 'paphos']);
    expect(postcardText(postcard)).toBe(
      ['Greetings from Cyprus!', 'Nicosia → Troodos → Paphos', '🏙️⛰️🏛️', '3 stops, 0 regrets.'].join('\n'),
    );
  });

  it('uses the singular sign-off for one stop', () => {
    expect(buildPostcard(['paphos']).signOff).toBe('1 stop, 0 regrets.');
  });

  it('follows a reordered trip', () => {
    expect(buildPostcard(['paphos', 'nicosia']).route).toBe('Paphos → Nicosia');
  });
});
