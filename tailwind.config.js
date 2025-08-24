/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{vue,js,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb", // biru modern
        secondary: "#9333ea", // ungu
        success: "#16a34a", // hijau
        danger: "#dc2626", // merah
        warning: "#facc15", // kuning
        gray: {
          950: "#0f172a"
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"]
      }
    }
  },
  plugins: []
}
