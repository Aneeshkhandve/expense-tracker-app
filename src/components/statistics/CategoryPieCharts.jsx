import React, { useContext } from "react";
import { Pie, PieChart, ResponsiveContainer } from "recharts";
import { TransactionsContext } from "../../context/Transactionscontext";


export default function CategoryPieCharts() {
 
  return (
    <div className="h-87.5">
      <h1 className="text-2xl font-bold">Category Pie Chart</h1>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={categoryData}
            dataKey="value" 
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={40}
            outerRadius={110}
            paddingAngle={4}
            label={({ name }) => name}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
