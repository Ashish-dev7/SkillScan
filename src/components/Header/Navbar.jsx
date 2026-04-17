import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useLocation } from "react-router-dom";
function Navbar() {
  const [menu, setMenu] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 w-full z-50 backdrop-blur-md bg-white/10 border-b border-white/20">
      <div className="flex h-20 items-center relative justify-between max-w-5xl mx-auto px-5">
        <h2 className="text-white text-xl font-semibold tracking-wide">
          <span className="bg-linear-to-b from-purple-600 via-purple-700 px-1  rounded to-purple-900">
            S
          </span>
          killScan
        </h2>

        <ul
          className={`${
            menu ? "flex" : "hidden"
          } md:flex flex-col py-4 md:bg-transparent md:border-none bg-purple-900 md:flex-row gap-5 md:relative md:top-0 md:right-0 border-purple-500 border px-4 rounded-2xl absolute right-5 top-15 text-gray-300`}
        >
          <li>
            <NavLink
              to="/"
              onClick={() => setMenu(false)}
              className={({ isActive }) =>
                isActive ? "text-white" : "hover:text-white transition"
              }
            >
              Analyze
            </NavLink>
          </li>
          <li>
            <NavLink
              onClick={() => setMenu(false)}
              to="/template"
              className={({ isActive }) =>
                isActive ? "text-white" : "hover:text-white transition"
              }
            >
              Templates
            </NavLink>
          </li>
        </ul>

        {location.pathname === "/" && (
          <a href="#input" className="hidden md:block bg-purple-600 text-white px-4 py-2 rounded">
            Get Started
          </a>
        )}

        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setMenu(!menu)}
        >
          {menu ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
