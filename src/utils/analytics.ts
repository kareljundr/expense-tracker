import { CATEGORY_MAP } from '../constants/categories';
import type {
  CategoryBreakdownItem,
  CategoryId,
  DashboardSummary,
  MonthlyCashflowPoint,
  Transaction,
  TransactionFilterState,
} from '../types/transaction';
import { formatMonthLabel, getMonthKey } from './format';

/**
 * Returns sorted list of unique YYYY-MM keys descending (newest month first).
 */
export function getAvailableMonths(transactions: Transaction[]): string[] {
  const monthSet = new Set<string>();
  for (const tx of transactions) {
    const key = getMonthKey(tx.date);
    if (/^\d{4}-\d{2}$/.test(key)) {
      monthSet.add(key);
    }
  }
  return Array.from(monthSet).sort((a, b) => b.localeCompare(a));
}

/**
 * Filters transactions by selected month ("all" or "YYYY-MM").
 */
export function filterByMonth(
  transactions: Transaction[],
  selectedMonth: string,
): Transaction[] {
  if (selectedMonth === 'all') {
    return transactions;
  }
  return transactions.filter((tx) => getMonthKey(tx.date) === selectedMonth);
}

/**
 * Applies search query, type, category, and sorting to transactions.
 */
export function applyTransactionFilters(
  transactions: Transaction[],
  filters: TransactionFilterState,
): Transaction[] {
  const query = filters.search.trim().toLowerCase();

  const filtered = transactions.filter((tx) => {
    if (filters.type !== 'all' && tx.type !== filters.type) {
      return false;
    }
    if (filters.category !== 'all' && tx.category !== filters.category) {
      return false;
    }
    if (query) {
      const categoryLabel = CATEGORY_MAP[tx.category]?.label.toLowerCase() ?? '';
      const haystack = `${tx.title} ${tx.notes ?? ''} ${categoryLabel}`.toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sortBy) {
      case 'date-asc':
        return a.date.localeCompare(b.date) || a.createdAt.localeCompare(b.createdAt);
      case 'amount-desc':
        return b.amount - a.amount || b.date.localeCompare(a.date);
      case 'amount-asc':
        return a.amount - b.amount || b.date.localeCompare(a.date);
      case 'date-desc':
      default:
        return b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt);
    }
  });
}

/**
 * Computes balance, income, expenses, and savings rate for a set of transactions.
 */
export function calculateSummary(transactions: Transaction[]): DashboardSummary {
  let totalIncome = 0;
  let totalExpenses = 0;

  for (const tx of transactions) {
    if (tx.type === 'income') {
      totalIncome += tx.amount;
    } else {
      totalExpenses += tx.amount;
    }
  }

  const totalBalance = totalIncome - totalExpenses;
  const savingsRate =
    totalIncome > 0 ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 1000) / 10 : 0;

  return {
    totalBalance: Math.round(totalBalance * 100) / 100,
    totalIncome: Math.round(totalIncome * 100) / 100,
    totalExpenses: Math.round(totalExpenses * 100) / 100,
    savingsRate,
    transactionCount: transactions.length,
  };
}

/**
 * Aggregates expense transactions by category, sorted highest spend first.
 */
export function calculateExpenseByCategory(
  transactions: Transaction[],
): CategoryBreakdownItem[] {
  const expenses = transactions.filter((tx) => tx.type === 'expense');
  const totalExpenses = expenses.reduce((sum, tx) => sum + tx.amount, 0);

  if (totalExpenses === 0) {
    return [];
  }

  const grouped = new Map<CategoryId, { amount: number; count: number }>();

  for (const tx of expenses) {
    const prev = grouped.get(tx.category) ?? { amount: 0, count: 0 };
    grouped.set(tx.category, {
      amount: prev.amount + tx.amount,
      count: prev.count + 1,
    });
  }

  return Array.from(grouped.entries())
    .map(([category, data]) => {
      const meta = CATEGORY_MAP[category];
      return {
        category,
        label: meta.label,
        amount: Math.round(data.amount * 100) / 100,
        percentage: Math.round((data.amount / totalExpenses) * 1000) / 10,
        color: meta.color,
        count: data.count,
      };
    })
    .sort((a, b) => b.amount - a.amount);
}

/**
 * Builds monthly income vs. expense time series ordered chronologically.
 */
export function calculateMonthlyCashflow(
  transactions: Transaction[],
  maxMonths = 6,
): MonthlyCashflowPoint[] {
  const monthMap = new Map<string, { income: number; expenses: number }>();

  for (const tx of transactions) {
    const monthKey = getMonthKey(tx.date);
    if (!/^\d{4}-\d{2}$/.test(monthKey)) {
      continue;
    }
    const entry = monthMap.get(monthKey) ?? { income: 0, expenses: 0 };
    if (tx.type === 'income') {
      entry.income += tx.amount;
    } else {
      entry.expenses += tx.amount;
    }
    monthMap.set(monthKey, entry);
  }

  const sortedKeys = Array.from(monthMap.keys()).sort((a, b) => a.localeCompare(b));
  const slicedKeys = maxMonths > 0 ? sortedKeys.slice(-maxMonths) : sortedKeys;

  return slicedKeys.map((monthKey) => {
    const { income, expenses } = monthMap.get(monthKey)!;
    const roundedIncome = Math.round(income * 100) / 100;
    const roundedExpenses = Math.round(expenses * 100) / 100;
    return {
      monthKey,
      label: formatMonthLabel(monthKey, true),
      income: roundedIncome,
      expenses: roundedExpenses,
      net: Math.round((roundedIncome - roundedExpenses) * 100) / 100,
    };
  });
}
