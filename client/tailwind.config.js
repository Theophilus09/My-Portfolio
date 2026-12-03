/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      sm: "560px",
      md: "768px",
      bento: "860px",
      lg: "1024px",
      xl: "1280px",
    },
    extend: {
      colors: {
        bg: "#0E1116",
        card: "#171B22",
        "card-hover": "#1E242E",
        border: "#262C36",
        ink: "#F2F4F7",
        muted: "#B6BDC8",
        lime: {
          DEFAULT: "#C6F432",
          hover: "#D4F95B",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      borderRadius: {
        card: "20px",
        media: "12px",
        btn: "10px",
      },
    },
  },
  plugins: [],
};
