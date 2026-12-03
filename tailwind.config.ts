import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17151D",
        violet: "#7957F5",
        canvas: "#F7F6FA",
      },
      boxShadow: {
        soft: "0 18px 55px rgba(31, 25, 55, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;