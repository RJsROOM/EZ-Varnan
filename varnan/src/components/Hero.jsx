import React, { useState } from "react";
import { motion } from "framer-motion";
import mandala from "../assets/Mandala.png";
import logo from "../assets/logo.png";

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.div
      className="relative w-full min-h-screen overflow-hidden bg-[#fff9f7] text-gray-800"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
    >
      {/* === NAVBAR === */}
      <motion.nav
        className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-10 py-5 bg-transparent backdrop-blur-sm"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {/* Left Brand */}
        <div className="flex items-center space-x-1">
          <img src={logo} alt="V Films" className="h-8 md:h-10 object-contain" />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-10 text-[16px] font-medium">
          <a href="/services" className="hover:text-[#F26A3D] transition">
            Services
          </a>
          <a href="/their-stories" className="hover:text-[#F26A3D] transition">
            Their Stories
          </a>
          <a href="/our-story" className="hover:text-[#F26A3D] transition">
            Our Story
          </a>
          <a href="/varnan" className="hover:text-[#F26A3D] transition">
            Varnan
          </a>
          <a
            href="/Contact"
            className="ml-3 px-6 py-2 bg-[#F26A3D] text-white rounded-full hover:bg-[#e45c2e] transition inline-block"
          >
            Let’s Talk
          </a>
        </div>

        {/* Hamburger (Mobile) */}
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
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Mobile Menu */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute top-full right-6 bg-white/90 backdrop-blur-md shadow-lg rounded-lg px-5 py-4 space-y-3 text-sm text-gray-700"
          >
            <a href="/services" className="block hover:text-[#F26A3D] transition">
              Services
            </a>
            <a href="/their-stories" className="block hover:text-[#F26A3D] transition">
              Their Stories
            </a>
            <a href="/our-story" className="block hover:text-[#F26A3D] transition">
              Our Story
            </a>
            <a href="/varnan" className="block hover:text-[#F26A3D] transition">
              Varnan
            </a>
            <a
              href="/Contact"
              className="w-full mt-3 px-5 py-2 bg-[#F26A3D] text-white rounded-full hover:bg-[#e45c2e] inline-block text-center"
            >
              Let’s Talk
            </a>
          </motion.div>
        )}
      </motion.nav>

      {/* === HERO SECTION === */}
      <header className="w-full min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-12 py-12 relative">
        {/* LEFT: MANDALA + LOGO */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-start mb-12 md:mb-0 relative z-10">
          <div className="relative flex items-center justify-center">
            {/* Mandala base layer — spinning & floating */}
            <motion.img
              className="ml-[-38px] w-80 md:w-[500px] lg:w-[580px]"
              src={mandala}
              alt="Mandala"
              animate={{
                rotate: 360,
                y: [0, -10, 0],
              }}
              transition={{
                rotate: { duration: 60, repeat: Infinity, ease: "linear" },
                y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
              }}
              style={{ filter: "brightness(1.05) contrast(1.1)" }}
            />

            {/* Logo — perfectly centered, gentle breathing */}
            <motion.img
              className="absolute top-1/3 left-1/3 transform -translate-x-1/2 -translate-y-1/2 scale-[2]"
              src={logo}
              alt="Logo"
              initial={{ opacity: 0, scale: 1.8 }}
              animate={{
                opacity: 1,
                scale: [1.8, 2, 1.9, 2],
              }}
              transition={{
                duration: 2,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "mirror",
              }}
            />
          </div>
        </div>

        {/* RIGHT: HERO TEXT */}
        <motion.div
          className="w-full md:w-1/2 text-center md:text-left px-4 relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                staggerChildren: 0.2,
                duration: 0.8,
                ease: "easeOut",
              },
            },
          }}
        >
          <motion.h1
            className="font-heading text-4xl md:text-6xl leading-tight text-[#1D3557]"
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
          >
            Varnan is where stories find
          </motion.h1>

          <motion.h2
            className="font-heading text-4xl md:text-6xl leading-tight text-[#1D3557]"
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
          >
            their voice and form
          </motion.h2>

          <motion.p
            className="mt-6 text-lg text-[#E86833]"
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            transition={{ delay: 0.3 }}
          >
            Films · Brands · Art
          </motion.p>

          <motion.p
            className="mt-8 text-sm max-w-md mx-auto text-gray-600 md:mx-0"
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            transition={{ delay: 0.4 }}
          >
            Since 2009, V•e's been telling stories — stories of people, their
            journeys, and the places that shape them. Some begin in polished
            boardrooms, others in humble village squares. But every story starts
            the same way — by listening with intention.
          </motion.p>
        </motion.div>
      </header>
    </motion.div>
  );
}
