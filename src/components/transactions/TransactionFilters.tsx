import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORY_LIST } from '../../constants/categories';
import type {
  CategoryId,
  SortOption,
  TransactionFilterState,
  TransactionType,
} from '../../types/transaction';

interface TransactionFiltersProps {
  filters: TransactionFilterState;
  onChange: (next: TransactionFilterState) => void;
  totalCount: number;
  filteredCount: number;
}

export function TransactionFilters({
  filters,
  onChange,
  totalCount,
  filteredCount,
}: TransactionFiltersProps) {
  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.type !== 'all' ||
    filters.category !== 'all' ||
    filters.sortBy !== 'date-desc';

  const handleReset = () => {
    onChange({
      search: '',
      type: 'all',
      category: 'all',
      sortBy: 'date-desc',
    });
  };

  return (
    <div className="space-y-3 border-b border-slate-200/80 px-6 py-4 dark:border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            Transactions
          </h3>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums dark:bg-slate-800 dark:text-slate-300">
            {filteredCount === totalCount
              ? totalCount
              : `${filteredCount} of ${totalCount}`}
          </span>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 transition-colors hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Reset filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-12">
        {/* Search */}
        <div className="relative lg:col-span-5">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="tx-search"
            name="search"
            type="search"
            aria-label="Search transactions"
            placeholder="Search description, category, or notes..."
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/70 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100 dark:focus:bg-slate-950"
          />
        </div>

        {/* Type segmented control */}
        <div
          role="group"
          aria-label="Filter by transaction type"
          className="grid h-9 grid-cols-3 rounded-xl border border-slate-200 bg-slate-50 p-0.5 lg:col-span-3 dark:border-slate-700 dark:bg-slate-950/60"
        >
          {(['all', 'income', 'expense'] as const).map((typeOption) => {
            const isSelected = filters.type === typeOption;
            const label =
              typeOption === 'all'
                ? 'All'
                : typeOption === 'income'
                  ? 'Income'
                  : 'Expense';
            return (
              <button
                key={typeOption}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  onChange({
                    ...filters,
                    type: typeOption as 'all' | TransactionType,
                  })
                }
                className={`rounded-lg text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Category filter */}
        <div className="lg:col-span-2">
          <select
            id="tx-filter-category"
            name="category"
            aria-label="Filter by category"
            value={filters.category}
            onChange={(e) =>
              onChange({
                ...filters,
                category: e.target.value as 'all' | CategoryId,
              })
            }
            className="h-9 w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-xs font-medium text-slate-700 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200 dark:focus:bg-slate-950"
          >
            <option value="all">All Categories</option>
            {CATEGORY_LIST.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div className="relative lg:col-span-2">
          <SlidersHorizontal
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <select
            id="tx-sort-by"
            name="sortBy"
            aria-label="Sort transactions"
            value={filters.sortBy}
            onChange={(e) =>
              onChange({ ...filters, sortBy: e.target.value as SortOption })
            }
            className="h-9 w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50/70 pr-3 pl-8 text-xs font-medium text-slate-700 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200 dark:focus:bg-slate-950"
          >
            <option value="date-desc">Newest first</option>
            <option value="date-asc">Oldest first</option>
            <option value="amount-desc">Highest amount</option>
            <option value="amount-asc">Lowest amount</option>
          </select>
        </div>
      </div>
    </div>
  );
}
