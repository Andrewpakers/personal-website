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
        // Vice City after dark: night purples lit by a Leonida sunset.
        vc: {
          ink: '#0a0416',
          night: '#120827',
          plum: '#241044',
          violet: '#43157a',
          purple: '#6b2bd9',
          magenta: '#c3218a',
          pink: '#ff4f9a',
          coral: '#ff6f61',
          orange: '#ff9a3c',
          gold: '#ffd166',
          cream: '#fff4e0',
          teal: '#29f0e0',
          cyan: '#36c5ff',
          cash: '#72cc72',
          blood: '#c8102e',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Impact', 'sans-serif'],
        logo: ['var(--font-logo)', 'system-ui', 'sans-serif'],
        ui: ['var(--font-ui)', 'Arial Narrow', 'sans-serif'],
        script: ['var(--font-script)', 'cursive'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        sunset: 'linear-gradient(180deg, #ffd166 0%, #ff9a3c 28%, #ff4f9a 58%, #c3218a 78%, #6b2bd9 100%)',
        'sunset-x': 'linear-gradient(90deg, #ff9a3c 0%, #ff4f9a 45%, #c3218a 75%, #6b2bd9 100%)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      boxShadow: {
        panel: '8px 8px 0 0 #0a0416',
        'panel-pink': '8px 8px 0 0 #ff4f9a',
        'panel-teal': '8px 8px 0 0 #29f0e0',
        neon: '0 0 12px rgba(255, 79, 154, 0.55), 0 0 32px rgba(255, 79, 154, 0.25)',
      },
      animation: {
        fadeInLeft: 'fadeInLeft 0.6s cubic-bezier(.2,.7,.2,1) both',
        fadeInRight: 'fadeInRight 0.6s cubic-bezier(.2,.7,.2,1) both',
        fadeInTop: 'fadeInTop 0.6s cubic-bezier(.2,.7,.2,1) both',
        fadeInBottom: 'fadeInBottom 0.6s cubic-bezier(.2,.7,.2,1) both',
        fadeIn: 'fadeIn 0.6s ease-in-out both',
        starFlash: 'starFlash 0.35s steps(2, jump-none) 6',
        slam: 'slam 0.7s cubic-bezier(.2,1.6,.4,1) both',
        spin: 'spin 1.1s linear infinite',
        drift: 'drift 14s ease-in-out infinite alternate',
        flicker: 'flicker 5s linear infinite',
        wasted: 'wasted 2.4s ease-out both',
      },
      keyframes: {
        fadeInLeft: {
          '0%': { transform: 'translate(-30px)', opacity: '0' },
          '100%': { transform: 'translate(0)', opacity: '1' },
        },
        fadeInRight: {
          '0%': { transform: 'translate(30px)', opacity: '0' },
          '100%': { transform: 'translate(0)', opacity: '1' },
        },
        fadeInTop: {
          '0%': { transform: 'translate(0, 30px)', opacity: '0' },
          '100%': { transform: 'translate(0)', opacity: '1' },
        },
        fadeInBottom: {
          '0%': { transform: 'translate(0, -30px)', opacity: '0' },
          '100%': { transform: 'translate(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        starFlash: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0.15' },
        },
        slam: {
          '0%': { transform: 'scale(1.8)', opacity: '0', filter: 'blur(6px)' },
          '100%': { transform: 'scale(1)', opacity: '1', filter: 'blur(0)' },
        },
        drift: {
          '0%': { transform: 'scale(1.04) translate3d(-1%, 0, 0)' },
          '100%': { transform: 'scale(1.08) translate3d(1%, -1%, 0)' },
        },
        flicker: {
          '0%, 18%, 22%, 25%, 53%, 57%, 100%': { opacity: '1' },
          '20%, 24%, 55%': { opacity: '0.45' },
        },
        dash: {
          to: { strokeDashoffset: '-22' },
        },
        wasted: {
          '0%': { filter: 'grayscale(0) brightness(1)' },
          '100%': { filter: 'grayscale(1) brightness(0.55)' },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
