import React, { useContext } from "react";
import TransactionItem from "../transactions/TransactionItem";
import { TransactionsContext } from "../../context/Transactionscontext";

export default function TopExpenses() {
  const {transactions} = useContext(TransactionsContext);
  const expenses = transactions.filter((transaction) => {
    return transaction.type.toLowerCase() === "expense";
  });
  const topExpenses = expenses
    .sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount))
    .slice(0, 5);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Top Expenses</h1>

      {topExpenses.map((transaction) => (
        <TransactionItem key={transaction.id} transaction={transaction} />
      ))}
    </div>
  );
}
