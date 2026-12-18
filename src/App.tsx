import { useCallback, useEffect, useMemo, useState } from 'react';
import { CategoryPieChart } from './components/charts/CategoryPieChart';
import { MonthlyCashflowChart } from './components/charts/MonthlyCashflowChart';
import { MonthSelector } from './components/dashboard/MonthSelector';
import { SummaryCards } from './components/dashboard/SummaryCards';
import { Header } from './components/layout/Header';
import { ConfirmModal } from './components/transactions/ConfirmModal';
import { TransactionFilters } from './components/transactions/TransactionFilters';
import { TransactionFormModal } from './components/transactions/TransactionFormModal';
import { TransactionList } from './components/transactions/TransactionList';
import { Toast, type ToastMessage } from './components/ui/Toast';
import { useTheme } from './hooks/useTheme';
import { useTransactions } from './hooks/useTransactions';
import type {
  Transaction,
  TransactionFilterState,
  TransactionInput,
} from './types/transaction';
import {
  applyTransactionFilters,
  calculateExpenseByCategory,
  calculateMonthlyCashflow,
  calculateSummary,
  filterByMonth,
  getAvailableMonths,
} from './utils/analytics';
import { downloadTransactionsCsv } from './utils/csv';
import { formatCHF, formatMonthLabel, getMonthKey } from './utils/format';

const DEFAULT_FILTERS: TransactionFilterState = {
  search: '',
  type: 'all',
  category: 'all',
  sortBy: 'date-desc',
};

export function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    resetToDemoData,
    storageError,
  } = useTransactions();

  const availableMonths = useMemo(
    () => getAvailableMonths(transactions),
    [transactions],
  );

  const [selectedMonth, setSelectedMonth] = useState<string>(() => {
    const months = getAvailableMonths(transactions);
    return months[0] ?? 'all';
  });

  // Keep selectedMonth valid if transactions change (e.g. last item in a month deleted)
  useEffect(() => {
    if (
      selectedMonth !== 'all' &&
      availableMonths.length > 0 &&
      !availableMonths.includes(selectedMonth)
    ) {
      setSelectedMonth(availableMonths[0]);
    } else if (availableMonths.length === 0 && selectedMonth !== 'all') {
      setSelectedMonth('all');
    }
  }, [availableMonths, selectedMonth]);

  const [filters, setFilters] = useState<TransactionFilterState>(DEFAULT_FILTERS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);
  const [pendingDeleteTx, setPendingDeleteTx] = useState<Transaction | null>(null);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback(
    (text: string, variant: 'success' | 'error' = 'success') => {
      setToast({ id: Date.now(), text, variant });
    },
    [],
  );

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const monthTransactions = useMemo(
    () => filterByMonth(transactions, selectedMonth),
    [transactions, selectedMonth],
  );

  const filteredTransactions = useMemo(
    () => applyTransactionFilters(monthTransactions, filters),
    [monthTransactions, filters],
  );

  const summary = useMemo(
    () => calculateSummary(monthTransactions),
    [monthTransactions],
  );

  const categoryBreakdown = useMemo(
    () => calculateExpenseByCategory(monthTransactions),
    [monthTransactions],
  );

  const monthlyCashflow = useMemo(
    () => calculateMonthlyCashflow(transactions, 6),
    [transactions],
  );

  const periodLabel = formatMonthLabel(selectedMonth);

  const defaultModalDate = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    if (selectedMonth === 'all' || getMonthKey(today) === selectedMonth) {
      return today;
    }
    return `${selectedMonth}-15`;
  }, [selectedMonth]);

  const handleOpenAdd = () => {
    setEditingTx(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (tx: Transaction) => {
    setEditingTx(tx);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (input: TransactionInput, editingId?: string) => {
    if (editingId) {
      updateTransaction(editingId, input);
      showToast(`Updated "${input.title}"`);
    } else {
      const created = addTransaction(input);
      const txMonth = getMonthKey(created.date);
      if (selectedMonth !== 'all' && txMonth !== selectedMonth) {
        setSelectedMonth(txMonth);
      }
      showToast(`Added "${input.title}" (${formatCHF(input.amount)})`);
    }
  };

  const handleConfirmDelete = () => {
    if (!pendingDeleteTx) return;
    deleteTransaction(pendingDeleteTx.id);
    showToast(`Deleted "${pendingDeleteTx.title}"`);
    setPendingDeleteTx(null);
  };

  const handleExportCsv = () => {
    if (filteredTransactions.length === 0) {
      showToast('No transactions available to export.', 'error');
      return;
    }
    const suffix = selectedMonth === 'all' ? 'all-months' : selectedMonth;
    downloadTransactionsCsv(filteredTransactions, `ledgerflow-${suffix}`);
    showToast(
      `Exported ${filteredTransactions.length} transaction${
        filteredTransactions.length === 1 ? '' : 's'
      } to CSV`,
    );
  };

  const handleConfirmResetDemo = () => {
    resetToDemoData();
    setFilters(DEFAULT_FILTERS);
    setSelectedMonth('2026-12');
    setIsResetModalOpen(false);
    showToast('Restored realistic Swiss CHF sample data');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#090F1D] dark:text-slate-100">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenAddModal={handleOpenAdd}
        onExportCsv={handleExportCsv}
        onRequestResetDemo={() => setIsResetModalOpen(true)}
        hasTransactions={filteredTransactions.length > 0}
      />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {storageError && (
          <div
            role="alert"
            className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300"
          >
            {storageError}
          </div>
        )}

        <MonthSelector
          availableMonths={availableMonths}
          selectedMonth={selectedMonth}
          onSelectMonth={setSelectedMonth}
          transactionCount={monthTransactions.length}
        />

        <SummaryCards summary={summary} periodLabel={periodLabel} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <CategoryPieChart
            data={categoryBreakdown}
            totalExpenses={summary.totalExpenses}
            periodLabel={periodLabel}
          />
          <MonthlyCashflowChart data={monthlyCashflow} theme={theme} />
        </div>

        <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <TransactionFilters
            filters={filters}
            onChange={setFilters}
            totalCount={monthTransactions.length}
            filteredCount={filteredTransactions.length}
          />
          <TransactionList
            transactions={filteredTransactions}
            onEdit={handleOpenEdit}
            onDelete={setPendingDeleteTx}
            onAddNew={handleOpenAdd}
            hasAnyInPeriod={monthTransactions.length > 0}
          />
        </section>
      </main>

      <footer className="mx-auto max-w-7xl px-4 py-6 text-center text-xs text-slate-400 sm:px-6 lg:px-8 dark:text-slate-500">
        LedgerFlow · Client-side personal finance tracker · Data stored locally in
        your browser
      </footer>

      <TransactionFormModal
        isOpen={isFormOpen}
        editingTransaction={editingTx}
        defaultDate={defaultModalDate}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
      />

      <ConfirmModal
        isOpen={Boolean(pendingDeleteTx)}
        title="Delete Transaction"
        description={
          pendingDeleteTx
            ? `Are you sure you want to delete "${pendingDeleteTx.title}" (${formatCHF(
                pendingDeleteTx.amount,
              )})? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        variant="danger"
        onCancel={() => setPendingDeleteTx(null)}
        onConfirm={handleConfirmDelete}
      />

      <ConfirmModal
        isOpen={isResetModalOpen}
        title="Restore Sample Data"
        description="This will replace your current local transactions with the built-in CHF sample dataset. Continue?"
        confirmLabel="Restore Demo Data"
        variant="primary"
        onCancel={() => setIsResetModalOpen(false)}
        onConfirm={handleConfirmResetDemo}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default App;
