/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        bangers: ['Bangers', 'cursive'],
        rajdhani: ['Rajdhani', 'sans-serif'],
        orbitron: ['Orbitron', 'sans-serif'],
      },
      colors: {
        db: {
          orange: '#FF6B00',
          'orange-light': '#FF8C00',
          'orange-dark': '#CC5500',
          gold: '#FFD700',
          'gold-light': '#FFE44D',
          blue: '#1A3A5C',
          'blue-dark': '#0D1F33',
          'blue-darker': '#060E1A',
          red: '#CC0000',
          'red-bright': '#FF0000',
          gray: '#1C1C2E',
          'gray-light': '#2A2A40',
        },
      },
      backgroundImage: {
        'ki-gradient': 'radial-gradient(ellipse at center, #FF8C00 0%, #FF6B00 40%, transparent 70%)',
        'card-gradient': 'linear-gradient(135deg, #1C1C2E 0%, #0D1F33 100%)',
        'hero-gradient': 'linear-gradient(180deg, #060E1A 0%, #0D1F33 50%, #1A3A5C 100%)',
        'orange-glow': 'radial-gradient(ellipse, rgba(255,107,0,0.3) 0%, transparent 70%)',
      },
      boxShadow: {
        ki: '0 0 20px rgba(255, 107, 0, 0.6), 0 0 40px rgba(255, 107, 0, 0.3)',
        'ki-sm': '0 0 10px rgba(255, 107, 0, 0.5)',
        'ki-lg': '0 0 30px rgba(255, 107, 0, 0.8), 0 0 60px rgba(255, 107, 0, 0.4)',
        gold: '0 0 20px rgba(255, 215, 0, 0.6), 0 0 40px rgba(255, 215, 0, 0.3)',
      },
      animation: {
        'pulse-ki': 'pulseKi 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        pulseKi: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(255,107,0,0.4), 0 0 20px rgba(255,107,0,0.2)' },
          '50%': { boxShadow: '0 0 25px rgba(255,107,0,0.8), 0 0 50px rgba(255,107,0,0.5)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
