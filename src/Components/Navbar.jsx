import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-gradient-to-r from-green-600 to-green-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <i className="fas fa-leaf text-white text-2xl mr-2"></i>
              <span className="text-white font-bold text-xl">GreenSync</span>
            </div>
          </div>

          {/* Centered Links */}
          <div className="hidden md:flex flex-1 justify-center space-x-8">
            <Link to="/" className="text-white hover:text-green-100 px-3 py-2 rounded-md text-xl font-medium">Home</Link>
            <Link to="/Dashboard" className="text-white hover:text-green-100 px-3 py-2 rounded-md text-xl font-medium">Dashboard</Link>
            <Link to="/Analytics" className="text-white hover:text-green-100 px-3 py-2 rounded-md text-xl font-medium">Analytics</Link>
            <Link to="/about" className="text-white hover:text-green-100 px-3 py-2 rounded-md text-xl font-medium">About</Link>
            <Link to="/contact" className="text-white hover:text-green-100 px-3 py-2 rounded-md text-xl font-medium">Contact</Link>
          </div>

          {/* Desktop right section */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-white hover:text-green-100 px-3 py-2 rounded-md text-sm font-medium">
              <i className="fas fa-search"></i>
            </button>
            <button className="text-white hover:text-green-100 px-3 py-2 rounded-md text-sm font-medium">
              <i className="fas fa-user-circle"></i>
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="-mr-2 flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? 'max-h-screen' : 'max-h-0'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-green-700">
          <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-green-100 hover:bg-green-600">Home</Link>
          <Link to="/Dashboard" className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-green-100 hover:bg-green-600">Dashboard</Link>
          <Link to="/Analytics" className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-green-100 hover:bg-green-600">Analytics</Link>
          <Link to="/about" className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-green-100 hover:bg-green-600">About</Link>
          <Link to="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-green-100 hover:bg-green-600">Contact</Link>
          <div className="pt-2 border-t border-green-800">
            <button className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-white hover:text-green-100 hover:bg-green-600">
              <i className="fas fa-search mr-2"></i> Search
            </button>
            <button className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-white hover:text-green-100 hover:bg-green-600">
              <i className="fas fa-user-circle mr-2"></i> Account
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
