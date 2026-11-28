/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bauet: {
          green: '#174C3C',
          'green-deep': '#0F3529',
          gold: '#C5A052',
          'gold-light': '#D9BA76',
          navy: '#193B55',
          'navy-deep': '#10283B',
          ivory: '#F5F7F3',
          sage: '#E5EDE7',
          charcoal: '#26332D',
          muted: '#55645D',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        editorial: ['"Lora"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      maxWidth: {
        editorial: '1320px',
      },
    },
  },
  plugins: [],
};
