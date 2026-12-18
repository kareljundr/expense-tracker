import { CATEGORY_MAP } from '../constants/categories';
import type { CategoryId, TransactionInput, TransactionType } from '../types/transaction';

export interface FormValues {
  title: string;
  amount: string;
  type: TransactionType;
  category: CategoryId;
  date: string;
  notes: string;
}

export interface FormErrors {
  title?: string;
  amount?: string;
  category?: string;
  date?: string;
  notes?: string;
}

export function validateTransactionForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  const trimmedTitle = values.title.trim();
  if (!trimmedTitle) {
    errors.title = 'Please enter a description for this transaction.';
  } else if (trimmedTitle.length < 2) {
    errors.title = 'Description must be at least 2 characters.';
  } else if (trimmedTitle.length > 80) {
    errors.title = 'Description cannot exceed 80 characters.';
  }

  const normalizedAmount = values.amount.replace(',', '.').trim();
  const parsedAmount = Number(normalizedAmount);
  if (!normalizedAmount) {
    errors.amount = 'Amount is required.';
  } else if (Number.isNaN(parsedAmount) || !Number.isFinite(parsedAmount)) {
    errors.amount = 'Enter a valid numeric amount.';
  } else if (parsedAmount <= 0) {
    errors.amount = 'Amount must be greater than CHF 0.00.';
  } else if (parsedAmount > 1_000_000) {
    errors.amount = 'Amount cannot exceed CHF 1,000,000.';
  }

  const categoryMeta = CATEGORY_MAP[values.category];
  if (!categoryMeta) {
    errors.category = 'Please choose a valid category.';
  } else if (!categoryMeta.types.includes(values.type)) {
    errors.category = `Category "${categoryMeta.label}" does not match ${values.type}.`;
  }

  if (!values.date) {
    errors.date = 'Date is required.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date)) {
    errors.date = 'Enter a valid date (YYYY-MM-DD).';
  }

  if (values.notes.trim().length > 200) {
    errors.notes = 'Notes cannot exceed 200 characters.';
  }

  return errors;
}

export function toTransactionInput(values: FormValues): TransactionInput {
  const parsedAmount = Number(values.amount.replace(',', '.').trim());
  const roundedAmount = Math.round(parsedAmount * 100) / 100;
  const trimmedNotes = values.notes.trim();

  return {
    title: values.title.trim(),
    amount: roundedAmount,
    type: values.type,
    category: values.category,
    date: values.date,
    notes: trimmedNotes ? trimmedNotes : undefined,
  };
}
