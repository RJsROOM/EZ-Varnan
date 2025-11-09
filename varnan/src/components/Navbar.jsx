import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav
      className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-10 py-5 bg-transparent backdrop-blur-sm"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Left Logo */}
      <Link to="/" className="flex items-center space-x-1">
        <img src={logo} alt="Varnan Logo" className="h-8 md:h-10 object-contain" />
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex space-x-10 text-[16px] font-medium">
        <Link to="/services" className="hover:text-[#F26A3D] transition">Services</Link>
        <Link to="/their-stories" className="hover:text-[#F26A3D] transition">Their Stories</Link>
        <Link to="/our-story" className="hover:text-[#F26A3D] transition">Our Story</Link>
        <Link to="/varnan" className="hover:text-[#F26A3D] transition">Varnan</Link>
        <Link
          to="/contact"
          className="ml-3 px-6 py-2 bg-[#F26A3D] text-white rounded-full hover:bg-[#e45c2e] transition inline-block"
        >
          Let’s Talk
        </Link>
      </div>

      {/* Mobile Toggle */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden p-2 focus:outline-none"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-gray-800"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          {menuOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="absolute top-full right-6 bg-white/90 backdrop-blur-md shadow-lg rounded-lg px-5 py-4 space-y-3 text-sm text-gray-700 md:hidden"
        >
          <Link to="/services" className="block hover:text-[#F26A3D] transition">Services</Link>
          <Link to="/their-stories" className="block hover:text-[#F26A3D] transition">Their Stories</Link>
          <Link to="/our-story" className="block hover:text-[#F26A3D] transition">Our Story</Link>
          <Link to="/varnan" className="block hover:text-[#F26A3D] transition">Varnan</Link>
          <Link
            to="/contact"
            className="w-full mt-3 px-5 py-2 bg-[#F26A3D] text-white rounded-full hover:bg-[#e45c2e] inline-block text-center"
          >
            Let’s Talk
          </Link>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
