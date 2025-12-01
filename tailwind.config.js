/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brown: {
          50: '#FDF8F6',
          100: '#F5F5F0',
          200: '#E8E0D9',
          300: '#D7CEC7',
          400: '#B8A99E',
          500: '#8B4513',
          600: '#654321',
          700: '#5D4037',
          800: '#4E342E',
          900: '#3E2723',
        }
      },
    },
  },
  plugins: [],
}