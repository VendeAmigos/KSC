/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#0057B8',
          white: '#FFFFFF',
          black: '#000000',
          'blue-light': '#E8F4FD',
          'blue-dark': '#003A7A',
          'gray-50': '#FAFBFC',
          'gray-100': '#F4F6F8',
          'gray-200': '#E4E7EB',
          'gray-300': '#D1D5DB',
          'gray-400': '#9CA3AF',
          'gray-500': '#6B7280',
          'gray-600': '#4B5563',
          'gray-700': '#374151',
          'gray-800': '#1F2937',
          'gray-900': '#111827',
        }
      },
      fontFamily: {
        'avenir': ['Avenir Pro', 'Inter', 'sans-serif'],
        'ariana': ['Ariana Pro', 'Inter', 'sans-serif'],
      },
      animation: {
        'infinite-scroll': 'infinite-scroll 25s linear infinite',
        'count-up': 'count-up 2s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'slide-up': 'slide-up 0.8s ease-out',
        'slide-down': 'slide-down 0.8s ease-out',
        'zoom-in': 'zoom-in 0.6s ease-out',
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 4s infinite',
        'gradient': 'gradient 8s ease infinite',
      },
      keyframes: {
        'infinite-scroll': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-100%)' },
        },
        'count-up': {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'slide-up': {
          from: { opacity: 0, transform: 'translateY(50px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        'slide-down': {
          from: { opacity: 0, transform: 'translateY(-50px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        'zoom-in': {
          from: { opacity: 0, transform: 'scale(0.9)' },
          to: { opacity: 1, transform: 'scale(1)' },
        },
        'gradient': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'pattern-dots': 'radial-gradient(circle, rgba(0,87,184,0.1) 1px, transparent 1px)',
        'pattern-grid': 'linear-gradient(rgba(0,87,184,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,87,184,0.05) 1px, transparent 1px)',
      },
      backgroundSize: {
        'pattern': '20px 20px',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0,87,184,0.3)',
        'glow-lg': '0 0 40px rgba(0,87,184,0.4)',
        'inner-lg': 'inset 0 2px 4px 0 rgba(0,87,184,0.1)',
      }
    },
  },
  plugins: [],
}
