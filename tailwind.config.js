/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: { DEFAULT: '#F4EFE6', 2: '#EAE2D3' },
        ink: { DEFAULT: '#16130F', soft: '#3B352D', mute: '#6F665A' },
        brand: { DEFAULT: '#D23A26', dark: '#B12E1C', soft: '#F6D9D2', deep: '#16130F' },
        gold: { DEFAULT: '#F2B705', soft: '#FBE7A6' },
      },
      fontFamily: {
        sans: ['Geist', '"Geist Respaldo A"', '"Geist Respaldo B"', 'system-ui', 'sans-serif'],
        display: ['Archivo', '"Archivo Respaldo A"', '"Archivo Respaldo B"', 'Geist', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        float: '0 1px 3px rgba(22,19,15,.10)',
        lift: '0 1px 2px rgba(22,19,15,.06), 0 12px 28px -16px rgba(22,19,15,.35)',
      },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
}
