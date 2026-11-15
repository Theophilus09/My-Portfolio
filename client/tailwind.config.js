/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      nav: "1100px", // Breakpoint for collapsing desktop navigation
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        paper: "var(--bg-paper)",
        canvas: "var(--bg-canvas)",
        "canvas-subtle": "var(--bg-canvas-subtle)",
        ink: "var(--text-ink)",
        muted: "var(--text-muted)",
        dim: "var(--text-dim)",
        hairline: "var(--border-hairline)",
        "hairline-strong": "var(--border-hairline-strong)",
        orange: {
          50: "#FFF5F0",
          100: "#FFE8DC",
          200: "#FFCBB5",
          300: "#FFA888",
          400: "#FF7D4F",
          500: "#FF5A1F", // Safety orange accent
          600: "#E64409",
          700: "#B83303",
          800: "#8F2906",
          900: "#752409",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '-apple-system', 'sans-serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        DEFAULT: "4px",
        sm: "2px",
        md: "6px",
        lg: "8px",
      },
      boxShadow: {
        hairline: "0 0 0 1px var(--border-hairline)",
        "hairline-strong": "0 0 0 1px var(--border-hairline-strong)",
        elevation: "0 2px 8px -2px rgba(20, 17, 15, 0.08)",
        "elevation-dark": "0 2px 8px -2px rgba(0, 0, 0, 0.5)",
      },
      letterSpacing: {
        widest: "0.2em",
        blueprint: "0.15em",
      },
    },
  },
  plugins: [],
}
