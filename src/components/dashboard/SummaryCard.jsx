import React from 'react'

export default function SummaryCards({incomeTotal,expenseTotal}) {
  return (
    <>
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <p className="text-sm text-gray-500">Income</p>
        <h3 className="text-2xl font-semibold text-green-600 mt-2">
          ${incomeTotal}
        </h3>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <p className="text-sm text-gray-500">Expenses</p>
        <h3 className="text-2xl font-semibold text-red-500 mt-2">
          ${expenseTotal}
        </h3>
      </div>
    </>
  );
}

