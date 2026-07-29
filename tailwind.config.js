/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#B3261E',
        'primary-dark': '#7A1B16',
        accent: '#E4A11B',
        'accent-light': '#F6D785',
        bg: '#FFF8ED',
        surface: '#FFFFFF',
        text: '#2B1B12',
        'text-muted': '#6B5B4F',
        whatsapp: '#25D366',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '20px',
      },
      boxShadow: {
        card: '0 4px 16px rgba(43,27,18,0.08)',
        float: '0 6px 20px rgba(0,0,0,0.15)',
      },
      spacing: {
        18: '4.5rem',
      },
    },
  },
  plugins: [],
}
