import React, { createContext, useState } from 'react'
import {initialTransactions}  from "../data/transactions.js";

export const TransactionsContext = createContext();

export default function TransactionsProvider({children}) {

    const [transactions,setTransactions]  = useState(initialTransactions);

    const addTransaction = (transaction)=>{
        setTransactions((prev)=>[
            {id:Date.now(),...transaction},
            ...prev,
        ])
    }

    const deleteTransaction = (id)=>{
        setTransactions((prev)=>
        prev.filter((t)=>t.id!=id));
    }

  return (
    <TransactionsContext.Provider value={{transactions,addTransaction,deleteTransaction}}>
        {children}
    </TransactionsContext.Provider>
  )
}
