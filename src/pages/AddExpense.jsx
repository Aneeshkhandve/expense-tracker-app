import React, { useState } from 'react'
import AddExpenseForm from '../components/expenses/AddExpenseForm'

export default function AddExpense({setTransactions}) {
 
  return (
    <div className="max-w-xl mx-auto">
      <AddExpenseForm setTransactions={setTransactions}/>
    </div>
  )
}
