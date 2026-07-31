/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#16302B',
          light: '#204039',
          dark: '#0E1F1B',
        },
        paper: {
          DEFAULT: '#F1F0EC',
          raised: '#FAFAF7',
        },
        brass: {
          DEFAULT: '#B98A3E',
          soft: '#E8DCC3',
          dark: '#8C6A2E',
        },
        line: '#D9D5C9',
        muted: '#6B6558',
        brick: {
          DEFAULT: '#A23E2E',
          soft: '#F1E0DB',
        },
        pine: {
          DEFAULT: '#3E7A4F',
          soft: '#DFEBE1',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(22, 48, 43, 0.06), 0 8px 24px rgba(22, 48, 43, 0.08)',
        pop: '0 12px 40px rgba(22, 48, 43, 0.22)',
      },
      borderRadius: {
        sm2: '4px',
      },
      keyframes: {
        'slide-up': {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'toast-in': {
          '0%': { transform: 'translateY(12px) scale(0.98)', opacity: '0' },
          '100%': { transform: 'translateY(0) scale(1)', opacity: '1' },
        },
      },
      animation: {
        'slide-up': 'slide-up 0.22s ease-out',
        'fade-in': 'fade-in 0.18s ease-out',
        'toast-in': 'toast-in 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
