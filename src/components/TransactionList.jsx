import React from "react";
import "./TransactionList.css";

const transactions = [
  { id: 1, title: "Salary", amount: 500000, type: "income" },
  { id: 2, title: "Food", amount: 20000, type: "expense" },
  { id: 3, title: "Transport", amount: 15000, type: "expense" },
  { id: 4, title: "Freelance", amount: 120000, type: "income" }
];

export default function TransactionList({ searchQuery }) {
  const filteredTransactions = transactions.filter(transaction =>
    transaction.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (filteredTransactions.length === 0) {
    return <p className="no-data">No transactions found.</p>;
  }

  return (
    <div className="transaction-container">
      <h2 className="list-title">Recent Transactions</h2>
      <div className="table-wrapper">
        <table className="transaction-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Category</th>
              <th className="text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((t) => (
              <tr key={t.id}>
                <td className="font-medium">{t.title}</td>
                <td>
                  <span className={`badge ${t.type}`}>
                    {t.type.charAt(0).toUpperCase() + t.type.slice(1)}
                  </span>
                </td>
                <td className={`text-right amount ${t.type}`}>
                  {t.type === "expense" ? "-" : "+"}
                  {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XAF' }).format(t.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
