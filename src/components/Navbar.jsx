import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-gradient-to-r from-teal-50 via-teal-100 to-emerald-50 shadow-md">
      <div className="container mx-auto px-6 lg:px-20 flex items-center justify-between py-4 relative">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-teal-600 flex items-center gap-2 relative z-10"
        >
          <span className="absolute -inset-2 bg-teal-200/20 rounded-full blur-2xl"></span>
          <img
            src="https://cdn-icons-png.flaticon.com/512/2927/2927994.png"
            alt="Dental Logo"
            className="w-8 h-8 relative z-10"
          />
          <span className="relative z-10">DentalCare</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 font-medium text-gray-700">
          <li>
            <Link
              to="/"
              className="hover:bg-gradient-to-r hover:from-teal-400 hover:to-emerald-400 hover:text-white px-3 py-1 rounded transition"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/services"
              className="hover:bg-gradient-to-r hover:from-teal-400 hover:to-emerald-400 hover:text-white px-3 py-1 rounded transition"
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="hover:bg-gradient-to-r hover:from-teal-400 hover:to-emerald-400 hover:text-white px-3 py-1 rounded transition"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="hover:bg-gradient-to-r hover:from-teal-400 hover:to-emerald-400 hover:text-white px-3 py-1 rounded transition"
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Link
            to="/appointment"
            className="bg-gradient-to-r from-teal-400 to-emerald-400 text-white px-5 py-2 rounded-lg font-semibold shadow-lg transform transition-transform hover:scale-105 hover:shadow-2xl"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 focus:outline-none relative z-10"
          onClick={() => setOpen(!open)}
        >
          <span className="w-6 h-0.5 bg-gray-800"></span>
          <span className="w-6 h-0.5 bg-gray-800"></span>
          <span className="w-6 h-0.5 bg-gray-800"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white/90 backdrop-blur-md shadow-lg">
          <ul className="flex flex-col items-center gap-6 py-6 font-medium text-gray-700">
            <li>
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="hover:bg-gradient-to-r hover:from-teal-400 hover:to-emerald-400 hover:text-white px-3 py-1 rounded transition"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                onClick={() => setOpen(false)}
                className="hover:bg-gradient-to-r hover:from-teal-400 hover:to-emerald-400 hover:text-white px-3 py-1 rounded transition"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                onClick={() => setOpen(false)}
                className="hover:bg-gradient-to-r hover:from-teal-400 hover:to-emerald-400 hover:text-white px-3 py-1 rounded transition"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="hover:bg-gradient-to-r hover:from-teal-400 hover:to-emerald-400 hover:text-white px-3 py-1 rounded transition"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                to="/appointment"
                onClick={() => setOpen(false)}
                className="bg-gradient-to-r from-teal-400 to-emerald-400 text-white px-5 py-2 rounded-lg font-semibold shadow-lg transform transition-transform hover:scale-105 hover:shadow-2xl"
              >
                Book Now
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
