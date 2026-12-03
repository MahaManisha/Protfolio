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
        background: '#080808',
        obsidian: '#080808',
        obsidianPlum: '#110D10',
        cardSurface: '#171217',
        elevatedSurface: '#21151B',
        deepBurgundy: '#381322',
        primaryBurgundy: '#70243F',
        wineAccent: '#8F3555',
        dustyRose: '#B76E79',
        champagne: '#E8DCE0',
        primaryText: '#F5F1F2',
        secondaryText: '#A99DA2',
        borderPlum: '#392630',
        surface: '#171217',
        card: '#171217',
        muted: '#A99DA2',
      },
      fontFamily: {
        editorial: ['"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        sans: ['Inter', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        heading: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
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
        'burgundy-glow': '0 0 28px rgba(112, 36, 63, 0.42)',
        'burgundy-glow-lg': '0 0 48px rgba(143, 53, 85, 0.48)',
        'burgundy-specular': 'inset 0 1px 1px 0 rgba(232, 220, 224, 0.16), 0 0 30px rgba(112, 36, 63, 0.30)',
        'glass-card': '0 16px 38px rgba(0, 0, 0, 0.65), inset 0 1px 1px rgba(232, 220, 224, 0.08)',
        'glass-hover': '0 26px 54px rgba(0, 0, 0, 0.80), 0 0 32px rgba(112, 36, 63, 0.28), inset 0 1px 1px rgba(232, 220, 224, 0.18)',
      },
    },
  },
  plugins: [],
}
