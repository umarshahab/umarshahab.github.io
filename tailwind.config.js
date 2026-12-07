/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#101114',
        charcoal: '#18191E',
        slatecard: '#202126',
        ivory: '#E8E6E1',
        stone: '#A5A5A5',
        gold: '#D6A66B',
        hairline: 'rgba(255, 255, 255, 0.10)',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['Inter', 'Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        editorial: '0.18em',
        widest2: '0.24em',
      },
      maxWidth: {
        editorial: '1240px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
