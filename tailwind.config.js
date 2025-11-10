/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        accent: "#4F46E5",
        accent2: '#6574ff',
        pink: '#e43f5a',
        bgMain: '#f6f8fb',
        panelWhite: '#fff',
        muted: '#9aa3b2',
      },
    },
  },
  plugins: [],
}
