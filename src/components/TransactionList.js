import React from "react";
import { doc, deleteDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function TransactionList({ transactions }) {
  if (!transactions.length)
    return <div className="mt-3 text-gray-500">No transactions yet.</div>;

  const handleDelete = async (id) => {
    if (!window.confirm("Delete transaction?")) return;
    try {
      await deleteDoc(doc(db, "transactions", id));
    } catch (err) {
      alert(err.message);
    }
  };

  const handleToggleType = async (id, currentType) => {
    try {
      await updateDoc(doc(db, "transactions", id), {
        type: currentType === "expense" ? "income" : "expense",
      });
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="overflow-x-auto mt-4">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="py-2 px-3 font-semibold">Date</th>
            <th className="py-2 px-3 font-semibold">Category</th>
            <th className="py-2 px-3 font-semibold">Note</th>
            <th className="py-2 px-3 font-semibold">Type</th>
            <th className="py-2 px-3 font-semibold">Amount</th>
            <th className="py-2 px-3 font-semibold text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id} className="border-t hover:bg-gray-50">
              <td className="py-2 px-3">
                {new Date(t.date).toLocaleString()}
              </td>
              <td className="py-2 px-3">{t.category}</td>
              <td className="py-2 px-3">{t.note}</td>
              <td
                className={`py-2 px-3 font-semibold ${
                  t.type === "expense" ? "text-red-500" : "text-green-600"
                }`}
              >
                {t.type}
              </td>
              <td className="py-2 px-3">{t.amount}</td>
              <td className="py-2 px-3 text-center">
                <button
                  onClick={() => handleToggleType(t.id, t.type)}
                  className="bg-blue-500 hover:bg-blue-600 text-white py-1 px-2 rounded mr-2 transition"
                >
                  Toggle
                </button>
                <button
                  onClick={() => handleDelete(t.id)}
                  className="bg-red-500 hover:bg-red-600 text-white py-1 px-2 rounded transition"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
