import { createBrowserRouter } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../pages/Home";
import Products from "../pages/Products";
import Users from "../pages/Users";
import ProtectedRoute from "../components/protectedroute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthLayout />,
  },
  {
    path: "/home",
    element: <ProtectedRoute />,
    children: [
      {
        path: "",
        element: <HomeLayout />,
        children: [
          { path: "", element: <Home /> },
          { path: "products", element: <Products /> },
          { path: "users", element: <Users /> },
        ],
      },
    ],
  },
]);

export default router;
