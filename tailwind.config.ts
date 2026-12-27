import type { Config } from "tailwindcss";

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem" }, screens: { "2xl": "1280px" } },
    extend: {
      colors: {
        bg: v("bg"),
        "bg-2": v("bg-2"),
        surface: v("surface"),
        line: v("line"),
        ink: v("ink"),
        muted: v("muted"),
        accent: v("accent"),
        cyan: v("cyan"),
        platinum: v("platinum"),
      },
      fontFamily: {
        sans: ["'Inter Variable'", "system-ui", "sans-serif"],
        display: ["'Playfair Display Variable'", "Georgia", "serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      borderRadius: { "2xl": "12px", "3xl": "16px" },
      keyframes: {
        "border-spin": { to: { "--angle": "360deg" } },
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
        "grid-pan": { to: { backgroundPosition: "0 64px, 64px 0" } },
        dash: { to: { strokeDashoffset: "-40" } },
      },
      animation: {
        "border-spin": "border-spin 6s linear infinite",
        shimmer: "shimmer 6s linear infinite",
        "grid-pan": "grid-pan 12s linear infinite",
        dash: "dash 1.6s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
