import React, { useContext } from "react";
import { TransactionsContext } from "../../context/Transactionscontext";

export default function ({incomeTotal,expenseTotal,totalBalance}) {
  const {transactions} = useContext(TransactionsContext);
  
  return (
    <div className="bg-gray-200 rounded-xl px-4 py-3">
      <p className="text-gray-500 text-sm">Total Balance</p>
      <h2 className="text-3xl font-bold text-gray-800 mt-2"> ${totalBalance}</h2>
      <div className="flex items-center mt-4">
        <div className="bg-blue-500 text-white py-2 px-1 rounded-tl-lg rounded-bl-lg w-1/2">
          <p className="font-semibold text-sm">Income</p>
          <h2 className="font-bold mt-2"> ${incomeTotal}</h2>
        </div>
        <div className="bg-pink-500 text-white py-2 px-1 rounded-tr-lg rounded-br-lg w-1/2">
          <p className="font-semibold text-sm">Expenses</p>
          <h2 className="font-bold mt-2"> ${expenseTotal}</h2>
        </div>
      </div>
    </div>
  );
}
