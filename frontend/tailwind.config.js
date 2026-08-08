/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: '#F8FAFC',
        'bg-dark': '#0F172A',
        indigo: {
          DEFAULT: '#4F46E5',
          hover: '#4338CA'
        },
        emerald: '#10B981',
        border: '#E2E8F0',
        'm-violet': '#7C3AED',
        'm-blue': '#3B82F6'
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif']
      },
      backgroundImage: {
        'm-gradient': 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 45%, #3B82F6 100%)'
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,23,42,0.04), 0 8px 24px -8px rgba(15,23,42,0.08)',
        'card-hover': '0 4px 12px rgba(79,70,229,0.12), 0 16px 32px -12px rgba(79,70,229,0.18)'
      }
    }
  },
  plugins: []
}
