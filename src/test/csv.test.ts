import { describe, expect, it } from 'vitest';
import type { Transaction } from '../types/transaction';
import { buildTransactionsCsv } from '../utils/csv';

describe('CSV export utility', () => {
  it('serializes transactions with signed CHF amounts and escapes quotes/formulas', () => {
    const transactions: Transaction[] = [
      {
        id: '1',
        title: 'Salary, Bonus',
        amount: 6500,
        type: 'income',
        category: 'salary',
        date: '2026-12-01',
        notes: 'Q4 "special" payout',
        createdAt: '2026-12-01T08:00:00Z',
      },
      {
        id: '2',
        title: '=SUM(A1:A2)',
        amount: 45.5,
        type: 'expense',
        category: 'food',
        date: '2026-12-02',
        createdAt: '2026-12-02T12:00:00Z',
      },
    ];

    const csv = buildTransactionsCsv(transactions);
    const lines = csv.split('\r\n');

    expect(lines[0]).toBe('Date,Type,Category,Description,Amount (CHF),Notes');
    expect(lines[1]).toBe(
      '2026-12-01,Income,Salary,"Salary, Bonus",6500.00,"Q4 ""special"" payout"',
    );
    expect(lines[2]).toBe("2026-12-02,Expense,Food,'=SUM(A1:A2),-45.50,");
  });
});
