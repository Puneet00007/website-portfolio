import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        aura: {
          bg: '#040711',
          neon: '#6ee7ff',
          violet: '#8b5cf6'
        }
      },
      boxShadow: {
        glass: '0 20px 60px rgba(21, 36, 73, 0.45)'
      }
    }
  },
  plugins: []
} satisfies Config;
