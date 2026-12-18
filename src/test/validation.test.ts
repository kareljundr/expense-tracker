import { describe, expect, it } from 'vitest';
import { toTransactionInput, validateTransactionForm } from '../utils/validation';

describe('transaction form validation', () => {
  it('rejects empty title, non-positive amount, and mismatched category', () => {
    const errors = validateTransactionForm({
      title: ' ',
      amount: '0',
      type: 'expense',
      category: 'salary',
      date: '',
      notes: '',
    });

    expect(errors.title).toBeDefined();
    expect(errors.amount).toBeDefined();
    expect(errors.category).toBeDefined();
    expect(errors.date).toBeDefined();
  });

  it('accepts valid values and converts comma decimals cleanly', () => {
    const values = {
      title: '  Coop Lunch  ',
      amount: '24,556',
      type: 'expense' as const,
      category: 'food' as const,
      date: '2026-12-18',
      notes: '  Sandwich and tea ',
    };

    expect(validateTransactionForm(values)).toEqual({});
    expect(toTransactionInput(values)).toEqual({
      title: 'Coop Lunch',
      amount: 24.56,
      type: 'expense',
      category: 'food',
      date: '2026-12-18',
      notes: 'Sandwich and tea',
    });
  });
});
