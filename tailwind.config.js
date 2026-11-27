/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#141B2D',
        midnightNavy: '#101525',
        deepInk: '#141B2D',
        navyPrimary: '#141B2D',
        navySecondary: '#101525',
        navyElevated: '#1A233A',
        surface: '#1A233A',
        card: '#161F33',
        pearlWhite: '#F4F1EA',
        electricCoral: '#FF634E',
        coralHighlight: '#FF9A80',
        warmHighlight: '#FF9A80',
        mutedText: '#A8B0BF',
        primaryText: '#F4F1EA',
        secondaryText: '#A8B0BF',
        coral: '#FF634E',
        pearl: '#F4F1EA',
        muted: '#A8B0BF',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        heading: ['"Playfair Display"', 'serif'],
      },
      animation: {
        'marquee-left': 'marqueeLeft 30s linear infinite',
        'marquee-right': 'marqueeRight 30s linear infinite',
        'orbit-spin': 'orbitSpin 45s linear infinite',
        'orbit-spin-reverse': 'orbitSpinReverse 35s linear infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
        'ribbon-flow': 'ribbonFlow 12s ease-in-out infinite',
        'platform-glow': 'platformGlow 6s ease-in-out infinite',
      },
      keyframes: {
        marqueeLeft: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeRight: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        orbitSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        orbitSpinReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(0.98)' },
          '50%': { opacity: '0.7', transform: 'scale(1.02)' },
        },
        ribbonFlow: {
          '0%, 100%': { transform: 'translateY(0) scale(1) rotate(0deg)', opacity: '0.5' },
          '50%': { transform: 'translateY(-15px) scale(1.04) rotate(1.5deg)', opacity: '0.85' },
        },
        platformGlow: {
          '0%, 100%': { opacity: '0.5', transform: 'scale(0.97)' },
          '50%': { opacity: '0.9', transform: 'scale(1.03)' },
        },
      },
      boxShadow: {
        'coral-glow': '0 0 25px rgba(255, 99, 78, 0.35)',
        'coral-glow-lg': '0 0 45px rgba(255, 99, 78, 0.45)',
        'coral-specular': 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.22), 0 0 30px rgba(255, 99, 78, 0.25)',
        'glass-card': '0 15px 35px rgba(0, 0, 0, 0.55), inset 0 1px 1px rgba(255, 255, 255, 0.12)',
        'glass-hover': '0 25px 50px rgba(0, 0, 0, 0.75), 0 0 30px rgba(255, 99, 78, 0.22), inset 0 1px 1px rgba(255, 255, 255, 0.25)',
      },
    },
  },
  plugins: [],
}