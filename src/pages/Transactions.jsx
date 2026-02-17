import React, { useContext, useState } from "react";
import TransactionFilters from "../components/transactions/TransactionFilters";
import TransactionList from "../components/transactions/TransactionList";
import TransactionItem from "../components/transactions/TransactionItem";
import { TransactionsContext } from "../context/Transactionscontext";


export default function Transactions() {
  const {transactions} = useContext(TransactionsContext);
  const [filterType, setFilterType] = useState("All");
  const [search, setSearch] = useState("");


  const filteredTransactions = transactions.filter((transaction) => {
    
    const matchedType = filterType==="All" || transaction.type.toLowerCase() === filterType.toLowerCase();
    const matchedSearch = transaction.title.toLowerCase().includes(search.toLowerCase())

    return matchedSearch && matchedType;
  });

  return (
    <div className="space-y-6">
      <TransactionFilters active={filterType} setActive={setFilterType} search={search} setSearch={setSearch}/>
      {filteredTransactions.map((t) => (
        <TransactionItem key={t.id} transaction={t}/>
      ))}

    </div>
  );
}
