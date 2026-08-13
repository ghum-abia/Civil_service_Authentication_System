/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A2342',
          900: '#0A2342',
          800: '#0d2c52',
        },
        
        primary: {
          DEFAULT: '#0A2342',
          dark: '#07182d',
          light: '#13396b',
        }
      },
    },
  },
  plugins: [],
}