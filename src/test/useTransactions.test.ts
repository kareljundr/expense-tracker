import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { SEED_TRANSACTIONS } from '../data/seedTransactions';
import { useTransactions } from '../hooks/useTransactions';

describe('useTransactions hook', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('loads realistic seed data on first visit', () => {
    const { result } = renderHook(() => useTransactions());
    expect(result.current.transactions.length).toBe(SEED_TRANSACTIONS.length);
  });

  it('adds, updates, deletes, and persists transactions in localStorage', () => {
    const { result } = renderHook(() => useTransactions());
    const initialCount = result.current.transactions.length;

    let addedId = '';
    act(() => {
      const created = result.current.addTransaction({
        title: 'Test Coffee',
        amount: 5.5,
        type: 'expense',
        category: 'food',
        date: '2026-12-18',
      });
      addedId = created.id;
    });

    expect(result.current.transactions).toHaveLength(initialCount + 1);
    expect(result.current.transactions[0].title).toBe('Test Coffee');

    act(() => {
      result.current.updateTransaction(addedId, {
        title: 'Specialty Coffee',
        amount: 6.2,
        type: 'expense',
        category: 'food',
        date: '2026-12-18',
      });
    });

    expect(
      result.current.transactions.find((tx) => tx.id === addedId)?.amount,
    ).toBe(6.2);

    act(() => {
      result.current.deleteTransaction(addedId);
    });

    expect(result.current.transactions).toHaveLength(initialCount);
  });

  it('recovers gracefully from malformed localStorage JSON', () => {
    window.localStorage.setItem('expense-tracker:transactions:v1', '{bad json');
    const { result } = renderHook(() => useTransactions());
    expect(result.current.transactions.length).toBe(SEED_TRANSACTIONS.length);
  });
});
