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
        // rgb(... / <alpha-value>) is MANDATORY — slash-opacity breaks silently otherwise
        void:     "rgb(6 13 26 / <alpha-value>)",      // #060D1A
        navy:     "rgb(10 22 40 / <alpha-value>)",     // #0A1628
        signal:   "rgb(0 87 255 / <alpha-value>)",     // #0057FF
        cyan:     "rgb(0 194 255 / <alpha-value>)",    // #00C2FF
        burn:     "rgb(255 77 0 / <alpha-value>)",     // #FF4D00
        offwhite: "rgb(245 244 239 / <alpha-value>)",  // #F5F4EF
        graphite: "rgb(90 100 118 / <alpha-value>)",   // muted body text on light
      },
      fontFamily: {
        display: ["var(--font-bebas)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      boxShadow: {
        soft: "0 1px 2px rgb(10 22 40 / 0.05), 0 2px 8px rgb(10 22 40 / 0.05)",
        card: "0 1px 2px rgb(10 22 40 / 0.06), 0 4px 12px rgb(10 22 40 / 0.07), 0 12px 28px rgb(10 22 40 / 0.07)",
        lift: "0 2px 4px rgb(10 22 40 / 0.08), 0 8px 20px rgb(10 22 40 / 0.10), 0 24px 48px rgb(10 22 40 / 0.12)",
        deep: "0 4px 8px rgb(6 13 26 / 0.25), 0 16px 40px rgb(6 13 26 / 0.35), 0 32px 80px rgb(6 13 26 / 0.35)",
        "glow-cyan": "0 0 24px rgb(0 194 255 / 0.35)",
        "glow-burn": "0 0 24px rgb(255 77 0 / 0.30)",
      },
    },
  },
  plugins: [],
};

export default config;
