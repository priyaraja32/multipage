import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center mt-24 px-4 text-center">
      <h1 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-6">
        Welcome to React Multi-Page App
      </h1>
      <p className="text-gray-700 text-lg mb-10 max-w-xl">
        Explore React Router, dynamic routes, and Tailwind CSS styling. Navigate to different pages using the buttons below.
      </p>
      <div className="flex gap-6">
        <Link to="/about">
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-lg shadow-lg hover:scale-105 transition transform">
            About
          </button>
        </Link>
        <Link to="/users">
          <button className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-8 py-3 rounded-lg shadow-lg hover:scale-105 transition transform">
            Users
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Home;

