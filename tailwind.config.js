/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Esse é o azul vibrante dos botões e destaques do protótipo
        'brand-blue': '#3B82F6', 
      },
    },
  },
  plugins: [],
}