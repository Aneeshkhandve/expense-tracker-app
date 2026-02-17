import React, { useContext } from "react";
import { Utensils, Car, ShoppingCart, Package, Wallet } from "lucide-react";
import TransactionItem from "./TransactionItem";
import { TransactionsContext } from "../../context/Transactionscontext";
export default function TransactionList() {
  const transactions = useContext(TransactionsContext);
  return (
    <div>
      <div className="rounded-xl overflow-hidden">
        {transactions.map((transaction) => (
          <TransactionItem key={transaction.id} transaction={transaction} />
        ))}
      </div>
    </div>
  );
}
