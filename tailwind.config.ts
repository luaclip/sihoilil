import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F5F0E8",
        ink: "#1A1A1A",
        sub: "#666666",
        accent: "#8B7355",
      },
      fontFamily: {
        serif: ["Nanum Myeongjo", "serif"],
        sans: ["Noto Sans KR", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
