import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Fraunces'", "'Noto Serif SC'", "ui-serif", "serif"],
        body: ["'Inter'", "'Noto Sans SC'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      colors: {
        cosmos: {
          50:  "#f6f1e2",
          100: "#e8e0c4",
          200: "#bcb38e",
          300: "#8c8366",
          400: "#5d5644",
          500: "#3a352a",
          600: "#26231b",
          700: "#16140f",
          800: "#0c0b08",
          900: "#070605",
          950: "#050405",
        },
        pillar: {
          energy: "#fbbf24",     // solar yellow
          info:   "#3b82f6",     // electric blue
          spacetime: "#a855f7",  // nebula purple
          matter: "#10b981",     // jade
          biology: "#f43f5e",    // bio-rose
        },
        gold: {
          50:  "#fdf6df",
          200: "#f5e9c8",
          400: "#d4b85a",
          500: "#b6963b",
        },
      },
      backgroundImage: {
        "starfield": "radial-gradient(rgba(255,255,255,.07) 1px, transparent 1.4px)",
      },
      animation: {
        twinkle: "twinkle 6s ease-in-out infinite",
        orbit: "orbit 60s linear infinite",
        drift: "drift 60s linear infinite",
      },
      keyframes: {
        twinkle: { "0%,100%": { opacity: "0.5" }, "50%": { opacity: "1" } },
        orbit: { from: { transform: "rotate(0)" }, to: { transform: "rotate(360deg)" } },
        drift: { from: { backgroundPosition: "0 0" }, to: { backgroundPosition: "200px 200px" } },
      },
    },
  },
  plugins: [],
};
export default config;
