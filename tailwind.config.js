/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: '#F8E8EF',
        rose: '#E8C5D3',
        dusty: '#C987A5',
        plum: '#75445F',
        cream: '#FFF9F5',
        'soft-pink': '#F0D0E0',
        'deep-rose': '#B06080',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'pink-gradient': 'linear-gradient(135deg, #F8E8EF 0%, #FFF9F5 50%, #F8E8EF 100%)',
        'rose-gradient': 'linear-gradient(135deg, #E8C5D3 0%, #F8E8EF 100%)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'sparkle': 'sparkle 1.5s ease-in-out infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        sparkle: {
          '0%, 100%': { opacity: 1, transform: 'scale(1)' },
          '50%': { opacity: 0.5, transform: 'scale(1.2)' },
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: 0.6 },
          '50%': { opacity: 1 },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'pink': '0 4px 20px rgba(201, 135, 165, 0.25)',
        'pink-lg': '0 8px 40px rgba(201, 135, 165, 0.35)',
        'soft': '0 2px 15px rgba(0, 0, 0, 0.06)',
        'card': '0 4px 24px rgba(117, 68, 95, 0.1)',
      },
    },
  },
  plugins: [],
}
