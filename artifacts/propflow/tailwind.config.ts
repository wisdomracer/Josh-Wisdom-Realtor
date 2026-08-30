import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}", "./src/lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        charcoal: "#171717",
        bone: "#f8f6f1",
        ivory: "#f5f1e9",
        bronze: "#76571e",
        gold: "#b89246",
        "gold-dark": "#80601b",
        "gold-soft": "#e8d8b6"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Georgia", "Times New Roman", "ui-serif", "serif"]
      },
      boxShadow: {
        luxury: "0 28px 80px rgba(0, 0, 0, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
