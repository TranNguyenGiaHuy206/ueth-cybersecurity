/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
      },
      colors: {
        uteh: {
          red: '#D71920',
          redLight: '#FF6B6D',
          dark: '#0B0B0D',
          darkCard: '#1A1A1D',
          darkSurface: '#26262A',
          lightGray: '#F4F4F5',
          border: '#E4E4E7',
          muted: '#52525B',
        },
      },
    },
  },
  plugins: [],
};
