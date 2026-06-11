import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // SOCAR-derived luxury dark palette
        brand: {
          primary:   "#26282B",   // Deep almost-black — page bg, header, footer
          secondary: "#303031",   // Slightly lighter — CTA section bg
          accent:    "#303236",   // Subtle differentiator
          overlay:   "rgba(0,0,0,0.7)", // Navbar bg
        },
        text: {
          primary: "#FFFFFF",
          muted:   "rgba(255,255,255,0.7)",
          faint:   "rgba(255,255,255,0.4)",
        },
      },
      fontFamily: {
        display: ['"Helvetica Now Display"', '"Helvetica Neue"', "Arial", "sans-serif"],
      },
      fontSize: {
        "hero":   ["clamp(2rem, 5vw, 3.5rem)", { lineHeight: "1.1", fontWeight: "900" }],
        "h1":     ["2.25rem", { lineHeight: "1.2", fontWeight: "900" }],
        "h2":     ["2rem",    { lineHeight: "1.2", fontWeight: "300" }],
        "h3":     ["1.75rem", { lineHeight: "1.2", fontWeight: "600" }],
        "h4":     ["1rem",    { lineHeight: "1.2", fontWeight: "600" }],
        "h5":     ["1.1875rem",{ lineHeight: "1.2", fontWeight: "500" }],
        "h6":     ["0.875rem",{ lineHeight: "1.2", fontWeight: "600" }],
        "body-sm":["0.8125rem",{ lineHeight: "1.5", fontWeight: "600" }],
        "nav":    ["0.875rem", { lineHeight: "1",   fontWeight: "500" }],
      },
      spacing: {
        "section-xl":  "120px",
        "section-lg":  "80px",
        "section-md":  "50px",
        "section-sm":  "30px",
      },
      maxWidth: {
        container: "1200px",
      },
      backgroundImage: {
        "noise": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        fadeInUp: {
          "0%":   { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideRight: {
          "0%":   { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(0)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up":    "fadeInUp 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards",
        "fade-in":    "fadeIn 0.6s ease forwards",
        "slide-right":"slideRight 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
