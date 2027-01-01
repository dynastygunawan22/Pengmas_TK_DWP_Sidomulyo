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
        // Palet Semi-Formal Ramah Anak & Orang Tua (Warm Sage Green + Cream + Sunshine)
        leaf: {
          DEFAULT: "#4B7F52",
          hover: "#3D6A43",
          dark: "#2E5233",
          soft: "#EBF3E6",
          mist: "#F4F7EE",
          blob: "#DCE8D5",
        },
        sun: {
          DEFAULT: "#F4B942",
          hover: "#DF9E22",
          text: "#A66E08",
          soft: "#FEF7E4",
        },
        skyaccent: {
          DEFAULT: "#3B8AC4",
          soft: "#EAF4FC",
        },
        coral: {
          DEFAULT: "#E56B6B",
          soft: "#FDEEEE",
        },
        cream: "#FAFBF8",
        line: "#E4EBE1",
        ink: {
          DEFAULT: "#1F302B",
          muted: "#576962",
          subtle: "#788881",
        },
        // Alias kompatibilitas bila ada referensi lama
        navy: {
          DEFAULT: "#2E5233",
          dark: "#1F302B",
          deep: "#172621",
        },
        gold: {
          DEFAULT: "#F4B942",
          hover: "#DF9E22",
          text: "#A66E08",
        },
        surface: "#F4F7EE",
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
      },
      boxShadow: {
        soft: "0 4px 20px rgba(31, 48, 43, 0.05)",
        card: "0 2px 12px rgba(31, 48, 43, 0.04)",
      },
    },
  },
  plugins: [],
};

export default config;
