import {
  Briefcase,
  Car,
  Film,
  HeartPulse,
  Home,
  Laptop,
  MoreHorizontal,
  ShoppingBag,
  TrendingUp,
  Utensils,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { CategoryId, CategoryMeta, TransactionType } from '../types/transaction';

export const CATEGORY_LIST: CategoryMeta[] = [
  {
    id: 'food',
    label: 'Food',
    color: '#10B981',
    badgeBgLight: 'bg-emerald-50',
    badgeBgDark: 'dark:bg-emerald-500/15',
    badgeTextLight: 'text-emerald-700',
    badgeTextDark: 'dark:text-emerald-300',
    types: ['expense'],
  },
  {
    id: 'shopping',
    label: 'Shopping',
    color: '#3B82F6',
    badgeBgLight: 'bg-blue-50',
    badgeBgDark: 'dark:bg-blue-500/15',
    badgeTextLight: 'text-blue-700',
    badgeTextDark: 'dark:text-blue-300',
    types: ['expense'],
  },
  {
    id: 'transport',
    label: 'Transport',
    color: '#0EA5E9',
    badgeBgLight: 'bg-sky-50',
    badgeBgDark: 'dark:bg-sky-500/15',
    badgeTextLight: 'text-sky-700',
    badgeTextDark: 'dark:text-sky-300',
    types: ['expense'],
  },
  {
    id: 'entertainment',
    label: 'Entertainment',
    color: '#8B5CF6',
    badgeBgLight: 'bg-violet-50',
    badgeBgDark: 'dark:bg-violet-500/15',
    badgeTextLight: 'text-violet-700',
    badgeTextDark: 'dark:text-violet-300',
    types: ['expense'],
  },
  {
    id: 'housing',
    label: 'Housing',
    color: '#1E3A8A',
    badgeBgLight: 'bg-indigo-50',
    badgeBgDark: 'dark:bg-indigo-500/15',
    badgeTextLight: 'text-indigo-700',
    badgeTextDark: 'dark:text-indigo-300',
    types: ['expense'],
  },
  {
    id: 'utilities',
    label: 'Utilities',
    color: '#F59E0B',
    badgeBgLight: 'bg-amber-50',
    badgeBgDark: 'dark:bg-amber-500/15',
    badgeTextLight: 'text-amber-700',
    badgeTextDark: 'dark:text-amber-300',
    types: ['expense'],
  },
  {
    id: 'health',
    label: 'Health',
    color: '#14B8A6',
    badgeBgLight: 'bg-teal-50',
    badgeBgDark: 'dark:bg-teal-500/15',
    badgeTextLight: 'text-teal-700',
    badgeTextDark: 'dark:text-teal-300',
    types: ['expense'],
  },
  {
    id: 'salary',
    label: 'Salary',
    color: '#059669',
    badgeBgLight: 'bg-emerald-50',
    badgeBgDark: 'dark:bg-emerald-500/15',
    badgeTextLight: 'text-emerald-700',
    badgeTextDark: 'dark:text-emerald-300',
    types: ['income'],
  },
  {
    id: 'freelance',
    label: 'Freelance',
    color: '#22C55E',
    badgeBgLight: 'bg-green-50',
    badgeBgDark: 'dark:bg-green-500/15',
    badgeTextLight: 'text-green-700',
    badgeTextDark: 'dark:text-green-300',
    types: ['income'],
  },
  {
    id: 'investments',
    label: 'Investments',
    color: '#0D9488',
    badgeBgLight: 'bg-teal-50',
    badgeBgDark: 'dark:bg-teal-500/15',
    badgeTextLight: 'text-teal-700',
    badgeTextDark: 'dark:text-teal-300',
    types: ['income'],
  },
  {
    id: 'other',
    label: 'Other',
    color: '#64748B',
    badgeBgLight: 'bg-slate-100',
    badgeBgDark: 'dark:bg-slate-500/15',
    badgeTextLight: 'text-slate-700',
    badgeTextDark: 'dark:text-slate-300',
    types: ['income', 'expense'],
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = CATEGORY_LIST.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<CategoryId, CategoryMeta>,
);

export const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  food: Utensils,
  shopping: ShoppingBag,
  transport: Car,
  entertainment: Film,
  housing: Home,
  utilities: Zap,
  health: HeartPulse,
  salary: Briefcase,
  freelance: Laptop,
  investments: TrendingUp,
  other: MoreHorizontal,
};

export function getCategoriesForType(type: TransactionType): CategoryMeta[] {
  return CATEGORY_LIST.filter((cat) => cat.types.includes(type));
}
