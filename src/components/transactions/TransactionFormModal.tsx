import { useEffect, useId, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { getCategoriesForType } from '../../constants/categories';
import type {
  CategoryId,
  Transaction,
  TransactionInput,
  TransactionType,
} from '../../types/transaction';
import {
  type FormErrors,
  type FormValues,
  toTransactionInput,
  validateTransactionForm,
} from '../../utils/validation';

interface TransactionFormModalProps {
  isOpen: boolean;
  editingTransaction: Transaction | null;
  defaultDate: string;
  onClose: () => void;
  onSubmit: (input: TransactionInput, editingId?: string) => void;
}

function buildInitialValues(
  editing: Transaction | null,
  defaultDate: string,
): FormValues {
  if (editing) {
    return {
      title: editing.title,
      amount: editing.amount.toString(),
      type: editing.type,
      category: editing.category,
      date: editing.date,
      notes: editing.notes ?? '',
    };
  }
  return {
    title: '',
    amount: '',
    type: 'expense',
    category: 'food',
    date: defaultDate,
    notes: '',
  };
}

export function TransactionFormModal({
  isOpen,
  editingTransaction,
  defaultDate,
  onClose,
  onSubmit,
}: TransactionFormModalProps) {
  const [values, setValues] = useState<FormValues>(() =>
    buildInitialValues(editingTransaction, defaultDate),
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const titleInputRef = useRef<HTMLInputElement>(null);
  const headingId = useId();

  useEffect(() => {
    if (isOpen) {
      setValues(buildInitialValues(editingTransaction, defaultDate));
      setErrors({});
      const timer = window.setTimeout(() => {
        titleInputRef.current?.focus();
      }, 20);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, editingTransaction, defaultDate]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const availableCategories = getCategoriesForType(values.type);

  const handleTypeChange = (nextType: TransactionType) => {
    const validForType = getCategoriesForType(nextType);
    const keepsCurrent = validForType.some((cat) => cat.id === values.category);
    setValues((prev) => ({
      ...prev,
      type: nextType,
      category: keepsCurrent ? prev.category : validForType[0].id,
    }));
    setErrors((prev) => ({ ...prev, category: undefined }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validateTransactionForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(toTransactionInput(values), editingTransaction?.id);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl animate-modal-enter dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center justify-between">
          <h2
            id={headingId}
            className="text-lg font-semibold text-slate-900 dark:text-white"
          >
            {editingTransaction ? 'Edit Transaction' : 'New Transaction'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          {/* Type Switcher */}
          <div>
            <span className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">
              Transaction Type
            </span>
            <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-950">
              {(['expense', 'income'] as const).map((typeOption) => {
                const active = values.type === typeOption;
                return (
                  <button
                    key={typeOption}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleTypeChange(typeOption)}
                    className={`rounded-lg py-2 text-xs font-semibold capitalize transition-all ${
                      active
                        ? typeOption === 'income'
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'bg-slate-900 text-white shadow-xs dark:bg-slate-800'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    {typeOption}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="tx-title"
              className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300"
            >
              Description
            </label>
            <input
              ref={titleInputRef}
              id="tx-title"
              type="text"
              placeholder="e.g., Migros Groceries or Monthly Salary"
              value={values.title}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, title: e.target.value }));
                if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
              }}
              aria-invalid={Boolean(errors.title)}
              className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            {errors.title && (
              <p role="alert" className="mt-1 text-xs text-rose-500">
                {errors.title}
              </p>
            )}
          </div>

          {/* Amount & Date */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="tx-amount"
                className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                Amount (CHF)
              </label>
              <input
                id="tx-amount"
                type="number"
                step="0.01"
                min="0.01"
                placeholder="0.00"
                value={values.amount}
                onChange={(e) => {
                  setValues((prev) => ({ ...prev, amount: e.target.value }));
                  if (errors.amount)
                    setErrors((prev) => ({ ...prev, amount: undefined }));
                }}
                aria-invalid={Boolean(errors.amount)}
                className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              {errors.amount && (
                <p role="alert" className="mt-1 text-xs text-rose-500">
                  {errors.amount}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="tx-date"
                className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                Date
              </label>
              <input
                id="tx-date"
                type="date"
                value={values.date}
                onChange={(e) => {
                  setValues((prev) => ({ ...prev, date: e.target.value }));
                  if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                }}
                aria-invalid={Boolean(errors.date)}
                className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              {errors.date && (
                <p role="alert" className="mt-1 text-xs text-rose-500">
                  {errors.date}
                </p>
              )}
            </div>
          </div>

          {/* Category */}
          <div>
            <label
              htmlFor="tx-category"
              className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300"
            >
              Category
            </label>
            <select
              id="tx-category"
              value={values.category}
              onChange={(e) => {
                setValues((prev) => ({
                  ...prev,
                  category: e.target.value as CategoryId,
                }));
                if (errors.category)
                  setErrors((prev) => ({ ...prev, category: undefined }));
              }}
              aria-invalid={Boolean(errors.category)}
              className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              {availableCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
            {errors.category && (
              <p role="alert" className="mt-1 text-xs text-rose-500">
                {errors.category}
              </p>
            )}
          </div>

          {/* Notes */}
          <div>
            <label
              htmlFor="tx-notes"
              className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300"
            >
              Notes <span className="text-slate-400">(optional)</span>
            </label>
            <textarea
              id="tx-notes"
              rows={2}
              placeholder="Merchant details, receipt reference, or memo..."
              value={values.notes}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, notes: e.target.value }));
                if (errors.notes) setErrors((prev) => ({ ...prev, notes: undefined }));
              }}
              aria-invalid={Boolean(errors.notes)}
              className="w-full resize-none rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            {errors.notes && (
              <p role="alert" className="mt-1 text-xs text-rose-500">
                {errors.notes}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-10 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-500"
            >
              {editingTransaction ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
