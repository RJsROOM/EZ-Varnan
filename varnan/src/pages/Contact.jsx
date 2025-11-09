import React from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

const Contact = () => {
  return (
    <motion.div
      className="relative min-h-screen bg-[#fff5f1] text-gray-800 flex flex-col items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <Navbar />

      <motion.div
        className="bg-white shadow-xl rounded-2xl p-10 max-w-lg w-full mt-20"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-3xl font-semibold mb-6 text-center text-[#E86833]">
          Let’s Talk
        </h2>

        <form className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 border rounded-lg focus:ring-2 focus:ring-[#E86833] outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 border rounded-lg focus:ring-2 focus:ring-[#E86833] outline-none"
          />
          <textarea
            rows="4"
            placeholder="Your Message"
            className="p-3 border rounded-lg focus:ring-2 focus:ring-[#E86833] outline-none"
          ></textarea>
          <motion.button
            type="submit"
            className="bg-[#E86833] text-white py-3 rounded-full font-medium hover:bg-[#cf5825] transition-colors"
            whileTap={{ scale: 0.95 }}
          >
            Send Message
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default Contact;
