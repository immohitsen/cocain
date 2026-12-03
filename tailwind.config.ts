import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    // the magic template ships its own classes
    "./components/templates/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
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
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Organic Sand/Oat and Terracotta tokens
        sand: {
          50: "#FAF7F4",
          100: "#F4EFEA", // primary sand canvas
          200: "#EAE2D8",
          300: "#DDD2C3",
          400: "#C9BAA5",
          500: "#B09E86",
          600: "#928068",
          700: "#756551",
          800: "#5D5141",
          900: "#494034",
        },
        oat: {
          light: "#FAF7F3",
          DEFAULT: "#F1EBE3",
          dark: "#E5DDD2",
          border: "#D8CEBF",
        },
        terracotta: {
          50: "#FDF6F3",
          100: "#F9EAE4",
          200: "#F3D2C4",
          300: "#EBB39C",
          400: "#DC8966",
          500: "#C85A32", // main terracotta accent
          600: "#B44A24",
          700: "#963A1A",
          800: "#7B3017",
          900: "#652B17",
        },
        ink: {
          DEFAULT: "#1A1816",
          muted: "#5C564F",
          faint: "#8C8378",
          subtle: "#BFB7AC",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        "24": "24px",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Fraunces", "Georgia", "serif"],
        display: ["var(--font-serif)", "Fraunces", "Georgia", "serif"],
        // dashboard / product UI
        ui: ["var(--font-ui)", "ui-sans-serif", "system-ui", "sans-serif"],
        "ui-mono": ["var(--font-ui-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        subtle: "0 1px 2px 0 rgba(26, 24, 22, 0.04)",
        soft: "0 4px 20px -2px rgba(26, 24, 22, 0.05), 0 2px 6px -1px rgba(26, 24, 22, 0.03)",
        elevated: "0 12px 32px -4px rgba(26, 24, 22, 0.08), 0 4px 12px -2px rgba(26, 24, 22, 0.04)",
        terracotta: "0 8px 24px -4px rgba(200, 90, 50, 0.25)",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
};

export default config;
