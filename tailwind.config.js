/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#f8f4ee',
        ink: '#20201d',
        pink: '#d7686e',
        line: '#d7d0c7'
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
        serif: ['Playfair Display', 'serif'],
      }
    },
  },
  plugins: [],
}
