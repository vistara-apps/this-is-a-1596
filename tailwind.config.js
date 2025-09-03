/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 36%, 7%)',
        accent: 'hsl(179, 71%, 35%)',
        primary: 'hsl(211, 76%, 48%)',
        surface: 'hsl(210, 36%, 12%)',
        textPrimary: 'hsl(0, 0%, 95%)',
        textSecondary: 'hsl(210, 15%, 70%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 3px 15px hsla(0, 0%, 0%, 0.2)',
      },
    },
  },
  plugins: [],
}