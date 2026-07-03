/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pin: {
          50: '#f2f7f2',
          100: '#e0ece1',
          200: '#c2d9c5',
          300: '#97bd9d',
          400: '#699c72',
          500: '#487f53',
          600: '#356540',
          700: '#2a5134',
          800: '#23412b',
          900: '#1d3624',
          950: '#0f1e14',
        },
        soleil: {
          50: '#fff8eb',
          100: '#ffecc6',
          200: '#ffd688',
          300: '#ffba4a',
          400: '#ff9f1f',
          500: '#f97b06',
          600: '#dd5802',
          700: '#b73a06',
          800: '#942c0c',
          900: '#7a250d',
        },
        creme: '#faf9f6',
      },
      fontFamily: {
        display: ['"Outfit Variable"', 'system-ui', 'sans-serif'],
        body: ['"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        wrap: '72rem',
      },
    },
  },
  plugins: [],
};
