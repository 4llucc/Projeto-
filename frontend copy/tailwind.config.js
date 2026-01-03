/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['IBM Plex Sans', 'sans-serif'],
        heading: ['Manrope', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        discord: {
          blurple: '#5865F2',
          'blurple-hover': '#4752C4',
          pink: '#EB459E',
        },
        background: {
          DEFAULT: '#020617',
          layer1: '#0f172a',
          layer2: '#1e293b',
        },
        accent: {
          cyan: '#00E5FF',
          green: '#10B981',
          red: '#EF4444',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
