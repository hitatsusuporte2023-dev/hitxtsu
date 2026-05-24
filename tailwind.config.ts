import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#050103",
        panel: "rgba(20,8,13,0.6)",
        neon: "#ff2e55",
        neonSoft: "#ff6b82"
      },
      boxShadow: {
        neon: "0 0 30px rgba(255,46,85,0.35)",
        glass: "0 10px 35px rgba(0,0,0,0.45)"
      },
      backdropBlur: {
        xs: "2px"
      }
    }
  },
  plugins: []
};

export default config;
