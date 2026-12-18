import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';

describe('App integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders the dashboard with CHF metrics and sample transactions', () => {
    render(<App />);
    expect(screen.getByText('LedgerFlow')).toBeInTheDocument();
    expect(screen.getByText('Total Income')).toBeInTheDocument();
    expect(screen.getByText('Total Expenses')).toBeInTheDocument();
    expect(
      screen.getAllByText('Monthly Salary — Helvetia Tech AG').length,
    ).toBeGreaterThan(0);
  });

  it('validates and adds a new transaction via the modal', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /add transaction/i }));
    const dialog = screen.getByRole('dialog');

    // Submit empty form to trigger validation
    await user.click(within(dialog).getByRole('button', { name: /add transaction/i }));
    expect(
      within(dialog).getByText(/please enter a description/i),
    ).toBeInTheDocument();

    // Fill out valid transaction
    await user.type(within(dialog).getByLabelText(/description/i), 'ZVV Tram Pass');
    await user.type(within(dialog).getByLabelText(/amount/i), '85');
    await user.selectOptions(within(dialog).getByLabelText(/category/i), 'transport');
    await user.click(within(dialog).getByRole('button', { name: /add transaction/i }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getAllByText('ZVV Tram Pass').length).toBeGreaterThan(0);
  });

  it('filters transactions by search query and toggles dark mode', async () => {
    const user = userEvent.setup();
    render(<App />);

    const searchInput = screen.getByLabelText(/search transactions/i);
    await user.type(searchInput, 'Migros');

    expect(screen.getAllByText('Migros Weekly Groceries').length).toBeGreaterThan(0);
    expect(screen.queryByText('Swisscom Fiber & Mobile')).not.toBeInTheDocument();

    const themeButton = screen.getByRole('button', { name: /switch to/i });
    await user.click(themeButton);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('deletes a transaction after confirmation', async () => {
    const user = userEvent.setup();
    render(<App />);

    const deleteButtons = screen.getAllByRole('button', {
      name: /delete swisscom fiber & mobile/i,
    });
    await user.click(deleteButtons[0]);

    const confirmDialog = screen.getByRole('alertdialog');
    await user.click(within(confirmDialog).getByRole('button', { name: /^delete$/i }));

    expect(screen.queryByText('Swisscom Fiber & Mobile')).not.toBeInTheDocument();
  });
});
