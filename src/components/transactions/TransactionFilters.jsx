import React, { useState } from "react";

export default function TransactionFilters({active,setActive,search,setSearch}) {
  
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm flex flex-col md:flex-row md:items-center gap-4 justify-between">
      <div className="flex flex-wrap gap-3">
        <select className="rounded-lg border px-3 py-2 text-sm">
          <option>This Month</option>
          <option>This Year</option>
          <option>All Time</option>
        </select>

        <div className="flex items-center gap-1 bg-gray-300 rounded-lg text-sm">
          {["All", "Income", "Expense"].map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={`px-3 py-2 rounded-md transition font-medium
        ${
          active === item
            ? "bg-blue-600 text-white shadow-sm"
            : "text-gray-800 hover:bg-gray-200"
        }
      `}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <input
        type="text"
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        placeholder="Search transactions..."
        className="rounded-lg border px-3 py-2 text-sm w-full md:w-64"
      />
    </div>
  );
}
