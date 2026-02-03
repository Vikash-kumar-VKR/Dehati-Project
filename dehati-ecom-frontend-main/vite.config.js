import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
   content: ["./index.html", "./src/**/*.{js,jsx}"],
  plugins: [react(),tailwindcss(),],
  server: {
    host: true
  },
  theme: {
    extend: {
      fontFamily: {
        hindi: ["'Noto Sans Devanagari'", "sans-serif"],
        eng: ["Poppins", "sans-serif"], // optional
        montserrat: ['"Montserrat"', 'sans-serif'],
      },
    },
  },

})
