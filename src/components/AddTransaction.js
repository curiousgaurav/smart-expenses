// src/components/AddTransaction.js
import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db, auth } from "../firebase";
import { motion } from "framer-motion";

const categories = ["Food", "Rent", "Transport", "Shopping", "Bills", "Salary", "Other"];

export default function AddTransaction() {
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!auth.currentUser) return alert("Not authenticated");
    if (!amount || isNaN(amount)) return alert("Enter valid amount");

    try {
      await addDoc(collection(db, "transactions"), {
        userId: auth.currentUser.uid,
        type,
        category,
        amount: Number(amount),
        note,
        date: new Date().toISOString(),
      });
      setAmount("");
      setNote("");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <motion.form
      onSubmit={handleAdd}
      className="flex flex-wrap gap-3 mt-6 bg-white p-4 rounded-xl shadow-md border border-gray-100 items-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700"
      >
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700"
      >
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <input
        placeholder="Note"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <button
        type="submit"
        className="px-5 py-2 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition duration-300"
      >
        + Add
      </button>
    </motion.form>
  );
}
