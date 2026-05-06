import { useState } from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import { Pie } from "react-chartjs-2";
import "./App.css";

ChartJS.register(ArcElement, Tooltip, Legend);

function App() {
  const [expenses, setExpenses] = useState([
    { name: "Groceries", category: "Food", amount: 120 },
    { name: "Gas", category: "Transportation", amount: 60 },
    { name: "Netflix", category: "Subscriptions", amount: 20 },
  ]);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("Food");
  const [amount, setAmount] = useState("");

  const addExpense = (e) => {
    e.preventDefault();

    if (!name || !amount) return;

    setExpenses([
      ...expenses,
      {
        name,
        category,
        amount: Number(amount),
      },
    ]);

    setName("");
    setAmount("");
  };

  const categories = ["Food", "Transportation", "Subscriptions", "Shopping", "Bills"];

  const categoryTotals = categories.map((cat) =>
    expenses
      .filter((expense) => expense.category === cat)
      .reduce((total, expense) => total + expense.amount, 0)
  );

  const totalSpending = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  const highestCategoryIndex = categoryTotals.indexOf(Math.max(...categoryTotals));
  const highestCategory = categories[highestCategoryIndex];

  const chartData = {
    labels: categories,
    datasets: [
      {
        label: "Spending by Category",
        data: categoryTotals,
      },
    ],
  };

  return (
    <div className="app">
      <h1>AI Spending Visualizer</h1>
      <p className="subtitle">
        Track expenses and generate dynamic spending insights using React and Chart.js.
      </p>

      <div className="dashboard">
        <div className="card">
          <h2>Add Expense</h2>

          <form onSubmit={addExpense}>
            <input
              type="text"
              placeholder="Expense name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <button type="submit">Add Expense</button>
          </form>
        </div>

        <div className="card chart-card">
          <h2>Spending Chart</h2>
          <Pie data={chartData} />
        </div>

        <div className="card">
          <h2>AI Insight</h2>
          <p>
            Total spending: <strong>${totalSpending}</strong>
          </p>
          <p>
            Highest spending category: <strong>{highestCategory}</strong>
          </p>
          <p className="insight">
            {totalSpending > 500
              ? "⚠️ Your spending is getting high. Consider lowering non-essential expenses."
              : "✅ Your spending is currently under control."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;