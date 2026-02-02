/** @type {import('tailwindcss').Config} */
module.exports = {
  // Paths to all files that use NativeWind/Tailwind classes (Expo Router uses app/)
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}