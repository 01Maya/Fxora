import type { Config } from "tailwindcss";

const v = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;
const hsl = (value: string) => `hsl(${value} / <alpha-value>)`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    screens: {
      xs: "420px",
      sm: "640px",
      md: "768px",
      lg: "961px",
      xl: "1280px",
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      colors: {
        background: v("background"),
        foreground: v("foreground"),
        card: { DEFAULT: v("card"), foreground: v("card-foreground") },
        popover: { DEFAULT: v("popover"), foreground: v("popover-foreground") },
        primary: { DEFAULT: v("primary"), foreground: v("primary-foreground") },
        secondary: { DEFAULT: v("secondary"), foreground: v("secondary-foreground") },
        muted: { DEFAULT: v("muted"), foreground: v("muted-foreground") },
        accent: { DEFAULT: v("accent"), foreground: v("accent-foreground") },
        destructive: { DEFAULT: v("destructive"), foreground: v("destructive-foreground") },
        border: v("border"),
        input: v("input"),
        ring: v("ring"),
        // FXORA brand tokens
        teal2: hsl("176 44% 22%"),
        mint: hsl("107 37% 90%"),
        mint2: hsl("109 34% 85%"),
        soft: hsl("90 13% 97%"),
        ink: v("foreground"),
        mut: v("muted-foreground"),
        line: v("border"),
      },
      keyframes: {
        float: { "50%": { transform: "translateY(-6px)" } },
        marquee: { to: { transform: "translateX(-50%)" } },
        dot: { "50%": { transform: "scale(1.6)", opacity: "0.4" } },
        kb: { from: { transform: "scale(1.12)" } },
        popf: { "30%": { transform: "scale(1.07)", boxShadow: "0 0 0 6px rgba(39,95,91,.18)" } },
        pls: { "40%": { transform: "scale(1.4)" } },
        wig: { "25%": { transform: "rotate(-18deg)" }, "75%": { transform: "rotate(18deg)" } },
        bnc: { "40%": { transform: "translateY(-6px)" } },
        pmi: { from: { transform: "scale(0) rotate(-90deg)" } },
        pmf: { "50%": { transform: "translateY(-6px)" } },
        pwi: { from: { opacity: "0", letterSpacing: "0.8em" } },
        pbl: { from: { width: "0" } },
        pop: { from: { opacity: "0", scale: "0.9" } },
        "fade-in": { from: { opacity: "0" } },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        dot: "dot 2s ease-in-out infinite",
        kb: "kb 1.6s cubic-bezier(.2,.8,.2,1) both",
        popf: "popf .7s",
        pls: "pls .7s",
        wig: "wig .6s",
        bnc: "bnc .6s",
        pmi: "pmi 1s cubic-bezier(.2,.9,.3,1.3) both, pmf 2s ease-in-out 1s infinite",
        pwi: "pwi 1s .3s both",
        pbl: "pbl .65s ease-out forwards",
        pop: "pop .35s cubic-bezier(.2,.9,.3,1.2)",
        "fade-in": "fade-in .25s ease-out",
        "accordion-down": "accordion-down .3s ease-out",
        "accordion-up": "accordion-up .3s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
