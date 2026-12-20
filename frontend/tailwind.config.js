/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#EEF3F9',
          100: '#D8E3F1',
          200: '#B5CAE3',
          300: '#84A6CF',
          400: '#517EB5',
          500: '#2D5994',
          600: '#1D4478',
          700: '#12315A',
          800: '#0E2647',
          900: '#091A33',
          DEFAULT: '#12315A',
        },
        saffron: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#F28C28',
          600: '#D97214',
          700: '#B4560E',
          DEFAULT: '#F28C28',
        },
        brand: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#10B981',
          600: '#16845B',
          700: '#16845B',
          800: '#116948',
          900: '#0D5238',
          950: '#063322',
          DEFAULT: '#16845B',
        },
        surface: '#F5F7FA',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(18, 49, 90, 0.06), 0 6px 20px rgba(18, 49, 90, 0.04)',
        'card-hover': '0 10px 30px rgba(18, 49, 90, 0.10)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.45s ease-out both',
      },
    },
  },
  plugins: [],
};
