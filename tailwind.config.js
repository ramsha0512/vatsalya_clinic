/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vatsalya: {
          teal: '#0F766E',
          dark: '#064E3B',
          light: '#F0FDF4',
          accent: '#0284C7',
          gold: '#D97706',
          bg: '#F8FAFC',
        },
        cloud: '#F8FAFC',
        mocha: '#0F766E',
        gold: '#D97706',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

