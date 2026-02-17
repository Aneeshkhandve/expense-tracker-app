import React from "react";
import { Home, List, PieChart, Plus, DollarSign, Icon } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

export default function SideBar() {
  const navItems = [
    { name: "Dashboard", path: "/", icon: Home },
    { name: "Transactions", path: "/transactions", icon: List },
    { name: "Statistics", path: "/statistics", icon: PieChart },
  ];
  const navigate = useNavigate();
  return (
    <aside className="h-screen w-64 bg-white shadow-lg fixed flex flex-col px-4 py-6">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 p-2 bg-blue-500 rounded-lg text-white">
          <DollarSign size={22} />
        </div>
        <h1 className="font-semibold text-xl text-gray-800">Expense Tracker</h1>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={name}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition 
            ${
              isActive
                ? "bg-blue-600 text-white shadow-md"
                : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
            }
          `
            }
          >
            <Icon size={18} />
            {name}
          </NavLink>
        ))}
      </nav>

      <button 
      onClick={()=>navigate("/add-expense")}
      className="bg-blue-600 flex items-center justify-center gap-2 text-white shadow-md px-4 py-3 rounded-xl cursor-pointer font-medium hover:bg-blue-700 transition">
        <Plus size={18} />
        Add Expense</button>
    </aside>
  );
}
