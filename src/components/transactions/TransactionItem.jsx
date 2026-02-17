import React, { useContext } from 'react'
import { TransactionsContext } from '../../context/Transactionscontext';
export default function TransactionItem({transaction}) {
    const { title, colour, category, amount,icon } = transaction;
    const Icon = icon;
  return (
    <div>
        <div className="flex mb-4 px-3 py-4 items-center justify-between bg-white rounded-lg shadow-sm">
            {/* LEFT */}
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 flex items-center justify-center rounded-full text-white ${colour}`}>
                <Icon />
              </div>
              <div className="flex flex-col">
                <div className='flex items-center gap-2'>
                <h2 className="font-semibold">{title}</h2>
                <span className="text-sm text-gray-400">{category}</span>
                </div>
                <p className="text-sm text-gray-500">2 hrs ago</p>
              </div>
            </div>
            {/* RIGHT */}
            <h2 className={`font-bold text-md ${transaction.type.toLowerCase()==="income"?"text-green-500":"text-red-500"}`}>{amount}</h2>
          </div>
    </div>
  )
}
