import React from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import mountain from "../assets/mountain.png";
import arc from "../assets/company.png";
import card1 from "../assets/card1.png";
import card2 from "../assets/card2.png";
import card3 from "../assets/card3.png";

const OurStory = () => {
  return (
    <motion.div
      className="relative min-h-screen bg-[#FFF9F7] overflow-hidden text-gray-800 font-['Inter']"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
    >
      <Navbar />

      {/* Animated soft gradient background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-[#fff5f0] via-[#fff1eb] to-[#ffe7dc] opacity-70 z-0"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        style={{ backgroundSize: "200% 200%" }}
      />

      <section className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 items-start gap-12 px-6 pt-32 md:pt-40">
        {/* LEFT SECTION */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-2xl md:text-3xl font-medium mb-6">
            A montage of familiar faces and names.
          </h2>
          <p className="text-[15px] leading-relaxed text-[#333] mb-15">
            Some stories come from the biggest names.
            <br />
            Others begin with bold, rising voices.
            <br />
            We’ve been fortunate to walk alongside both –
            <br />
            listening, creating, and building stories that matter.
          </p>

          {/* CARDS */}
          <div className="flex gap-6 mt-20 mr-10">
            {[card1, card2, card3].map((card, i) => (
              <motion.img
                key={i}
                src={card}
                alt={`Card ${i + 1}`}
                className={`w-[150px] sm:w-[180px] md:w-[200px] drop-shadow-2xl transition-transform duration-500 hover:scale-105 ${
                  i === 0
                    ? "rotate-[-6deg]"
                    : i === 1
                    ? "rotate-[4deg]"
                    : "rotate-[-3deg]"
                }`}
                whileHover={{ y: -10, rotate: 0 }}
              />
            ))}
          </div>
        </motion.div>

        {/* RIGHT SECTION */}
        <motion.div
          className="relative flex flex-col items-center text-center md:text-left z-10"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-[#1D3557] italic text-2xl md:text-3xl leading-relaxed mb-6 font-['Playfair_Display']">
            Every project is more than just a brief – it’s a new chapter waiting
            to be written.
          </p>
          <p className="text-[#1D3557] italic text-2xl md:text-3xl leading-relaxed font-['Playfair_Display']">
            Together, we’ve crafted tales that inspire, connect, and endure.
          </p>

          <img
            src={arc}
            alt="Brand arc"
            className="w-[90%] md:w-[600px] mt-12 opacity-90"
          />
          <img
            src={mountain}
            alt="Mountain"
            className="w-[400px] md:w-[500px] mt-[-190px] z-20"
          />
        </motion.div>
      </section>
    </motion.div>
  );
};

export default OurStory;
