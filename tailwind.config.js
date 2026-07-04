/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B0710",
        "ink-soft": "#150C22",
        paper: "#F7F4FC",
        "paper-soft": "#EDE7F8",
        violet: {
          DEFAULT: "#AD50EB",
          light: "#C084FC",
          dark: "#7C2FB5",
        },
        cyan: {
          DEFAULT: "#4FD8C8",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 50% 0%, rgba(173,80,235,0.25), transparent 60%)",
      },
      keyframes: {
        "slide-fade-up": {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: 0.6 },
          "50%": { opacity: 1 },
        },
      },
      animation: {
        "slide-fade-up": "slide-fade-up 0.8s ease-in-out",
        "pulse-slow": "pulse-slow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
