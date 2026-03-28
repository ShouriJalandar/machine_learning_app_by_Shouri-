/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#facc15', // yellow-400
          DEFAULT: '#eab308', // yellow-500
          dark: '#ca8a04', // yellow-600
        },
        secondary: {
          light: '#f472b6', // pink-400
          DEFAULT: '#ec4899', // pink-500
          dark: '#db2777', // pink-600
        },
        accent: {
          light: '#4ade80', // green-400
          DEFAULT: '#22c55e', // green-500
          dark: '#16a34a', // green-600
        },
        dark: {
          DEFAULT: '#172554', // dark blue (blue-950)
          lighter: '#1e3a8a', // dark blue lighter (blue-900)
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
