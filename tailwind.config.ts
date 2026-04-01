import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        ember: "#ff4d00",
        flame: "#ff7a00",
        mist: "#f5f1ec",
        carbon: "#151515",
      },
      boxShadow: {
        glow: "0 0 40px rgba(255, 87, 34, 0.24)",
        card: "0 24px 80px rgba(0, 0, 0, 0.28)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
      },
      fontFamily: {
        display: ["var(--font-syne)"],
        body: ["var(--font-space-grotesk)"],
      },
      letterSpacing: {
        hero: "-0.06em",
      },
      animation: {
        float: "float 10s ease-in-out infinite",
        pulsegrid: "pulsegrid 12s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        pulsegrid: {
          "0%, 100%": { opacity: "0.32" },
          "50%": { opacity: "0.62" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
