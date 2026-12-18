export type TransactionType = 'income' | 'expense';

export type CategoryId =
  | 'salary'
  | 'freelance'
  | 'investments'
  | 'food'
  | 'shopping'
  | 'transport'
  | 'entertainment'
  | 'housing'
  | 'utilities'
  | 'health'
  | 'other';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: CategoryId;
  date: string; // ISO date YYYY-MM-DD
  notes?: string;
  createdAt: string;
}

export interface TransactionInput {
  title: string;
  amount: number;
  type: TransactionType;
  category: CategoryId;
  date: string;
  notes?: string;
}

export type SortOption = 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc';

export interface TransactionFilterState {
  search: string;
  type: 'all' | TransactionType;
  category: 'all' | CategoryId;
  sortBy: SortOption;
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  color: string;
  badgeBgLight: string;
  badgeBgDark: string;
  badgeTextLight: string;
  badgeTextDark: string;
  types: TransactionType[];
}

export interface DashboardSummary {
  totalBalance: number;
  totalIncome: number;
  totalExpenses: number;
  savingsRate: number;
  transactionCount: number;
}

export interface CategoryBreakdownItem {
  category: CategoryId;
  label: string;
  amount: number;
  percentage: number;
  color: string;
  count: number;
}

export interface MonthlyCashflowPoint {
  monthKey: string; // YYYY-MM
  label: string; // e.g., "Dec 26"
  income: number;
  expenses: number;
  net: number;
}
