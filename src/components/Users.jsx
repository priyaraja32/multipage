import React from "react";
import { Link } from "react-router-dom";

const users = [
  { id: 1, name: "John Doe", email: "john@example.com" },
  { id: 2, name: "Jane Smith", email: "jane@example.com" },
  { id: 3, name: "Alice Johnson", email: "alice@example.com" },
  { id: 4, name: "Johnson", email: "john@example.com" },
  { id: 5, name: "Sarah", email: "Sarah@example.com" },
  {id: 6, name: "Fred", email: "fred@example.com" },
];

const Users = () => {
  return (
    <div className="max-w-5xl mx-auto mt-24 px-4 grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {users.map((user) => (
        <Link key={user.id} to={`/users/${user.id}`}>
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-3xl shadow-2xl p-6 hover:scale-105  transition transform cursor-pointer">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center text-xl font-bold">
                {user.name.charAt(0)}
              </div>
              <h2 className="text-2xl font-semibold">{user.name}</h2>
            </div>
            <p className="text-white/90">{user.email}</p>
            <div className="mt-4">
              <span className="inline-block bg-white/20 text-white px-3 py-1 rounded-full text-sm">
                View Details
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Users;


