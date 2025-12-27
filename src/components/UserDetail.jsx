import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const users = [
  { id: 1, name: "John Doe", email: "john@example.com" },
  { id: 2, name: "Jane Smith", email: "jane@example.com" },
  { id: 3, name: "Alice Johnson", email: "alice@example.com" },
  { id: 4, name: "Johnson", email: "john@example.com" },
  { id: 5, name: "Sarah", email: "Sarah@example.com" },
  { id: 6, name: "Fred", email: "fred@example.com" },
];

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = users.find((user) => user.id === parseInt(id));

  if (!user)
    return <h2 className="text-center mt-24 text-red-600 text-2xl">User not found</h2>;

  return (
    <div className="max-w-xl mx-auto mt-24 p-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl shadow-2xl text-white text-center">
      <h1 className="text-3xl font-bold mb-4">User Detail</h1>
      <p className="text-lg mb-2"><strong>Name:</strong> {user.name}</p>
      <p className="text-lg mb-8"><strong>Email:</strong> {user.email}</p>
      <button
        onClick={() => navigate("/users")}
        className="bg-white text-purple-600 font-semibold px-6 py-3 rounded-full hover:bg-gray-100 shadow-lg transition"
      >
        Go Back
      </button>
    </div>
  );
};

export default UserDetail;

