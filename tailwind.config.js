/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a"
        },
        accent: {
          400: "#34d399",
          500: "#10b981",
          600: "#059669"
        }
      },
      boxShadow: {
        soft: "0 12px 30px rgba(2,8,23,0.08)",
        lift: "0 18px 50px rgba(2,8,23,0.12)"
      },
      backgroundImage: {
        'hero-pattern': "radial-gradient(60% 80% at 50% 0%, rgba(59,130,246,.25), rgba(255,255,255,0))"
      }
    }
  },
  plugins: []
}
