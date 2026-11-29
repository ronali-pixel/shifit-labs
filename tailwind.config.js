/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Orbitron"', '"Chakra Petch"', '"Space Grotesk"', 'sans-serif'],
        orbitron: ['"Orbitron"', 'sans-serif'],
        chakra: ['"Chakra Petch"', 'sans-serif'],
        syncopate: ['"Syncopate"', 'sans-serif'],
        syne: ['"Syne"', 'sans-serif'],
        square: ['"Chakra Petch"', '"Orbitron"', 'sans-serif'],
        tech: ['"Rajdhani"', '"Chakra Petch"', 'sans-serif'],
        sans: ['"Manrope"', 'sans-serif'],
      },
      colors: {
        dark: {
          950: '#02040a',
          900: '#050a17',
          850: '#081023',
          800: '#0d1730',
          700: '#142245',
        },
        electric: {
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
        },
        violet: {
          400: '#c084fc',
          500: '#a855f7',
          600: '#8b5cf6',
          700: '#7c3aed',
        },
        cyan: {
          400: '#38bdf8',
          500: '#00f0ff',
        }
      },
      boxShadow: {
        'subtle-glow': '0 0 30px -5px rgba(59, 130, 246, 0.15)',
        'violet-glow': '0 0 30px -5px rgba(139, 92, 246, 0.15)',
        'card-hover': '0 20px 40px -15px rgba(0, 0, 0, 0.7), 0 0 25px rgba(59, 130, 246, 0.15)',
        'neon-cyan': '0 0 35px rgba(0, 240, 255, 0.35)',
        'neon-purple': '0 0 35px rgba(139, 92, 246, 0.4)',
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'pulse-glow': 'glowPulse 4s ease-in-out infinite',
        'gradient-x': 'gradientShift 6s ease infinite',
        'shimmer': 'shimmer 2.5s infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'perspective(1200px) rotateY(-10deg) rotateX(4deg) translateY(0px)' },
          '50%': { transform: 'perspective(1200px) rotateY(-8deg) rotateX(6deg) translateY(-14px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.45', transform: 'scale(0.96)' },
          '50%': { opacity: '0.85', transform: 'scale(1.08)' },
        },
        gradientShift: {
          '0%, 100%': { 'background-size': '200% 200%', 'background-position': 'left center' },
          '50%': { 'background-size': '200% 200%', 'background-position': 'right center' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        }
      }
    },
  },
  plugins: [],
}
