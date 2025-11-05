// src/components/Layout.jsx
import React, { useState } from 'react';
import Navigation from './Navigation';
import SearchBar from './SearchBar';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children }) => {
  const [mode, setMode] = useState('products');

  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* Top navigation bar */}
      <Navigation />

      {/* Search section */}
      <div className="flex justify-center items-center w-full bg-gray-50 py-4">
        <div className="w-full max-w-xl px-4">
          <SearchBar mode={mode} setMode={setMode} />
        </div>
      </div>

      {/* Lower navigation bar */}
      <Navbar mode={mode} />

      {/* Page content */}
      <main className="flex-grow">{children}</main>
 
      <Footer />
    </div>
  );
};

export default Layout;
