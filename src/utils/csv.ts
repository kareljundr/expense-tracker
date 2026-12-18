import { CATEGORY_MAP } from '../constants/categories';
import type { Transaction } from '../types/transaction';

function escapeCsvCell(value: string, sanitizeFormula = true): string {
  // Prefix spreadsheet formula triggers in text cells to prevent CSV formula injection
  const sanitized =
    sanitizeFormula && /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  if (/[",\n\r]/.test(sanitized)) {
    return `"${sanitized.replace(/"/g, '""')}"`;
  }
  return sanitized;
}

/**
 * Serializes a list of transactions into an RFC 4180 CSV string with CHF amounts.
 */
export function buildTransactionsCsv(transactions: Transaction[]): string {
  const headers = ['Date', 'Type', 'Category', 'Description', 'Amount (CHF)', 'Notes'];
  const rows = transactions.map((tx) => {
    const categoryLabel = CATEGORY_MAP[tx.category]?.label ?? tx.category;
    const signedAmount =
      tx.type === 'expense' ? (-tx.amount).toFixed(2) : tx.amount.toFixed(2);

    return [
      escapeCsvCell(tx.date),
      escapeCsvCell(tx.type === 'income' ? 'Income' : 'Expense'),
      escapeCsvCell(categoryLabel),
      escapeCsvCell(tx.title),
      escapeCsvCell(signedAmount, false),
      escapeCsvCell(tx.notes ?? ''),
    ].join(',');
  });

  return [headers.join(','), ...rows].join('\r\n');
}

/**
 * Triggers a browser file download for the given transactions.
 */
export function downloadTransactionsCsv(
  transactions: Transaction[],
  filenamePrefix = 'expense-tracker',
): void {
  const csvContent = buildTransactionsCsv(transactions);
  // Prepend UTF-8 BOM so Excel opens Swiss/Unicode characters cleanly
  const blob = new Blob([`\uFEFF${csvContent}`], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const today = new Date().toISOString().slice(0, 10);

  link.href = url;
  link.setAttribute('download', `${filenamePrefix}-${today}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
