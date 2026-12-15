/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#050505',
        foreground: '#F3F1ED',
        card: '#0B0C0E',
        'accent-amber': '#D4A373',
        'accent-forensic': '#34D399',
        'text-muted': '#8A8D93',
        'border-hairline': 'rgba(255, 255, 255, 0.08)',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        body: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Instrument Serif"', 'ui-serif', 'Georgia', 'serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            color: '#F3F1ED',
            a: {
              color: '#D4A373',
              '&:hover': {
                color: '#FFC98E',
              },
            },
          },
        },
      },
    },
    plugins: [],
  },
}
