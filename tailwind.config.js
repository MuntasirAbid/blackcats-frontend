/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#0A6B4B', dark: '#0A5B40', tint: '#E3F0E9' },
        ink: '#0E2019',
        muted: '#4C5F56',
        line: '#E1E7E3',
        rule: '#D9E1DB',
        edge: '#7D9187',
        mist: '#F4F6F4',
      },
      fontFamily: {
        sans: ["'Hanken Grotesk'", 'sans-serif'],
        serif: ["'Marcellus'", 'serif'],
      },
      maxWidth: { page: '1280px' },
    },
  },
  plugins: [],
}
