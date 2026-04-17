import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#6C63FF",
          50: "#F0EEFF",
          100: "#DDD9FF",
          200: "#BBB5FF",
          300: "#9991FF",
          400: "#776DFF",
          500: "#6C63FF",
          600: "#4A3FE6",
          700: "#3530B3",
          800: "#252280",
          900: "#17154D",
        },
        secondary: {
          DEFAULT: "#00C9A7",
          50: "#E6FFF9",
          100: "#B3FFE9",
          200: "#80FFD9",
          300: "#4DFFC9",
          400: "#1AFFB9",
          500: "#00C9A7",
          600: "#00A88C",
          700: "#007D68",
          800: "#005244",
          900: "#002922",
        },
        background: "#F8F9FC",
        surface: "#FFFFFF",
        muted: "#F1F5F9",
        border: "#E2E8F0",
        "text-primary": "#1E293B",
        "text-secondary": "#64748B",
        success: "#10B981",
        warning: "#F59E0B",
        danger: "#EF4444",
        info: "#3B82F6",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.375rem",
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px -1px rgba(0, 0, 0, 0.03)",
        "card-hover": "0 4px 6px -1px rgba(0, 0, 0, 0.06), 0 2px 4px -2px rgba(0, 0, 0, 0.04)",
      },
    },
  },
  plugins: [],
};

export default config;
