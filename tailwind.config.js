/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Goa Government colour palette
        gov: {
          // Primary: Deep navy from Goa govt portal
          navy:    '#003087',
          'navy-dark': '#001f5c',
          'navy-light': '#1a4db0',
          // Accent: Saffron/Orange from Goa state identity
          saffron: '#E8681A',
          'saffron-light': '#F0874A',
          'saffron-dark':  '#C4520E',
          // Teal / secondary action
          teal:    '#0D8A73',
          'teal-light': '#15B397',
          // Surfaces
          'bg':      '#F4F6FA',
          'surface': '#FFFFFF',
          'border':  '#DDE3EF',
          // Status colours
          'status-pending':  '#E6A817',
          'status-progress': '#1A6DB0',
          'status-approved': '#1A8A4A',
          'status-rejected': '#CC2E2E',
          'status-deficient':'#9B4E00',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgb(0 48 135 / 0.08), 0 1px 2px -1px rgb(0 48 135 / 0.06)',
        'card-hover': '0 4px 12px 0 rgb(0 48 135 / 0.12), 0 2px 6px -2px rgb(0 48 135 / 0.08)',
        'sidebar': '2px 0 12px 0 rgb(0 48 135 / 0.10)',
      },
    },
  },
  plugins: [],
}
