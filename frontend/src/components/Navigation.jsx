// src/components/Navbar.jsx
import React, { useState } from 'react';
import { Link } from "react-router-dom";

const Navigation = () => {
   const [showDropdown, setShowDropdown] = useState(false);
  return (
    <nav className="flex items-center justify-between px-6 py-3">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img src="/logo.png" alt="Logo" className="w-6 h-6" />
        <h1 className="text-xl font-bold text-blue-900">Ghioon</h1>
      </div>

      {/* Dashboard + Avatar */}
      <div className="flex items-center gap-4 text-sm font-medium">
        <a href="#" className="hover:underline flex items-center gap-1">📈 Dashboard</a>
        <div className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full text-xs font-bold text-gray-700 cursor-pointer"
        onClick={() => setShowDropdown(!showDropdown)}>
          G
        </div>
          {showDropdown && (
          <div className="absolute right-0 mt-2 bg-white shadow-lg rounded w-40 z-10">
            <Link
              to="/login"
              className="block px-4 py-2 text-sm hover:bg-gray-100 text-gray-800"
              onClick={() => setShowDropdown(false)}
            >
              Login
            </Link>
            <div className="block px-4 py-2 text-sm text-gray-400 cursor-pointer">
             <Link
              to="/settings"
              className="block px-4 py-2 hover:bg-blue-50 text-gray-700"
            >
              Settings
            </Link>

            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
