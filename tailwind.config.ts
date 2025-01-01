import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#7089EF",
        secondary: "#2A4C9B",
      },
      textColor: {
        primary: "white",
        secondary: "black",
        // accent: "#686AEA",
      },
    },
  },

  plugins: [require("@tailwindcss/aspect-ratio")],
} satisfies Config;
