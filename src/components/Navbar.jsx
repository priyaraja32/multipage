import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-2xl font-bold tracking-wide">ReactApp</h1>
        <div className="flex gap-6">
          {["/", "/about", "/users"].map((path, index) => (
            <NavLink
              key={index}
              to={path}
              className={({ isActive }) =>
                `px-3 py-2 rounded-md font-medium transition ${
                  isActive ? "bg-white text-blue-600 shadow" : "hover:bg-white/20"
                }`
              }
            >
              {path === "/" ? "Home" : path.replace("/", "").charAt(0).toUpperCase() + path.slice(2)}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

