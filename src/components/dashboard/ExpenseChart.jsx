import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  CartesianGrid,
  Area,
} from "recharts";

import React from "react";

export default function ExpenseChart() {
  
  const data = [
    { month: "Jan", amount: 400 },
    { month: "Feb", amount: 300 },
    { month: "Mar", amount: 600 },
    { month: "Apr", amount: 500 },
    { month: "May", amount: 700 },
    { month: "Jun", amount: 200 },
    { month: "Jul", amount: 900 },
    { month: "Aug", amount: 1000 },
    { month: "Sep", amount: 400 },
  ];
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Expense Overview
      </h3>

      <div className="h-64">
        <AreaChart
          style={{
            width: "100%",
            maxHeight: "100%",
            aspectRatio: 1.618,
          }}
          responsive
          data={data}
          margin={{
            top: 20,
            right: 0,
            left: 0,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient id="bluePinkGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.8} />
              <stop offset="100%" stopColor="#EC4899" stopOpacity={0.2} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis width="auto" />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="amount"
            stroke="url(#bluePinkGradient)"
            strokeWidth={3}
            fill="url(#bluePinkGradient)"
          />
        </AreaChart>
      </div>
    </div>
  );
}
