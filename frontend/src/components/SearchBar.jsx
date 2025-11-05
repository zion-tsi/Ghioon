// src/components/SearchBar.jsx
import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";

const SearchBar = ({ mode, setMode }) => {
  const [query, setQuery] = useState("");

  const options = ["Products", "Services"];

  // Dynamic placeholder text
  const placeholder =
    mode === "products"
      ? "Search products and sellers..."
      : "Search services...";

  const handleModeChange = (e) => {
    setMode(e.target.value.toLowerCase());
  };

  const handleSearch = (e) => {
    e.preventDefault();
    console.log(`Searching for "${query}" in ${mode}`);
    // You can later connect this to an API call or search results page
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex items-center justify-center mt-6"
    >
      <div className="flex border border-gray-300 rounded-full overflow-hidden shadow-sm w-full max-w-xl bg-white">
        {/* Mode Dropdown */}
        <select
          value={mode}
          onChange={handleModeChange}
          className="px-4 py-2 text-sm text-gray-700 bg-gray-100 border-none rounded-l-full focus:outline-none cursor-pointer"
        >
          {options.map((opt) => (
            <option key={opt} value={opt.toLowerCase()}>
              {opt}
            </option>
          ))}
        </select>

        {/* Input Field */}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="flex-grow px-4 py-2 text-sm text-gray-800 focus:outline-none"
        />

        {/* Search Button */}
        <button
          type="submit"
          className="flex items-center gap-2 px-4 py-2 text-white bg-blue-900 rounded-r-full hover:bg-blue-800 transition-colors"
        >
          <FaSearch className="text-sm" />
          <span className="text-sm font-semibold">Search</span>
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
