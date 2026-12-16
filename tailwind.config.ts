import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#1B4D46",
          dark: "#143B35",
          deep: "#0E2925",
          soft: "#25645B",
          tint: "#E7F0EE",
        },
        accent: {
          DEFAULT: "#E59412",
          hover: "#CC800A",
          text: "#9E6000",
          soft: "#FEF4E3",
        },
        canvas: "#FAF8F4",
        surface: "#F2EFE8",
        line: "#E4DFD5",
        ink: {
          DEFAULT: "#182423",
          muted: "#536361",
          subtle: "#738380",
        },
      },
      fontFamily: {
        display: [
          "'Plus Jakarta Sans'",
          "'Inter'",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
        sans: ["'Inter'", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "sans-serif"],
        serif: ["'Playfair Display'", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
