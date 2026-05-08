"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("expenses");
    if (saved) {
      setExpenses(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = () => {
    if (!text || !amount) return;

    const newExpense = {
      id: Date.now(),
      text,
      amount,
    };

    setExpenses([...expenses, newExpense]);
    setText("");
    setAmount("");
  };

  const deleteExpense = (id: number) => {
    setExpenses(expenses.filter((item) => item.id !== id));
  };

  const total = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  return (
    <div style={{ padding: "30px", maxWidth: "500px", margin: "auto" }}>
      <h1>Expense Tracker SaaS App</h1>

      <input
        type="text"
        placeholder="Expense Name"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
        }}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
        }}
      />

      <button
        onClick={addExpense}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Add Expense
      </button>

      <h2>Total: ₹{total}</h2>

      {expenses.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginTop: "10px",
          }}
        >
          <h3>{item.text}</h3>
          <p>₹{item.amount}</p>

          <button onClick={() => deleteExpense(item.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}