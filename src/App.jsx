import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Statistics from './pages/Statistics'
import AddExpense from './pages/AddExpense'
import { initialTransactions } from './data/transactions'
import TransactionsProvider from './context/Transactionscontext'
function App() {
  
  return (
    <TransactionsProvider>
      <BrowserRouter>
      <Routes>
        <Route element={<Layout />} >
          <Route path="/" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/statistics" element={<Statistics />} />
          <Route path="/add-expense" element={<AddExpense />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </TransactionsProvider>
  )
}

export default App
