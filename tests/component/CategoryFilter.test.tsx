import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../../src/App';

// Semantics are not fixed by the issue. These helpers accept either a radio group
// (role radio, aria-checked / checked) or toggle buttons (role button, aria-pressed).

const CATEGORIES = ['All', 'City', 'Coast', 'History', 'Mountains'] as const;
type Category = (typeof CATEGORIES)[number];
const FILTERED = ['City', 'Coast', 'History', 'Mountains'] as const;

function first<T>(items: readonly T[]): T {
  const [item] = items;
  if (item === undefined) throw new Error('Expected at least one item');
  return item;
}

const EXPECTED: Record<Category, string[]> = {
  All: ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa'],
  City: ['Nicosia'],
  Coast: ['Larnaca', 'Limassol', 'Ayia Napa'],
  History: ['Paphos'],
  Mountains: ['Troodos'],
};

const ANNOUNCEMENT: Record<Category, string> = {
  All: 'Showing all 6 destinations',
  City: 'Showing 1 City destination',
  Coast: 'Showing 3 Coast destinations',
  History: 'Showing 1 History destination',
  Mountains: 'Showing 1 Mountains destination',
};

function setup() {
  const user = userEvent.setup();
  render(<App />);
  return { user };
}

function option(name: Category) {
  const exact = new RegExp(`^${name}$`);
  const found = [
    ...screen.queryAllByRole('radio', { name: exact }),
    ...screen.queryAllByRole('button', { name: exact }),
  ];
  expect(found, `option "${name}" of the category filter`).toHaveLength(1);
  return first(found);
}

function isChosen(name: Category) {
  const el = option(name);
  if (el instanceof HTMLInputElement && el.type === 'radio') return el.checked;
  const state = el.getAttribute('aria-checked') ?? el.getAttribute('aria-pressed');
  return state === 'true';
}

function expectOnlyChosen(name: Category) {
  for (const category of CATEGORIES) {
    expect(isChosen(category), `${category} chosen state`).toBe(category === name);
  }
}

function shownDestinations() {
  const region = screen.getByRole('region', { name: 'Destinations' });
  return within(region)
    .getAllByRole('heading', { level: 3 })
    .map((heading) => heading.textContent);
}

function tripRegion() {
  return screen.getByRole('region', { name: 'My Trip' });
}

function statusText() {
  return (screen.getByRole('status').textContent ?? '').trim();
}

describe('Category filter', () => {
  it('criterion 1: on first open All is chosen, all six are shown and the status is empty', () => {
    setup();
    for (const category of CATEGORIES) expect(option(category)).toBeInTheDocument();
    expectOnlyChosen('All');
    expect(shownDestinations()).toEqual(EXPECTED.All);
    expect(statusText()).toBe('');
  });

  it('criterion 1 (FR-1): the filter sits above the Destinations list', () => {
    setup();
    const region = screen.getByRole('region', { name: 'Destinations' });
    const firstHeading = first(within(region).getAllByRole('heading', { level: 3 }));
    const position = option('All').compareDocumentPosition(firstHeading);
    expect(position & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  for (const category of FILTERED) {
    it(`criterion 2: choosing ${category} shows exactly its destinations`, async () => {
      const { user } = setup();
      await user.click(option(category));
      expect(shownDestinations()).toEqual(EXPECTED[category]);
      expectOnlyChosen(category);
    });
  }

  for (const category of FILTERED) {
    it(`criterion 3: after ${category}, choosing All shows all six again`, async () => {
      const { user } = setup();
      await user.click(option(category));
      await user.click(option('All'));
      expect(shownDestinations()).toEqual(EXPECTED.All);
      expectOnlyChosen('All');
    });
  }

  it('criterion 4: Space on a focused option chooses it (Enter is covered in the browser test)', async () => {
    const { user } = setup();
    option('Coast').focus();
    await user.keyboard(' ');
    expect(shownDestinations()).toEqual(EXPECTED.Coast);
    expectOnlyChosen('Coast');

    option('Mountains').focus();
    await user.keyboard(' ');
    expect(shownDestinations()).toEqual(EXPECTED.Mountains);
    expectOnlyChosen('Mountains');
  });

  it('criterion 5: the chosen option is exposed in accessibility state and the result is announced', async () => {
    const { user } = setup();
    for (const category of ['Coast', 'City', 'History', 'Mountains', 'All'] as const) {
      await user.click(option(category));
      expectOnlyChosen(category);
      expect(statusText()).toBe(ANNOUNCEMENT[category]);
    }
  });

  it('criterion 7: stops hidden by the filter stay in My Trip, the count and the map', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Paphos to My Trip' }));
    await user.click(screen.getByRole('button', { name: 'Add Larnaca to My Trip' }));

    await user.click(option('Mountains'));
    expect(shownDestinations()).toEqual(['Troodos']);

    const trip = tripRegion();
    expect(
      within(trip)
        .getAllByRole('button', { name: /^Remove .+ from My Trip$/ })
        .map((b) => b.getAttribute('aria-label')),
    ).toEqual(['Remove Paphos from My Trip', 'Remove Larnaca from My Trip']);
    expect(within(trip).getByText('2 stops')).toBeInTheDocument();
    expect(within(trip).getByRole('img', { name: /^Map of Cyprus/ })).toHaveAccessibleName(
      'Map of Cyprus showing your route: Paphos, then Larnaca.',
    );
  });

  it('edge case: choosing the already-chosen option changes nothing and announces nothing', async () => {
    const { user } = setup();
    await user.click(option('All'));
    expect(statusText()).toBe('');

    await user.click(option('Coast'));
    await user.click(screen.getByRole('button', { name: 'Add Larnaca to My Trip' }));
    expect(screen.getByRole('status')).toHaveTextContent('Added Larnaca to My Trip.');

    await user.click(option('Coast'));
    expect(screen.getByRole('status')).toHaveTextContent('Added Larnaca to My Trip.');
    expect(shownDestinations()).toEqual(EXPECTED.Coast);
    expectOnlyChosen('Coast');
  });

  it('edge case: Reset trip clears My Trip and leaves the filter alone', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Larnaca to My Trip' }));
    await user.click(option('Coast'));

    await user.click(screen.getByRole('button', { name: 'Reset trip' }));
    await user.click(screen.getByRole('button', { name: 'Yes, reset trip' }));

    expect(within(tripRegion()).getByText('0 stops')).toBeInTheDocument();
    expectOnlyChosen('Coast');
    expect(shownDestinations()).toEqual(EXPECTED.Coast);
  });
});
