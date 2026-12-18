import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatMonthLabel } from '../../utils/format';

interface MonthSelectorProps {
  availableMonths: string[];
  selectedMonth: string;
  onSelectMonth: (month: string) => void;
  transactionCount: number;
}

export function MonthSelector({
  availableMonths,
  selectedMonth,
  onSelectMonth,
  transactionCount,
}: MonthSelectorProps) {
  const currentIndex = availableMonths.indexOf(selectedMonth);
  const canGoPrev =
    selectedMonth !== 'all' &&
    currentIndex >= 0 &&
    currentIndex < availableMonths.length - 1;
  const canGoNext = selectedMonth !== 'all' && currentIndex > 0;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Financial Overview
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {selectedMonth === 'all'
            ? `Showing all recorded periods (${transactionCount} transactions)`
            : `${formatMonthLabel(selectedMonth)} · ${transactionCount} transaction${
                transactionCount === 1 ? '' : 's'
              }`}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => canGoPrev && onSelectMonth(availableMonths[currentIndex + 1])}
            disabled={!canGoPrev}
            aria-label="Previous month"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="relative flex items-center px-1">
            <Calendar
              className="pointer-events-none ml-1.5 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <select
              id="month-selector"
              name="selectedMonth"
              aria-label="Select month"
              value={selectedMonth}
              onChange={(e) => onSelectMonth(e.target.value)}
              className="h-8 cursor-pointer appearance-none bg-transparent pr-6 pl-2 text-sm font-medium text-slate-800 focus:outline-none dark:text-slate-100"
            >
              <option value="all" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                All Months
              </option>
              {availableMonths.map((month) => (
                <option
                  key={month}
                  value={month}
                  className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100"
                >
                  {formatMonthLabel(month)}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => canGoNext && onSelectMonth(availableMonths[currentIndex - 1])}
            disabled={!canGoNext}
            aria-label="Next month"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
