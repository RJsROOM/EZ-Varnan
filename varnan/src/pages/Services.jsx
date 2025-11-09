import React, { useState, useEffect } from "react";
import logo from "../assets/logo.png";
import camera from "../assets/camera.png";
import highlightText from "../assets/highlight reel.png";
import vector0 from "../assets/vector0.png";
import ytimage from "../assets/ytimage.png";

export default function Varnan() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  // Fade-in animations
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in-up");
    elements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add("opacity-100", "translate-y-0");
      }, index * 200);
    });
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#FFF9F7] font-serif text-gray-800">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-transparent px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src={logo} alt="V Films" className="h-10 w-auto object-contain" />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-10 text-[16px] font-medium">
          <a href="#" className="hover:text-[#F26A3D] transition">
            Services
          </a>
          <a href="#" className="hover:text-[#F26A3D] transition">
            Their Stories
          </a>
          <a href="#" className="hover:text-[#F26A3D] transition">
            Our Story
          </a>
          <a href="#" className="hover:text-[#F26A3D] transition">
            Varnan
          </a>
          <button className="ml-3 px-6 py-2 bg-[#F26A3D] text-white rounded-full hover:bg-[#e45c2e] transition">
            Let’s Talk
          </button>
        </div>

        {/* Hamburger Menu */}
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
          <div className="absolute top-full right-0 bg-white/90 backdrop-blur-md px-6 py-4 shadow-md space-y-3 md:hidden text-right">
            <a href="#" className="block hover:text-[#F26A3D]">
              Services
            </a>
            <a href="#" className="block hover:text-[#F26A3D]">
              Their Stories
            </a>
            <a href="#" className="block hover:text-[#F26A3D]">
              Our Story
            </a>
            <a href="#" className="block hover:text-[#F26A3D]">
              Varnan
            </a>
            <button className="w-full mt-3 px-5 py-2 bg-[#F26A3D] text-white rounded-full hover:bg-[#e45c2e]">
              Let’s Talk
            </button>
          </div>
        )}
      </nav>

      {/* MAIN CONTENT */}
      <main className="relative flex flex-col items-center justify-center text-center pt-28 px-6">
        {/* Camera Illustration */}
        <img
          src={camera}
          alt="Camera Illustration"
          className="absolute left-10 top-[30%] w-[180px] md:w-[240px] fade-in-up opacity-0 translate-y-6 transition-all duration-700"
        />

        {/* Title + Subtitle */}
        <div className="fade-in-up opacity-0 translate-y-6 transition-all duration-700">
          <img
            src={highlightText}
            alt="The Highlight Reel"
            className="mx-auto w-[240px] md:w-[360px] mb-2"
          />
          <p className="text-[16px] md:text-[18px] text-gray-700">
            Watch the magic we’ve captured.
          </p>
        </div>

        {/* Video Frame */}
        <div className="relative mt-10 md:mt-14 fade-in-up opacity-0 translate-y-6 transition-all duration-700">
          <button
            onClick={() => setShowVideo(true)}
            className="group relative block focus:outline-none"
          >
            <img
              src={ytimage}
              alt="Highlight Video"
              className="rounded-lg shadow-xl w-[90%] md:w-[700px] lg:w-[850px] hover:scale-[1.03] transition-transform duration-700"
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-black/40 rounded-lg">
              <span className="text-white text-xl font-medium tracking-wide">
                ▶ Play
              </span>
            </div>
          </button>
        </div>
      </main>

      {/* Bottom Mandala */}
      <img
        src={vector0}
        alt="Mandala Illustration"
        className="absolute bottom-0 right-0 w-[220px] md:w-[340px] fade-in-up opacity-0 translate-y-6 transition-all duration-700"
      />

      {/* VIDEO MODAL */}
      {showVideo && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[100] animate-fadeIn">
          <div className="relative w-[90%] md:w-[720px] aspect-video bg-black rounded-lg overflow-hidden shadow-2xl transform scale-95 animate-popIn">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Highlight Reel"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            <button
              onClick={() => setShowVideo(false)}
              className="absolute top-3 right-3 bg-white/80 hover:bg-white text-black rounded-full w-8 h-8 flex items-center justify-center text-lg font-bold transition"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
