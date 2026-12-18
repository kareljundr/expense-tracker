import { describe, expect, it } from 'vitest';
import type { Transaction } from '../types/transaction';
import {
  applyTransactionFilters,
  calculateExpenseByCategory,
  calculateMonthlyCashflow,
  calculateSummary,
  filterByMonth,
  getAvailableMonths,
} from '../utils/analytics';

const SAMPLE: Transaction[] = [
  {
    id: '1',
    title: 'Salary',
    amount: 5000,
    type: 'income',
    category: 'salary',
    date: '2026-12-01',
    createdAt: '2026-12-01T08:00:00Z',
  },
  {
    id: '2',
    title: 'Migros Groceries',
    amount: 150,
    type: 'expense',
    category: 'food',
    date: '2026-12-05',
    notes: 'Weekly shopping',
    createdAt: '2026-12-05T12:00:00Z',
  },
  {
    id: '3',
    title: 'SBB Ticket',
    amount: 85,
    type: 'expense',
    category: 'transport',
    date: '2026-12-10',
    createdAt: '2026-12-10T10:00:00Z',
  },
  {
    id: '4',
    title: 'November Dinner',
    amount: 120,
    type: 'expense',
    category: 'food',
    date: '2026-11-20',
    createdAt: '2026-11-20T20:00:00Z',
  },
];

describe('analytics utilities', () => {
  it('computes available months in descending order', () => {
    expect(getAvailableMonths(SAMPLE)).toEqual(['2026-12', '2026-11']);
  });

  it('filters transactions by month or returns all', () => {
    expect(filterByMonth(SAMPLE, '2026-12')).toHaveLength(3);
    expect(filterByMonth(SAMPLE, 'all')).toHaveLength(4);
  });

  it('calculates balance, income, expenses, and savings rate accurately', () => {
    const dec = filterByMonth(SAMPLE, '2026-12');
    const summary = calculateSummary(dec);
    expect(summary.totalIncome).toBe(5000);
    expect(summary.totalExpenses).toBe(235);
    expect(summary.totalBalance).toBe(4765);
    expect(summary.savingsRate).toBe(95.3);
    expect(summary.transactionCount).toBe(3);
  });

  it('aggregates expenses by category sorted by highest spend', () => {
    const dec = filterByMonth(SAMPLE, '2026-12');
    const breakdown = calculateExpenseByCategory(dec);
    expect(breakdown).toHaveLength(2);
    expect(breakdown[0].category).toBe('food');
    expect(breakdown[0].amount).toBe(150);
    expect(breakdown[1].category).toBe('transport');
    expect(breakdown[1].amount).toBe(85);
  });

  it('builds chronological monthly cashflow series', () => {
    const series = calculateMonthlyCashflow(SAMPLE, 6);
    expect(series).toHaveLength(2);
    expect(series[0].monthKey).toBe('2026-11');
    expect(series[0].expenses).toBe(120);
    expect(series[0].net).toBe(-120);
    expect(series[1].monthKey).toBe('2026-12');
    expect(series[1].income).toBe(5000);
    expect(series[1].expenses).toBe(235);
  });

  it('applies search, type, category, and sorting filters', () => {
    const bySearch = applyTransactionFilters(SAMPLE, {
      search: 'weekly',
      type: 'all',
      category: 'all',
      sortBy: 'date-desc',
    });
    expect(bySearch.map((t) => t.id)).toEqual(['2']);

    const sortedByAmount = applyTransactionFilters(SAMPLE, {
      search: '',
      type: 'expense',
      category: 'all',
      sortBy: 'amount-desc',
    });
    expect(sortedByAmount.map((t) => t.id)).toEqual(['2', '4', '3']);
  });
});
