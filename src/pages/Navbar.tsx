import React, { useState } from "react";
import { Link } from "react-router-dom";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
}

const Navbar: React.FC<NavbarProps> = ({ darkMode, setDarkMode }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-blue-600 dark:bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="font-bold text-2xl">
              Medicare
            </Link>
          </div>

          {/* Centered Navigation Links */}
          <div className="hidden md:flex flex-1 justify-center space-x-6">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/doctors" className="hover:underline">All Doctors</Link>
            <Link to="/register" className="hover:underline">Register</Link>
            {/* <Link to="/users" className="hover:underline">All Users</Link> */}
            <Link to="/appointments" className="hover:underline">All Appointments</Link>
          </div>

          {/* Right Side Buttons */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-2 py-1 border rounded hover:bg-white hover:text-blue-600 transition"
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

  {/* Mobile Menu */}
  {menuOpen && (
    <div className="md:hidden px-2 pt-2 pb-3 space-y-1 text-center">
      <Link to="/" className="block px-3 py-2 rounded hover:bg-blue-500">Home</Link>
      <Link to="/doctors" className="block px-3 py-2 rounded hover:bg-blue-500">All Doctors</Link>
      <Link to="/register" className="block px-3 py-2 rounded hover:bg-blue-500">Register</Link>
      {/* <Link to="/users" className="block px-3 py-2 rounded hover:bg-blue-500">All Users</Link> */}
      <Link to="/AppointmentsPage" className="block px-3 py-2 rounded hover:bg-blue-500">All Appoinement</Link>
    </div>
  )}
</nav>
  );
};

export default Navbar;