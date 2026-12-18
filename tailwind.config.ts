import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#04050a',
          900: '#070912',
          800: '#0c1020',
          700: '#131a30',
        },
        electric: {
          DEFAULT: '#3b82ff',
          light: '#7cb0ff',
          deep: '#1d4ed8',
        },
        violetneon: {
          DEFAULT: '#8b5cf6',
          light: '#c4a5ff',
          deep: '#5b21b6',
        },
        silver: {
          DEFAULT: '#d7dce6',
          bright: '#f4f6fb',
          dim: '#9aa3b5',
        },
      },
      fontFamily: {
        sans: ['Vazirmatn Variable', 'Vazirmatn', 'Tahoma', 'sans-serif'],
        latin: ['Sora Variable', 'Sora', 'Vazirmatn Variable', 'sans-serif'],
        script: ['Great Vibes', 'cursive'],
      },
      boxShadow: {
        'glow-blue': '0 0 40px -8px rgba(59, 130, 255, 0.55)',
        'glow-violet': '0 0 50px -10px rgba(139, 92, 246, 0.55)',
        'card': '0 24px 70px -30px rgba(0, 0, 0, 0.9)',
      },
      backgroundImage: {
        'chrome-text':
          'linear-gradient(180deg, #ffffff 0%, #dfe5ef 24%, #8b95a8 48%, #f6f8fc 62%, #aab3c5 82%, #e8edf6 100%)',
      },
      keyframes: {
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '100%': { transform: 'scale(1.7)', opacity: '0' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'spin-slow': 'spin-slow 18s linear infinite',
        shimmer: 'shimmer 4.5s linear infinite',
        'pulse-ring': 'pulse-ring 2.4s ease-out infinite',
        floaty: 'floaty 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
