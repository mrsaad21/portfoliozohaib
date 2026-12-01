/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Inter Tight"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#F4F4F2',
        muted: '#A3A3A3',
        line: '#242424',
        tint: '#0A0A0A',
        soft: '#151515',
        accent: '#F28C3D',
        'accent-dark': '#FF9A52',
      },
    },
  },
  plugins: [],
};
