/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './*.html',
    './js/*.js'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0F52BA',    // Deep blue
        secondary: '#FF8C42',  // Sunset orange
        accent: '#2EC4B6',     // Teal
        'primary-dark': '#0a3d8a',
        'secondary-dark': '#e67a30',
        'accent-dark': '#25a99e',
      },
      fontFamily: {
        sans: ['Open Sans', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
      height: {
        '128': '32rem',
      },
      zIndex: {
        '-10': '-10',
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-in-out',
        'slide-in-right': 'slideInFromRight 0.5s ease-in-out',
        'slide-in-left': 'slideInFromLeft 0.5s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInFromRight: {
          '0%': { transform: 'translateX(50px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInFromLeft: {
          '0%': { transform: 'translateX(-50px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    // Add Tailwind plugins here if needed
    // require('@tailwindcss/forms'),
  ],
}