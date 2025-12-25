import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

export default function HomeLayout() {
  return (
    <div className="flex bg-gradient-to-br from-black via-gray-900 to-black min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
