import React, { useContext } from "react";
import CategoryPieCharts from "../components/statistics/CategoryPieCharts";
import TopExpenses from "../components/statistics/TopExpenses";
import { TransactionsContext } from "../context/Transactionscontext";
export default function Statistics() {
  const {transactions} = useContext(TransactionsContext);
  const expenseTransactions = transactions.filter((t)=>(t.type.toLowerCase()==="expense"))
  return (
    <div>
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* <CategoryPieCharts  /> */}
          <TopExpenses transactions={expenseTransactions} />
        </div>
      </div>
    </div>
  );
}
