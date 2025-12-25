import React, { useState } from "react";
import { users, userRatings } from "../data";

const Users = () => {
  const [selectedRating, setSelectedRating] = useState(userRatings[0]);

  const filteredUsers = users.filter(
    (user) =>
      user.rating >= selectedRating.min &&
      user.rating <= selectedRating.max
  );

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-semibold mb-6">Users</h1>

      {/* Rating Filter */}
      <div className="mb-6">
        <select
          className="bg-gray-800 p-2 rounded"
          onChange={(e) =>
            setSelectedRating(userRatings[e.target.value])
          }
        >
          {userRatings.map((rating, index) => (
            <option key={index} value={index}>
              {rating.label}
            </option>
          ))}
        </select>
      </div>

    
      <div className="space-y-4">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <div
              key={user.id}
              className="bg-gray-800 p-4 rounded flex justify-between items-center"
            >
              
              <div className="flex items-center gap-4">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-12 h-12 rounded-full object-cover border border-gray-600"
                />
                <div>
                  <h2 className="font-semibold">{user.name}</h2>
                  <p className="text-sm text-gray-400">{user.email}</p>
                </div>
              </div>

              <span className="bg-gray-700 px-3 py-1 rounded text-sm">
                ⭐ {user.rating}
              </span>
            </div>
          ))
        ) : (
          <p>No users found</p>
        )}
      </div>
    </div>
  );
};

export default Users;
