import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#000000",
        ink: "#07070d",
        volt: "#2f8cff",
        plasma: "#8b5cf6",
      },
      fontFamily: { sans: ["var(--font-sora)", "system-ui", "sans-serif"] },
      backgroundImage: {
        "volt-plasma": "linear-gradient(120deg,#2f8cff 0%,#8b5cf6 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
