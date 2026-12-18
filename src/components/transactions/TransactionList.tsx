import { Pencil, Plus, ReceiptText, Trash2 } from 'lucide-react';
import type { Transaction } from '../../types/transaction';
import { formatCHF, formatDisplayDate } from '../../utils/format';
import { CategoryBadge } from '../ui/CategoryBadge';

interface TransactionListProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
  onAddNew: () => void;
  hasAnyInPeriod: boolean;
}

export function TransactionList({
  transactions,
  onEdit,
  onDelete,
  onAddNew,
  hasAnyInPeriod,
}: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800">
          <ReceiptText className="h-6 w-6" aria-hidden="true" />
        </div>
        <h4 className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">
          {hasAnyInPeriod
            ? 'No matching transactions'
            : 'No transactions in this period'}
        </h4>
        <p className="mt-1 max-w-sm text-xs text-slate-500 dark:text-slate-400">
          {hasAnyInPeriod
            ? 'Try adjusting your search query or clearing active type and category filters.'
            : 'Record your first income or expense to start tracking your CHF cashflow.'}
        </p>
        {!hasAnyInPeriod && (
          <button
            type="button"
            onClick={onAddNew}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Transaction
          </button>
        )}
      </div>
    );
  }

  return (
    <div>
      {/* Desktop Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-400">
              <th className="px-6 py-3">Date</th>
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3 text-right">Amount</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {transactions.map((tx) => {
              const isIncome = tx.type === 'income';
              return (
                <tr
                  key={tx.id}
                  className="group transition-colors hover:bg-slate-50/90 dark:hover:bg-slate-800/40"
                >
                  <td className="px-6 py-3.5 text-xs font-medium whitespace-nowrap text-slate-500 tabular-nums dark:text-slate-400">
                    {formatDisplayDate(tx.date)}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-slate-900 dark:text-slate-100">
                      {tx.title}
                    </div>
                    {tx.notes && (
                      <div className="mt-0.5 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                        {tx.notes}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <CategoryBadge categoryId={tx.category} />
                  </td>
                  <td
                    className={`px-4 py-3.5 text-right font-semibold whitespace-nowrap tabular-nums ${
                      isIncome
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {isIncome ? '+' : '-'}
                    {formatCHF(tx.amount)}
                  </td>
                  <td className="px-6 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => onEdit(tx)}
                        aria-label={`Edit ${tx.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(tx)}
                        aria-label={`Delete ${tx.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-2 focus-visible:outline-rose-500 dark:hover:bg-rose-500/15 dark:hover:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List */}
      <ul className="divide-y divide-slate-100 md:hidden dark:divide-slate-800/80">
        {transactions.map((tx) => {
          const isIncome = tx.type === 'income';
          return (
            <li key={tx.id} className="px-4 py-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {tx.title}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <CategoryBadge categoryId={tx.category} />
                    <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                      {formatDisplayDate(tx.date)}
                    </span>
                  </div>
                  {tx.notes && (
                    <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                      {tx.notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span
                    className={`text-sm font-bold whitespace-nowrap tabular-nums ${
                      isIncome
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {isIncome ? '+' : '-'}
                    {formatCHF(tx.amount)}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onEdit(tx)}
                      aria-label={`Edit ${tx.title}`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(tx)}
                      aria-label={`Delete ${tx.title}`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-rose-500/15 dark:hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
