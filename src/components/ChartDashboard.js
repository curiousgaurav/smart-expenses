import React, { useMemo } from "react";
import { Pie } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
Chart.register(ArcElement, Tooltip, Legend);

export default function ChartDashboard({ transactions }) {
  const expenseByCategory = useMemo(() => {
    const map = {};
    transactions.forEach((t) => {
      if (t.type !== "expense") return;
      map[t.category] = (map[t.category] || 0) + Number(t.amount);
    });
    return map;
  }, [transactions]);

  const labels = Object.keys(expenseByCategory);
  const dataVals = Object.values(expenseByCategory);

  const data = {
    labels,
    datasets: [
      {
        data: dataVals,
        backgroundColor: [
          "#60A5FA", // blue
          "#F59E0B", // yellow
          "#EF4444", // red
          "#10B981", // green
          "#8B5CF6", // purple
          "#EC4899", // pink
        ],
        borderColor: "#fff",
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="p-5 border border-gray-200 rounded-xl shadow-sm bg-white">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">
        Spending by Category
      </h3>
      {labels.length ? (
        <div className="w-full max-w-xs mx-auto">
          <Pie data={data} />
        </div>
      ) : (
        <div className="text-gray-500 text-sm text-center">
          No expense data yet
        </div>
      )}
    </div>
  );
}
