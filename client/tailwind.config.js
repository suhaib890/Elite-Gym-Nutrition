/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#07111f",
        slateGlow: "#11213b",
        sand: "#f3ede5",
        mint: "#8cf4cc",
        coral: "#ff8a63",
        sky: "#6cb7ff",
        lime: "#c8ff66"
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        sans: ["Barlow", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 60px rgba(6, 17, 31, 0.35)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -18px, 0)" }
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(16px, -24px, 0) rotate(8deg)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.08)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        drift: "drift 14s ease-in-out infinite",
        "pulse-glow": "pulseGlow 10s ease-in-out infinite"
      }
    }
  },
  plugins: []
};
