import React from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import logo from "../assets/logo.png";
import filmprod from "../assets/filmprod.png";
import branding from "../assets/branding.png";
import artcuration from "../assets/artcuration.png";
import text from "../assets/text.png";
import vector1 from "../assets/vector1.png";
import vector2 from "../assets/vector2.png";

const Varnan = () => {
  return (
    <motion.div
      className="relative min-h-screen bg-[#FFF9F7] text-gray-800 overflow-hidden font-serif"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >
      <Navbar />

      {/* Decorative Animated Background */}
      <motion.img
        src={vector1}
        alt="Decor Vector 1"
        className="absolute top-0 left-0 w-[300px] opacity-50"
        animate={{ rotate: [0, 10, 0], y: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src={vector2}
        alt="Decor Vector 2"
        className="absolute bottom-0 right-0 w-[300px] opacity-50"
        animate={{ rotate: [0, -10, 0], y: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Center Logo + Text */}
      <div className="flex flex-col items-center justify-center mt-28">
        <img src={logo} alt="Varnan Logo" className="w-[200px] md:w-[240px] mb-4" />
        <img src={text} alt="Text" className="w-[500px] md:w-[600px]" />
      </div>

      {/* Cards Section */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 mt-16">
        {[filmprod, branding, artcuration].map((card, i) => (
          <motion.img
            key={i}
            src={card}
            alt={`Card ${i}`}
            className="w-[250px] md:w-[300px] drop-shadow-xl rounded-lg cursor-pointer"
            whileHover={{ scale: 1.05, rotate: i === 0 ? -2 : i === 1 ? 0 : 2 }}
            transition={{ duration: 0.4 }}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default Varnan;
