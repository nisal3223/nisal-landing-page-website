import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#E6BF70",
        secondary: "#BD8F3C",
        ink: "#FAF6EE",
        body: "#BAB8B2",
        mist: "#151513",
        surface: "#1B1B18",
        line: "#353127",
      },
      fontFamily: { sans: ["var(--font-jakarta)", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;
