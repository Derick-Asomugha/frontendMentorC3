/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",     // Next.js 13 app directory
    "./pages/**/*.{js,ts,jsx,tsx}",   // pages directory
    "./components/**/*.{js,ts,jsx,tsx}" // components
  ],
  theme: {
    theme: {
    extend: {
      fontFamily: {
        plusjakarta: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  },
  plugins: [],
}
