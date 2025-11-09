import React from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import note from "../assets/note.png";
import indiagate from "../assets/indiagate.png";
import people from "../assets/people.png";

const TheirStories = () => {
  return (
    <motion.div
      className="relative w-full min-h-screen overflow-hidden font-serif text-gray-800 bg-[#f2e1dd]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
    >
      <Navbar />

      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-[#fdf2ec] via-[#f6d9c9] to-[#f0c1a8] opacity-60"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{ backgroundSize: "200% 200%" }}
      />

      <div className="relative w-full min-h-screen overflow-hidden">
        {/* NOTE */}
        <motion.div
          className="mt-[10px] relative z-30 rotate-[-5deg] left-[200px] w-[460px]"
          whileHover={{ rotate: -8, scale: 1.05 }}
        >
          <img src={note} alt="Notes" className="w-full object-contain" />
        </motion.div>

        {/* INDIA GATE */}
        <motion.div
          className="absolute z-10 left-[20px] bottom-[10px] w-[360px]"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          <img src={indiagate} alt="India Gate" className="w-full object-contain" />
        </motion.div>

        {/* PEOPLE */}
        <motion.div
          className="absolute z-20 right-[50px] top-[250px] w-[600px]"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          <img src={people} alt="People" className="w-[70%] object-contain" />
          <p className="absolute italic left-[2%] top-[-110px] text-[18px] text-[#1D3557]">
            Film Makers
          </p>
          <p className="absolute italic right-[0px] top-[36%] text-[18px] text-[#1D3557]">
            Art Curators
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="absolute text-center left-1/2 bottom-[32px] -translate-x-1/2"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          <p className="text-[22px] mb-[16px] text-[#1D3557] font-serif">
            Take a closer look at the stories V bring to life.
          </p>
          <a
            href="/varnan"
            className="inline-block bg-[#E86833] text-white px-6 py-3 rounded-full text-[16px] font-medium hover:bg-[#cf5825] transition-colors duration-300"
          >
            View Portfolio
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default TheirStories;
