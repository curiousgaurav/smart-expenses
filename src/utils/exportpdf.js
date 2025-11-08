// src/utils/exportPDF.js
import jsPDF from "jspdf";
import "jspdf-autotable";

export function exportPDF(transactions) {
  if (!transactions || transactions.length === 0) {
    alert("No data to export");
    return;
  }
  const doc = new jsPDF();
  doc.text("Expense Report", 14, 16);
  const body = transactions.map(t => [
    new Date(t.date).toLocaleString(),
    t.type,
    t.category,
    t.note || "",
    String(t.amount)
  ]);
  doc.autoTable({
    head: [["Date", "Type", "Category", "Note", "Amount"]],
    body,
    startY: 22
  });
  doc.save(`report_${Date.now()}.pdf`);
}
