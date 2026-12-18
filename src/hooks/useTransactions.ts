import { useCallback, useMemo } from 'react';
import { SEED_TRANSACTIONS } from '../data/seedTransactions';
import type { Transaction, TransactionInput } from '../types/transaction';
import { useLocalStorage } from './useLocalStorage';

const TRANSACTIONS_STORAGE_KEY = 'expense-tracker:transactions:v1';

function createTransactionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `tx-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function isValidStoredTransaction(item: unknown): item is Transaction {
  if (!item || typeof item !== 'object') return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    typeof candidate.amount === 'number' &&
    Number.isFinite(candidate.amount) &&
    candidate.amount > 0 &&
    (candidate.type === 'income' || candidate.type === 'expense') &&
    typeof candidate.category === 'string' &&
    typeof candidate.date === 'string'
  );
}

export function useTransactions() {
  const [rawTransactions, setRawTransactions, storageError] = useLocalStorage<
    Transaction[]
  >(TRANSACTIONS_STORAGE_KEY, SEED_TRANSACTIONS);

  const transactions = useMemo(() => {
    if (!Array.isArray(rawTransactions)) {
      return SEED_TRANSACTIONS;
    }
    return rawTransactions.filter(isValidStoredTransaction);
  }, [rawTransactions]);

  const addTransaction = useCallback(
    (input: TransactionInput): Transaction => {
      const next: Transaction = {
        ...input,
        id: createTransactionId(),
        createdAt: new Date().toISOString(),
      };
      setRawTransactions((prev) => [next, ...(Array.isArray(prev) ? prev : [])]);
      return next;
    },
    [setRawTransactions],
  );

  const updateTransaction = useCallback(
    (id: string, input: TransactionInput) => {
      setRawTransactions((prev) =>
        (Array.isArray(prev) ? prev : []).map((tx) =>
          tx.id === id ? { ...tx, ...input } : tx,
        ),
      );
    },
    [setRawTransactions],
  );

  const deleteTransaction = useCallback(
    (id: string) => {
      setRawTransactions((prev) =>
        (Array.isArray(prev) ? prev : []).filter((tx) => tx.id !== id),
      );
    },
    [setRawTransactions],
  );

  const resetToDemoData = useCallback(() => {
    setRawTransactions(SEED_TRANSACTIONS);
  }, [setRawTransactions]);

  return {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    resetToDemoData,
    storageError,
  };
}
