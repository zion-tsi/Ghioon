import React, { useState } from 'react';
import Menus from './Menus';
import AllCategories from './AllCategories';

const Navbar = ({mode}) => {
  
  return (
    <div className="bg-blue-900 px-6 py-2 text-white">
      <div className="flex items-center justify-between">
        {mode === 'products' ? (
        <Menus />
        ):(
           <div className="flex gap-6">
          <AllCategories />
        </div>
          )}
        
        <div className="flex gap-4 text-sm">
          <span className="hover:underline cursor-pointer">Get App</span>
          <span className="hover:underline cursor-pointer">Get Help?</span>
          <span className="hover:underline cursor-pointer">For More?</span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
