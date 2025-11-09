import React from "react";
import { Routes, Route } from "react-router-dom";

import Hero from "./components/Hero";
import OurStory from "./pages/OurStory";
import TheirStories from "./pages/TheirStories";
import Varnan from "./pages/Varnan";
import Contact from "./pages/Contact";

// Optional: create a placeholder for Services if it doesn't exist yet
const Services = () => (
  <div className="min-h-screen flex items-center justify-center text-3xl text-gray-700">
    Services page coming soon.
  </div>
);

const App = () => {
  return (
    <div className="font-sans overflow-x-hidden">
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/their-stories" element={<TheirStories />} />
        <Route path="/varnan" element={<Varnan />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
      </Routes>
    </div>
  );
};

export default App;
