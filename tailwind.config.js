/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        hand: ['"Patrick Hand"', 'cursive', 'sans-serif'],
        script: ['"Caveat"', '"Dancing Script"', 'cursive'],
        sansUI: ['"Quicksand"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
