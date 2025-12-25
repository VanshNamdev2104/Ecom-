import React from "react";
import { products, users } from "../data";
import { useSelector } from "react-redux";

const Home = () => {
  const { currentUser } = useSelector((state) => state.auth);

  return (
    <div className="p-6 text-white">
      {/* Welcome */}
      <h1 className="text-3xl font-semibold mb-2">
        Welcome, {currentUser?.fullName || "User"} 👋
      </h1>
      <p className="text-gray-400 mb-8">
        Here is a quick overview of your dashboard
      </p>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        {/* Products */}
        <div className="bg-gray-800 p-6 rounded shadow">
          <h2 className="text-lg text-gray-400">Total Products</h2>
          <p className="text-3xl font-bold mt-2">{products.length}</p>
        </div>

        {/* Users */}
        <div className="bg-gray-800 p-6 rounded shadow">
          <h2 className="text-lg text-gray-400">Total Users</h2>
          <p className="text-3xl font-bold mt-2">{users.length}</p>
        </div>

        {/* Revenue (Dummy) */}
        <div className="bg-gray-800 p-6 rounded shadow">
          <h2 className="text-lg text-gray-400">Monthly Revenue</h2>
          <p className="text-3xl font-bold mt-2">₹ 1,24,500</p>
        </div>
      </div>

      {/* Recent Section */}
      <div className="grid grid-cols-2 gap-6">
        {/* Recent Products */}
        <div className="bg-gray-800 p-5 rounded">
          <h2 className="text-xl font-semibold mb-4">Recent Products</h2>
          {products.slice(0, 3).map((product) => (
            <div
              key={product.id}
              className="flex justify-between text-sm text-gray-300 mb-2"
            >
              <span>{product.name}</span>
              <span>₹{product.price}</span>
            </div>
          ))}
        </div>

        {/* Top Users */}
        <div className="bg-gray-800 p-5 rounded">
          <h2 className="text-xl font-semibold mb-4">Top Rated Users</h2>
          {users
            .filter((u) => u.rating >= 3)
            .slice(0, 3)
            .map((user) => (
              <div
                key={user.id}
                className="flex justify-between text-sm text-gray-300 mb-2"
              >
                <span>{user.name}</span>
                <span>⭐ {user.rating}</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
