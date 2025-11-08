// src/pages/Dashboard.js import React, { useEffect, useState } from "react"; import { useAuth } from "../contexts/AuthContext"; import { collection, query, where, onSnapshot, orderBy } from "firebase/firestore"; import { db } from "../firebase.js"; import AddTransaction from "../components/AddTransaction.js"; import TransactionList from "../components/TransactionList.js"; import ChartDashboard from "../components/ChartDashboard.js"; import { exportCSV } from "../utils/exportcsv.js"; import { exportPDF } from "../utils/exportpdf.js"; import "./Dashboard.css"; // 👈 Import CSS file export default function Dashboard() { const { currentUser, signOut } = useAuth(); const [transactions, setTransactions] = useState([]); useEffect(() => { if (!currentUser) return; const q = query( collection(db, "transactions"), where("userId", "==", currentUser.uid), orderBy("date", "desc") ); const unsub = onSnapshot(q, (snapshot) => { const arr = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })); setTransactions(arr); }); return () => unsub(); }, [currentUser]); const totalExpense = transactions .filter((t) => t.type === "expense") .reduce((s, t) => s + Number(t.amount), 0); const totalIncome = transactions .filter((t) => t.type === "income") .reduce((s, t) => s + Number(t.amount), 0); return ( <div className="dashboard-container"> <header className="dashboard-header"> <h1>SmartExpense 💸</h1> <div className="user-info"> <span>{currentUser?.email}</span> <button onClick={signOut}>Logout</button> </div> </header> <section className="dashboard-main"> <div className="main-content"> <div className="stats-container"> <div className="stat-card income"> <h3>Income</h3> <p>₹{totalIncome}</p> </div> <div className="stat-card expense"> <h3>Expense</h3> <p>₹{totalExpense}</p> </div> <div className="stat-card balance"> <h3>Balance</h3> <p>₹{totalIncome - totalExpense}</p> </div> </div> <div className="add-transaction-card"> <AddTransaction /> </div> <div className="export-buttons"> <button className="csv" onClick={() => exportCSV(transactions)}> 📊 Export CSV </button> <button className="pdf" onClick={() => exportPDF(transactions)}> 🧾 Export PDF </button> </div> <div className="transactions-card"> <h2>Recent Transactions</h2> <TransactionList transactions={transactions} /> </div> </div> <aside className="chart-section"> <h2>Expense Breakdown</h2> <ChartDashboard transactions={transactions} /> </aside> </section> </div> ); }

import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { collection, query, where, onSnapshot, orderBy } from "firebase/firestore";
import { db } from "../firebase.js";
import AddTransaction from "../components/AddTransaction.js";
import TransactionList from "../components/TransactionList.js";
import ChartDashboard from "../components/ChartDashboard.js";
import { exportCSV } from "../utils/exportcsv.js";
import { exportPDF } from "../utils/exportpdf.js";
import "./Dashboard.css"; // 👈 Import CSS file

export default function Dashboard() {
  const { currentUser, signOut } = useAuth();
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    if (!currentUser) return;
    const q = query(
      collection(db, "transactions"),
      where("userId", "==", currentUser.uid),
      orderBy("date", "desc")
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const arr = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setTransactions(arr);
    });

    return () => unsub();
  }, [currentUser]);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount), 0);
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount), 0);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>SmartExpense 💸</h1>
        <div className="user-info">
          <span>{currentUser?.email}</span>
          <button onClick={signOut}>Logout</button>
        </div>
      </header>

      <section className="dashboard-main">
        <div className="main-content">
          <div className="stats-container">
            <div className="stat-card income">
              <h3 padding="0 12px">Income</h3>
              <p>₹{totalIncome}</p>
            </div>
            <div className="stat-card expense">
              <h3 padding="0 12px">Expense</h3>
              <p>₹{totalExpense}</p>
            </div>
            <div className="stat-card balance">
              <h3 padding="0 12px">Balance</h3>
              <p>₹{totalIncome - totalExpense}</p>
            </div>
          </div>

          <div className="add-transaction-card">
            <AddTransaction />
          </div>

          <div className="export-buttons">
            <button className="csv" onClick={() => exportCSV(transactions)}>
              📊 Export CSV
            </button>
            <button className="pdf" onClick={() => exportPDF(transactions)}>
              🧾 Export PDF
            </button>
          </div>

          <div className="transactions-card">
            <h2>Recent Transactions</h2>
            <TransactionList transactions={transactions} />
          </div>
        </div>

        <aside className="chart-section">
          <h2>Expense Breakdown</h2>
          <ChartDashboard transactions={transactions} />
        </aside>
      </section>
    </div>
  );
}
