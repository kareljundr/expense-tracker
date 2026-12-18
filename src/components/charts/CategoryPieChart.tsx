import { PieChart as PieIcon } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { CategoryBreakdownItem } from '../../types/transaction';
import { formatCHF } from '../../utils/format';

interface CategoryPieChartProps {
  data: CategoryBreakdownItem[];
  totalExpenses: number;
  periodLabel: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: CategoryBreakdownItem }>;
}

function CategoryTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload?.length) {
    return null;
  }
  const item = payload[0].payload;
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg dark:border-slate-700 dark:bg-slate-900">
      <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: item.color }}
        />
        <span>{item.label}</span>
      </div>
      <p className="mt-1 text-slate-600 tabular-nums dark:text-slate-300">
        {formatCHF(item.amount)} ({item.percentage}%)
      </p>
    </div>
  );
}

export function CategoryPieChart({
  data,
  totalExpenses,
  periodLabel,
}: CategoryPieChartProps) {
  return (
    <section className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            Expenses by Category
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Spending distribution · {periodLabel}
          </p>
        </div>
        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 tabular-nums dark:bg-slate-800 dark:text-slate-300">
          {formatCHF(totalExpenses)}
        </span>
      </div>

      {data.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800">
            <PieIcon className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
            No expenses recorded
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Add an expense transaction for this period to see the breakdown.
          </p>
        </div>
      ) : (
        <div className="mt-4 grid flex-1 grid-cols-1 items-center gap-6 sm:grid-cols-2">
          <div className="relative h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="amount"
                  nameKey="label"
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={86}
                  paddingAngle={2.5}
                  strokeWidth={0}
                >
                  {data.map((entry) => (
                    <Cell key={entry.category} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CategoryTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[11px] font-medium tracking-wide text-slate-400 uppercase">
                Total
              </span>
              <span className="mt-0.5 text-sm font-bold text-slate-900 tabular-nums dark:text-white">
                {formatCHF(totalExpenses, true)}
              </span>
            </div>
          </div>

          <ul className="space-y-2.5">
            {data.map((item) => (
              <li key={item.category} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 truncate">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="truncate font-medium text-slate-700 dark:text-slate-200">
                      {item.label}
                    </span>
                  </div>
                  <div className="ml-2 flex shrink-0 items-center gap-2 tabular-nums">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {formatCHF(item.amount)}
                    </span>
                    <span className="w-10 text-right text-slate-400">
                      {item.percentage}%
                    </span>
                  </div>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
