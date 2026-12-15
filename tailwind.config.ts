import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07080b",
          900: "#0c0e13",
          800: "#13161d",
          700: "#1c212c",
          600: "#2c3342",
        },
        mist: {
          50: "#f5f7fa",
          100: "#e7ebf0",
          300: "#c5cad3",
          400: "#9aa3b2",
          500: "#6d7686",
        },
        signal: {
          DEFAULT: "#8dffc1",
          dim: "#123226",
        },
        warn: "#f0c27a",
        danger: "#ff8d7e",
        info: "#9ecbff",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        frame: "0 0 0 1px rgba(255,255,255,0.06), 0 24px 48px rgba(0,0,0,0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
