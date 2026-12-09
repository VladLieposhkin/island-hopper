import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from '../../src/App';

afterEach(() => vi.restoreAllMocks());

async function setup(names: string[]) {
  const user = userEvent.setup();
  render(<App />);
  for (const name of names) await user.click(screen.getByRole('button', { name: `Add ${name} to My Trip` }));
  return user;
}

const open = (user: ReturnType<typeof userEvent.setup>) =>
  user.click(screen.getByRole('button', { name: 'Write my postcard' }));

describe('Trip postcard', () => {
  it('only offers the action when the trip has a stop', async () => {
    const user = await setup([]);
    expect(screen.queryByRole('button', { name: 'Write my postcard' })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Add Paphos to My Trip' }));
    expect(screen.getByRole('button', { name: 'Write my postcard' })).toBeInTheDocument();
  });

  it('shows the postcard, follows the trip and closes when it empties', async () => {
    const user = await setup(['Nicosia', 'Troodos', 'Paphos']);
    await open(user);
    const card = screen.getByRole('region', { name: 'Greetings from Cyprus!' });
    expect(within(card).getByText('Nicosia → Troodos → Paphos')).toBeInTheDocument();
    expect(within(card).getByText('🏙️⛰️🏛️')).toBeInTheDocument();
    expect(within(card).getByText('3 stops, 0 regrets.')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Move Paphos up' }));
    expect(within(card).getByText('Nicosia → Paphos → Troodos')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Remove Troodos from My Trip' }));
    await user.click(screen.getByRole('button', { name: 'Remove Paphos from My Trip' }));
    expect(within(card).getByText('1 stop, 0 regrets.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Remove Nicosia from My Trip' }));
    expect(screen.queryByRole('region', { name: 'Greetings from Cyprus!' })).not.toBeInTheDocument();
  });

  it('copies the text and announces it', async () => {
    const user = await setup(['Paphos']);
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue();
    await open(user);
    await user.click(screen.getByRole('button', { name: 'Copy postcard' }));
    expect(await screen.findByText('Postcard copied.')).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith('Greetings from Cyprus!\nPaphos\n🏛️\n1 stop, 0 regrets.');
  });

  it('reports a failed copy', async () => {
    const user = await setup(['Paphos']);
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('no'));
    await open(user);
    await user.click(screen.getByRole('button', { name: 'Copy postcard' }));
    expect(await screen.findByText("Couldn't copy. Select the text and copy it yourself.")).toBeInTheDocument();
  });

  it('is closed after a reload', async () => {
    await setup(['Paphos']);
    render(<App />);
    expect(screen.queryByRole('region', { name: 'Greetings from Cyprus!' })).not.toBeInTheDocument();
  });
});
