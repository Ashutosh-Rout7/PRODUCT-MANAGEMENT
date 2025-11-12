import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-blue-400">
              MyWebsite
            </Link>
          </div>

          {/* Menu */}
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="hover:text-blue-400 transition">HOME</Link>
            <Link to="/addproduct" className="hover:text-blue-400 transition">ADD PRODUCT</Link>
            <Link to="/editproduct" className="hover:text-blue-400 transition">EDIT PRODUCT</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
