/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#F4F5F3',
        surface: '#FFFFFF',
        subtle: '#EAEBE7',
        ink: '#161815',
        muted: '#7B7F78',
        lime: '#A4F02B',
        limeBright: '#B8F94D',
        obsidian: '#1C1E1B',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.03em',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      boxShadow: {
        soft: '0 12px 40px -12px rgba(22, 24, 21, 0.08)',
        card: '0 20px 50px -20px rgba(22, 24, 21, 0.10)',
      },
    },
  },
  plugins: [],
}
