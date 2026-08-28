import type { Config } from "tailwindcss"

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-geist)", "'SF Pro', -apple-system, BlinkMacSystemFont", "sans-serif"],
        serif: ["var(--font-geist)", "'SF Pro', -apple-system, BlinkMacSystemFont", "sans-serif"],
        mono: ["var(--font-geist)", "monospace"],
      },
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
        // Apple system colors
        'apple': {
          // Base UI colors
          'blue': '#007AFF',
          'indigo': '#5856D6',
          'purple': '#AF52DE',
          'pink': '#FF2D55',
          'red': '#FF3B30',
          'orange': '#FF9500',
          'yellow': '#FFCC00',
          'green': '#34C759',
          'teal': '#5AC8FA',
          'cyan': '#32ADE6',
          
          // Gray shades
          'gray': '#8E8E93',
          'gray2': '#AEAEB2',
          'gray3': '#C7C7CC',
          'gray4': '#D1D1D6',
          'gray5': '#E5E5EA',
          'gray6': '#F2F2F7',
          
          // Dark mode variants
          'dark-blue': '#0A84FF',
          'dark-indigo': '#5E5CE6',
          'dark-purple': '#BF5AF2',
          'dark-pink': '#FF375F',
          'dark-red': '#FF453A',
          'dark-orange': '#FF9F0A',
          'dark-yellow': '#FFD60A',
          'dark-green': '#30D158',
          'dark-teal': '#64D2FF',
          'dark-cyan': '#40C8E0',
          
          // Dark mode gray shades
          'dark-gray': '#8E8E93',
          'dark-gray2': '#636366',
          'dark-gray3': '#48484A',
          'dark-gray4': '#3A3A3C',
          'dark-gray5': '#2C2C2E',
          'dark-gray6': '#1C1C1E',
          
          // System backgrounds
          'bg-light': '#FFFFFF',
          'bg-dark': '#000000',
          'bg-secondary-light': '#F2F2F7',
          'bg-secondary-dark': '#1C1C1E',
          'bg-tertiary-light': '#FFFFFF',
          'bg-tertiary-dark': '#2C2C2E',
          
          // System groupings
          'grouped-bg-light': '#F2F2F7',
          'grouped-bg-dark': '#1C1C1E',
          'grouped-secondary-light': '#FFFFFF',
          'grouped-secondary-dark': '#2C2C2E',
          'grouped-tertiary-light': '#F2F2F7',
          'grouped-tertiary-dark': '#3A3A3C',
          
          // Separators
          'separator-light': 'rgba(60, 60, 67, 0.29)',
          'separator-dark': 'rgba(84, 84, 88, 0.6)',
          'opaque-separator-light': '#C6C6C8',
          'opaque-separator-dark': '#38383A',
        },
        // Cognign colors
        cognign: {
          red: "#FF4500",
          green: "#51DA4C",
          blue: "#0000FF",
          yellow: "#FFF639",
          magenta: "#FF45FF",
          cyan: "#00FFFF",
          orange: "#FE7600",
          violet: "#8A2BE2",
          brown: "#A0522D",
        },
        gray: {
          900: "#000000",
          800: "#393939",
          700: "#747474",
          600: "#A8A8A8",
          500: "#CDCDCD",
          400: "#E5E5E5",
          300: "#E5E5E5",
          200: "#F5F5F5",
          100: "#FAFAFA",
          0: "#FFFFFF",
        },
        chart: {
          1: "var(--chart-1)",
          2: "var(--chart-2)",
          3: "var(--chart-3)",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        'apple-sm': '8px',
        'apple-lg': '10px',
      },
      boxShadow: {
        'apple-sm': '0 2px 6px rgba(0,0,0,0.1)',
        'apple-md': '0 4px 12px rgba(0,0,0,0.15)',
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
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
