/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0F2A3D',
          dark: '#091C2A',
          soft: '#193D56',
        },
        terracotta: {
          DEFAULT: '#D95D39',
          hover: '#C14D2B',
          tint: '#FDF1ED',
        },
        teal: {
          DEFAULT: '#1E7F7E',
          ink: '#146362',
          tint: '#E4F2F1',
          border: '#BDDEDD',
        },
        limestone: {
          DEFAULT: '#F6F3EE',
          inset: '#EAE3D9',
        },
        sand: '#DFD8CE',
        muted: '#5B6770',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 42, 61, 0.05), 0 8px 24px rgba(15, 42, 61, 0.06)',
        'card-hover': '0 6px 16px rgba(15, 42, 61, 0.08), 0 18px 38px rgba(15, 42, 61, 0.10)',
        drawer: '0 20px 50px -12px rgba(15, 42, 61, 0.28)',
      },
    },
  },
  plugins: [],
};
