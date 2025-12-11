module.exports = {
  content: ['./src/**/*.{astro,html,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        neon: {
          50: '#f8fff9',
          100: '#e6fff3',
          500: '#00f5d4',
        },
        anime: {
          pink: '#ff6ec7',
          purple: '#7c3aed',
          cyan: '#00f5d4'
        },
      },
      fontFamily: {
        display: ['"Press Start 2P"', 'ui-sans-serif', 'system-ui'],
        sans: ['Unbounded', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
};
