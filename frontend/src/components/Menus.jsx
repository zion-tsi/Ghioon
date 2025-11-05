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
      <div className="relative w-full">
        <Navigation />
        <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
          <div className="w-full max-w-xl px-4 pointer-events-auto">
            <SearchBar mode={mode} setmode={setMode} />
          </div>
        </div>
      </div>

      <div className="mt-6" />
      <Navbar mode={mode}  />

      <main className="flex-grow">{children}</main>

      <Footer />
    </div>
  );
};

export default Layout;
