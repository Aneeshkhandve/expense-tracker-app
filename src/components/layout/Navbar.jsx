import { Bell, Search, User } from "lucide-react";
import PageHeader from "./PageHeader";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between bg-white px-6 py-4 rounded-xl shadow-sm">

    <PageHeader title={"Dashboard"}/>
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-gray-200 rounded-xl">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search"
            className="outline-0 bg-transparent"
            name=""
            id=""
          />
        </div>

        <button className="relative">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute top-0 left-3 w-2 h-2 rounded-full bg-red-600"></span>
        </button>

        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white">
            <User size={20} />
          </div>
          <span className="hidden md:block text-sm font-medium text-gray-700">Aneesh</span>
        </div>
      </div>
    </header>
  );
}
