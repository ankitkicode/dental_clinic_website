import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-green-50 to-white py-10 ">
      <div className="container mx-auto px-6 lg:px-20 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Logo + About */}
        <div>
          <h2 className="text-2xl font-bold text-teal-600 mb-4">DentalCare</h2>
          <p className="text-gray-600 text-sm">
            Your trusted dental clinic for professional care and brighter smiles.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-teal-600 mb-3">Quick Links</h3>
         <ul className="space-y-2 text-gray-600 text-sm">
  <li>
    <Link
      to="/"
      className="!text-gray-800 hover:text-[#009689] hover:underline transition-colors duration-300"
    >
      Home
    </Link>
  </li>
  <li>
    <Link
      to="/services"
      className="!text-gray-800 hover:text-[#009689] hover:underline transition-colors duration-300"
    >
      Services
    </Link>
  </li>
  <li>
    <Link
      to="/about"
      className="!text-gray-800 hover:text-[#009689] hover:underline transition-colors duration-300"
    >
      About
    </Link>
  </li>
  <li>
    <Link
      to="/contact"
      className="!text-gray-800 hover:text-[#009689] hover:underline transition-colors duration-300"
    >
      Contact
    </Link>
  </li>
</ul>

        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold text-teal-600 mb-3">Services</h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li>General Dentistry</li>
            <li>Cosmetic Dentistry</li>
            <li>Orthodontics</li>
            <li>Dental Checkups</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-teal-600 mb-3">Contact</h3>
          <p className="text-gray-600 text-sm">123 Smile Street, Dental City</p>
          <p className="text-gray-600 text-sm mt-2">📞 +91 98765 43210</p>
          <p className="text-gray-600 text-sm mt-1">✉️ info@dentalcare.com</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-teal-100 pt-6 text-center text-sm text-gray-500">
        © 2025 DentalCare. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
