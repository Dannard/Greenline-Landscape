import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        moss: "#365B43",
        sage: "#A9BFA0",
        bark: "#2A2A1E",
        sand: "#ECE7DA",
        fern: "#4D7C59"
      },
      fontFamily: {
        heading: ["'Fraunces'", "Georgia", "serif"],
        body: ["'Manrope'", "'Segoe UI'", "sans-serif"]
      },
      boxShadow: {
        soft: "0 10px 35px rgba(27, 41, 32, 0.15)"
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        rise: "rise 0.6s ease-out forwards"
      }
    }
  },
  plugins: []
};

export default config;
