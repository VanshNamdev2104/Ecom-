import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/AuthSlice";

export default function Sidebar() {
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="w-64 min-h-screen bg-gradient-to-b from-gray-900 to-black text-white p-5 flex flex-col">
      <h1 className="text-2xl font-semibold mb-6">Ecom</h1>

      <div className="bg-gray-800 p-3 rounded mb-6 text-sm">
        <p className="text-gray-400">Logged in as:</p>
        <p className="font-medium">{currentUser?.email}</p>
      </div>

      <nav className="space-y-2 flex-1">
        <NavLink
          to="/home"
          end
          className={({ isActive }) =>
            `block px-4 py-2 rounded ${
              isActive ? "bg-gray-700" : "hover:bg-gray-800"
            }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/home/products"
          className={({ isActive }) =>
            `block px-4 py-2 rounded ${
              isActive ? "bg-gray-700" : "hover:bg-gray-800"
            }`
          }
        >
          Products
        </NavLink>

        <NavLink
          to="/home/users"
          className={({ isActive }) =>
            `block px-4 py-2 rounded ${
              isActive ? "bg-gray-700" : "hover:bg-gray-800"
            }`
          }
        >
          Users
        </NavLink>
      </nav>

      <button
        onClick={handleLogout}
        className="bg-white text-black py-2 rounded mt-6 font-semibold"
      >
        Logout
      </button>

      <p className="text-xs text-gray-500 text-center mt-4">© Ecom App</p>
    </div>
  );
}
