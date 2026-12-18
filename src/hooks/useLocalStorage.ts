import { useCallback, useEffect, useState } from 'react';

/**
 * Persists state in localStorage with graceful fallback when storage is
 * unavailable or contains malformed JSON.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T | (() => T),
): [T, (value: T | ((prev: T) => T)) => void, string | null] {
  const [storageError, setStorageError] = useState<string | null>(null);

  const [storedValue, setStoredValue] = useState<T>(() => {
    const fallback =
      typeof initialValue === 'function'
        ? (initialValue as () => T)()
        : initialValue;

    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) {
        return fallback;
      }
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
      setStorageError(null);
    } catch {
      setStorageError('Unable to save changes to local browser storage.');
    }
  }, [key, storedValue]);

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    setStoredValue((prev) =>
      typeof value === 'function' ? (value as (prev: T) => T)(prev) : value,
    );
  }, []);

  return [storedValue, setValue, storageError];
}
