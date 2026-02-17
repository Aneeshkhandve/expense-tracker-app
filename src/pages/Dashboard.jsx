import React, { useContext } from 'react'
import BalanceCard from '../components/dashboard/BalanceCard'
import SummaryCard from '../components/dashboard/SummaryCard'
import ExpenseChart from '../components/dashboard/ExpenseChart'
import RecentTransactions from '../components/dashboard/RecentTransactions'
import { TransactionsContext } from '../context/Transactionscontext'

export default function Dashboard() {
  const {transactions} = useContext(TransactionsContext);

  const expenses=transactions.filter((t)=>t.type === "expense");
  const expenseTotal = expenses.reduce((accumulator,e)=>{
    return accumulator+Math.abs(e.amount);
  },0);

  const incomes = transactions.filter((t)=>t.type==="income");
  const incomeTotal = incomes.reduce((acc,i)=>{return acc+i.amount},0);

  const totalBalance = incomeTotal-expenseTotal;
  console.log(incomeTotal);
  console.log(incomes);
  console.log(expenseTotal);
  console.log(expenses);
  return (
    <div className="space-y-6">
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <BalanceCard incomeTotal={incomeTotal} expenseTotal={expenseTotal} totalBalance={totalBalance} />
        <SummaryCard incomeTotal={incomeTotal} expenseTotal={expenseTotal}/>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ExpenseChart />
        </div>
        <div className="">
          <RecentTransactions transactions={transactions}/>
        </div>
      </div>

    </div>
  )
}
