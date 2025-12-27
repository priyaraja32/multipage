import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="max-w-2xl mx-auto mt-24 p-8 bg-white rounded-2xl shadow-2xl text-center">
      <h1 className="text-4xl font-bold text-indigo-600 mb-5">About This App</h1>
      <p className="text-gray-600 text-lg mb-8">
        This multi-page React application demonstrates routing using React Router DOM, dynamic parameterized routes, and modern Tailwind CSS styling.
      </p>
      <Link to="/">
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-full hover:bg-indigo-700 shadow-md transition">
          Go Back Home
        </button>
      </Link>
    </div>
  );
};

export default About;

