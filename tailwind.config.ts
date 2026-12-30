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
          DEFAULT: "#1B3B2E",
          dark: "#142D23",
          deep: "#0F241C",
          soft: "#2B5242",
          tint: "#EAF0EC",
        },
        accent: {
          DEFAULT: "#A65E37",
          hover: "#8E4D2A",
          text: "#92502D",
          soft: "#F4EBE4",
          light: "#E6B88A",
        },
        canvas: "#FAF7F0",
        surface: "#F2EDE3",
        line: "#DFD7C7",
        ink: {
          DEFAULT: "#1B2621",
          muted: "#505C56",
          subtle: "#737F78",
        },
      },
      fontFamily: {
        display: [
          "'Cormorant Garamond'",
          "'Playfair Display'",
          "Georgia",
          "serif",
        ],
        serif: [
          "'Cormorant Garamond'",
          "'Playfair Display'",
          "Georgia",
          "serif",
        ],
        sans: [
          "'Inter'",
          "-apple-system",
          "BlinkMacSystemFont",
          "'Segoe UI'",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
