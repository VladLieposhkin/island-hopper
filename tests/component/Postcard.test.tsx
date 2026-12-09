import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from '../../src/App';

const EXAMPLE = ['Greetings from Cyprus!', 'Nicosia → Troodos → Paphos', '🏙️⛰️🏛️', '3 stops, 0 regrets.'];

function setup() {
  const user = userEvent.setup();
  render(<App />);
  return { user };
}

function tripRegion() {
  return screen.getByRole('region', { name: 'My Trip' });
}

async function addStops(user: ReturnType<typeof userEvent.setup>, names: string[]) {
  for (const name of names) {
    await user.click(screen.getByRole('button', { name: `Add ${name} to My Trip` }));
  }
}

/** The text lines of the open postcard, in order. */
function postcardLines() {
  const postcard = screen.getByRole('article');
  return [
    within(postcard).getByRole('heading').textContent,
    ...Array.from(postcard.querySelectorAll('p')).map((p) => p.textContent),
  ];
}

function mockClipboard(writeText: (text: string) => Promise<void>) {
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
}

afterEach(() => {
  Reflect.deleteProperty(navigator, 'clipboard');
});

describe('Trip postcard', () => {
  it('offers Write my postcard only when the trip has a stop', async () => {
    const { user } = setup();
    expect(screen.queryByRole('button', { name: 'Write my postcard' })).not.toBeInTheDocument();

    await addStops(user, ['Paphos']);
    expect(within(tripRegion()).getByRole('button', { name: 'Write my postcard' })).toBeInTheDocument();
  });

  it('shows the example postcard line by line, with a heading', async () => {
    const { user } = setup();
    await addStops(user, ['Nicosia', 'Troodos', 'Paphos']);
    await user.click(screen.getByRole('button', { name: 'Write my postcard' }));

    expect(screen.getByRole('heading', { name: 'Greetings from Cyprus!' })).toBeInTheDocument();
    expect(postcardLines()).toEqual(EXAMPLE);
    // The emoji line is read out, not hidden from screen readers.
    expect(screen.getByText('🏙️⛰️🏛️').closest('[aria-hidden="true"]')).toBeNull();
  });

  it('uses the singular sign-off for one stop', async () => {
    const { user } = setup();
    await addStops(user, ['Paphos']);
    await user.click(screen.getByRole('button', { name: 'Write my postcard' }));
    expect(screen.getByText('1 stop, 0 regrets.')).toBeInTheDocument();
  });

  it('updates as the trip changes and closes when the trip is empty', async () => {
    const { user } = setup();
    await addStops(user, ['Nicosia', 'Paphos']);
    await user.click(screen.getByRole('button', { name: 'Write my postcard' }));
    expect(postcardLines()[1]).toBe('Nicosia → Paphos');

    await user.click(screen.getByRole('button', { name: 'Add Troodos to My Trip' }));
    expect(postcardLines()[1]).toBe('Nicosia → Paphos → Troodos');

    await user.click(screen.getByRole('button', { name: 'Move Troodos up' }));
    expect(postcardLines()[1]).toBe('Nicosia → Troodos → Paphos');

    await user.click(screen.getByRole('button', { name: 'Remove Nicosia from My Trip' }));
    expect(postcardLines()[1]).toBe('Troodos → Paphos');

    await user.click(screen.getByRole('button', { name: 'Remove Troodos from My Trip' }));
    await user.click(screen.getByRole('button', { name: 'Remove Paphos from My Trip' }));
    expect(screen.queryByRole('article')).not.toBeInTheDocument();

    // Adding a stop again does not bring the old postcard back.
    await addStops(user, ['Paphos']);
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
  });

  it('copies the postcard text and announces it', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const { user } = setup();
    mockClipboard(writeText);
    await addStops(user, ['Nicosia', 'Troodos', 'Paphos']);
    await user.click(screen.getByRole('button', { name: 'Write my postcard' }));
    await user.click(screen.getByRole('button', { name: 'Copy postcard' }));

    expect(writeText).toHaveBeenCalledWith(EXAMPLE.join('\n'));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Postcard copied.'));
  });

  it('says so when copying fails', async () => {
    const { user } = setup();
    mockClipboard(() => Promise.reject(new Error('denied')));
    await addStops(user, ['Paphos']);
    await user.click(screen.getByRole('button', { name: 'Write my postcard' }));
    await user.click(screen.getByRole('button', { name: 'Copy postcard' }));

    await waitFor(() =>
      expect(screen.getByRole('status')).toHaveTextContent("Couldn't copy. Select the text and copy it yourself."),
    );
  });

  it('announces the message again when copied twice', async () => {
    const { user } = setup();
    mockClipboard(() => Promise.resolve());
    await addStops(user, ['Paphos']);
    await user.click(screen.getByRole('button', { name: 'Write my postcard' }));

    const status = screen.getByRole('status');
    const seen: string[] = [];
    const observer = new MutationObserver(() => seen.push(status.textContent ?? ''));
    observer.observe(status, { childList: true, characterData: true, subtree: true });

    await user.click(screen.getByRole('button', { name: 'Copy postcard' }));
    await waitFor(() => expect(status).toHaveTextContent('Postcard copied.'));
    await user.click(screen.getByRole('button', { name: 'Copy postcard' }));
    await waitFor(() => expect(seen.filter((text) => text === 'Postcard copied.')).toHaveLength(2));
    // The region was emptied in between, so assistive technology sees a change.
    expect(seen).toContain('');
    observer.disconnect();
  });

  it('does not store the postcard', async () => {
    const { user } = setup();
    await addStops(user, ['Paphos']);
    await user.click(screen.getByRole('button', { name: 'Write my postcard' }));
    expect(Object.values(localStorage).join('')).not.toMatch(/Greetings/);
  });
});
