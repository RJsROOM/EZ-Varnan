/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // colors chosen to closely match your screenshot
        'varnan-pink': '#FBEFEF',
        'varnan-accent': '#F26A3D',
        'varnan-deep': '#2B4653',
        'varnan-soft': '#F6D5D2',
      },
      fontFamily: {
        // heading: script-like, body: geometric sans
        heading: ['"Great Vibes"', 'cursive'],
        'island-moments': ['"Island Moments"', 'cursive'],
        sans: ['Montserrat', 'ui-sans-serif', 'system-ui'],
      },
      keyframes: {
      rotateAndPulse: {
        "0%": { transform: "rotate(0deg) scale(1)" },
        "50%": { transform: "rotate(180deg) scale(1.07)" },
        "100%": { transform: "rotate(360deg) scale(1)" },
      },
      slowSpin: {
        "0%": { transform: "rotate(0deg)" },
        "100%": { transform: "rotate(360deg)" },
      },
      fadeIn: {
        "0%": { opacity: 0 },
        "100%": { opacity: 1 },
      },
      float: {
      "0%, 100%": { transform: "translateY(0px)" },
      "50%": { transform: "translateY(-10px)" },
      },
      },
      animation: {
      rotateAndPulse: "rotateAndPulse 45s linear infinite",
      fadeIn: "fadeIn 0.6s ease-in-out",
      slowSpin: "slowSpin 60s linear infinite",
      "float-slow": "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}
