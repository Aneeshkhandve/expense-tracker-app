import { Utensils, Car, ShoppingCart, Package, Wallet } from "lucide-react";
import React, { useContext } from "react";
import { TransactionsContext } from "../../context/Transactionscontext";

export default function RecentTransactions() {
  const { transactions } = useContext(TransactionsContext);
  const recent = transactions.sort((a, b) => a - b).slice(0, 4);
  return (
    <div className="">
      <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
      {recent.map((transaction) => {
        const Icon = transaction.icon;
        const col = transaction.colour;
        return (
          <div
            key={transaction.id}
            className="flex mb-4 px-3 py-4 items-center justify-between bg-white rounded-lg shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div
                className={`w-10 h-10 flex items-center justify-center rounded-full text-white ${col}`}
              >
                <Icon />
              </div>
              <div className="flex flex-col">
                <h2 className="font-semibold">{transaction.title}</h2>
                <p className="text-sm text-gray-500">2 hrs ago</p>
              </div>
            </div>
            <h2
              className={`font-bold text-xl ${transaction.type === "expense" ? "text-red-500" : "text-green-500"}`}
            >
              {transaction.amount}
            </h2>
          </div>
        );
      })}
    </div>
  );
}
