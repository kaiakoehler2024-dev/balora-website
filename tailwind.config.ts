import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        // Bone — primary page background (named "coconut", not "base": Tailwind's
        // core font-size scale already owns the "base" key, and text-base would silently
        // collide with it)
        coconut: "#EDE3D6",
        // Tan — section backgrounds, cards, alternating strips
        surface: "#CFBB99",
        // Kombu Green — primary text, headlines, nav
        ink: "#354024",
        // Kombu Green, warmed toward tan — secondary/body text, muted labels
        "ink-soft": "#54593B",
        // Moss Green, darkened ~18% for AA contrast — solid-fill buttons, links, icons.
        // Raw Moss Green (#889063) can't clear 4.5:1 against either coconut or ink text at
        // any size, so this is the darkest lightness step that still reads as the same hue.
        accent: "#555A3E",
        // Moss Green tinted toward bone — hover backgrounds, badge fills, subtle highlights
        "accent-soft": "#BAB19C",
        // Café Noir — sparingly, scarcity/urgency accents only (cap: one per screen)
        clay: "#4C3D19",
        // Tan blended toward bone — borders, dividers, input outlines
        line: "#D9C8AC",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        // Accent-only serif italic — one emphasized word per headline, never body copy.
        accent: ["var(--font-accent)", "Georgia", "serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
