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
          900: "#0a0e27",
          800: "#141829",
          700: "#1a1f3a",
        },
        neon: {
          green: "#00ff41",
          blue: "#00d4ff",
        },
        warning: {
          amber: "#fbbf24",
          red: "#dc2626",
        },
        critical: {
          red: "#dc2626",
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
}
