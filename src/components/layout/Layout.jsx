import Navbar from "./Navbar";
import PageHeader from "./PageHeader";
import SideBar from "./SideBar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <SideBar />
    
      <main className="flex-1 ml-64 p-6 space-y-6">
        <Navbar />
        <Outlet />
      </main>
    </div>
  );
}
