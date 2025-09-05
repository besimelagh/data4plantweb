/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#2ecc71",
          blue: "#3498db",
          dark: "#2c3e50"
        }
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)"
      }
    },
  },
  plugins: [],
}
