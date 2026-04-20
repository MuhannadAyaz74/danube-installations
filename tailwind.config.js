/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand:    '#1AABF0',
        navy:     '#062138',
        steel:    '#0A3D62',
        ice:      '#F0F6FC',
        signal:   '#E8271F',
        yellow:   '#FFE600',
        charcoal: '#0D1926',
        mist:     '#CBD8E6',
        success:  '#2DC653',
      },
      fontFamily: {
        heading: ['"Barlow Condensed"', 'sans-serif'],
        drama:   ['"Playfair Display"', 'serif'],
        body:    ['"Source Sans 3"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        vienna: '0 4px 32px rgba(6,33,56,0.12)',
        brand:  '0 8px 30px rgba(26,171,240,0.25)',
        red:    '0 8px 30px rgba(232,39,31,0.30)',
      },
    },
  },
  plugins: [],
}
