/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          950: '#030408',
          900: '#05060D',
          800: '#0A1020',
          700: '#111A33',
          600: '#1B264A',
        },
        electric: '#4388FF',
        violet: {
          DEFAULT: '#8A5CFF',
          glow: '#A37FFF',
        },
        silver: {
          light: '#F0F4FC',
          DEFAULT: '#DCE5F5',
          dark: '#9BB0D3',
        },
        gold: {
          DEFAULT: '#E9C477',
          light: '#F5DB99',
          dark: '#C89F48',
        },
        neon: {
          cyan: '#00F0FF',
          magenta: '#FF007F',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        sora: ['Sora', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite alternate',
        'shimmer': 'shimmer 2.5s infinite linear',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glow: {
          '0%': { filter: 'drop-shadow(0 0 15px rgba(67, 136, 255, 0.4))' },
          '100%': { filter: 'drop-shadow(0 0 30px rgba(138, 92, 255, 0.8))' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      },
      backgroundImage: {
        'cosmic-gradient': 'radial-gradient(ellipse at 50% -20%, rgba(67, 136, 255, 0.25), transparent 70%), radial-gradient(ellipse at 80% 80%, rgba(138, 92, 255, 0.18), transparent 60%)',
        'gold-shimmer': 'linear-gradient(90deg, #C89F48 0%, #F5DB99 50%, #C89F48 100%)',
      }
    },
  },
  plugins: [],
}

