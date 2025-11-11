import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f6ff",
          100: "#d9e7ff",
          200: "#b2ceff",
          300: "#83a9ff",
          400: "#557dff",
          500: "#3554f6",
          600: "#253fd4",
          700: "#1f34aa",
          800: "#1e2e85",
          900: "#1b2a6b"
        }
      }
    }
  },
  plugins: []
};

export default config;
