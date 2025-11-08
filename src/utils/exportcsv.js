// src/utils/exportCSV.js
import { unparse } from "papaparse";

export function exportCSV(transactions) {
  if (!transactions || transactions.length === 0) {
    alert("No data to export");
    return;
  }
  const csv = unparse(transactions.map(t => ({
    date: new Date(t.date).toLocaleString(),
    type: t.type,
    category: t.category,
    note: t.note,
    amount: t.amount
  })));
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `transactions_${Date.now()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
