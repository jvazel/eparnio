/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        eparnio: {
          bg: '#F6F7FB',
          surface: '#FFFFFF',
          violet: '#7C3AED',
          avatar: '#8B3DFF',
          blue: '#1D7DFA',
          info: '#3B82F6',
          green: '#22C55E',
          success: '#10B981',
          warning: '#F59E0B',
          danger: '#EF4444',
          track: '#E5E7EB'
        }
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif']
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(15, 23, 42, 0.05)'
      }
    }
  },
  plugins: []
};
