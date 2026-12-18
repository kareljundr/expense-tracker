import { ArrowDownRight, ArrowUpRight, Wallet } from 'lucide-react';
import type { DashboardSummary } from '../../types/transaction';
import { formatCHF } from '../../utils/format';

interface SummaryCardsProps {
  summary: DashboardSummary;
  periodLabel: string;
}

export function SummaryCards({ summary, periodLabel }: SummaryCardsProps) {
  const isPositiveBalance = summary.totalBalance >= 0;
  const expenseRatio =
    summary.totalIncome > 0
      ? Math.min(100, Math.round((summary.totalExpenses / summary.totalIncome) * 100))
      : 0;

  return (
    <section aria-label="Account summary" className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {/* Total Balance Hero Card */}
      <article className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-[#0F172A] to-[#172554] p-6 text-white shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wider text-slate-300 uppercase">
              Net Balance · {periodLabel}
            </p>
            <p
              className={`mt-2 text-2xl font-bold tracking-tight tabular-nums sm:text-3xl ${
                isPositiveBalance ? 'text-white' : 'text-rose-300'
              }`}
            >
              {formatCHF(summary.totalBalance)}
            </p>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-400/30">
            <Wallet className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between text-xs text-slate-300">
          <span>Savings rate</span>
          <span
            className={`rounded-full px-2.5 py-0.5 font-semibold tabular-nums ${
              summary.savingsRate >= 0
                ? 'bg-emerald-500/20 text-emerald-300'
                : 'bg-rose-500/20 text-rose-300'
            }`}
          >
            {summary.savingsRate >= 0 ? '+' : ''}
            {summary.savingsRate}%
          </span>
        </div>
      </article>

      {/* Income Card */}
      <article className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-colors dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Total Income
            </p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl dark:text-white">
              {formatCHF(summary.totalIncome)}
            </p>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
          <span>Inflows for {periodLabel.toLowerCase()}</span>
        </div>
      </article>

      {/* Expenses Card */}
      <article className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-colors dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Total Expenses
            </p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl dark:text-white">
              {formatCHF(summary.totalExpenses)}
            </p>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <ArrowDownRight className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Income utilized</span>
            <span className="font-medium text-slate-700 tabular-nums dark:text-slate-300">
              {expenseRatio}%
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-slate-700 transition-all duration-300 dark:bg-emerald-500"
              style={{ width: `${expenseRatio}%` }}
            />
          </div>
        </div>
      </article>
    </section>
  );
}
