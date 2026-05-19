/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#14b8a6',
      },
      animation: {
        'float': 'float 5s ease-in-out infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'float-slower': 'floatSlower 7s ease-in-out infinite 0.5s',
        'float-slowest': 'floatSlowest 4.5s ease-in-out infinite 1s',
        'float-particle': 'floatParticle 7s ease-in-out infinite',
        'float-particle-delay': 'floatParticleDelay 8s ease-in-out infinite 1s',
        'float-particle-slow': 'floatParticleSlow 9s ease-in-out infinite 2s',
        'bounce-gentle': 'bounceGentle 3s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
        'flicker-fire': 'flickerFire 0.4s ease-in-out infinite alternate',
        'progress': 'progress 2s ease-out forwards',
        'grow': 'grow 1.5s ease-out forwards',
        'fade-up': 'fadeUp 0.6s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '33%': { transform: 'translateY(-14px) rotate(4deg)' },
          '66%': { transform: 'translateY(-7px) rotate(-2deg)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(6deg)' },
        },
        floatSlower: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-16px) rotate(-4deg)' },
        },
        floatSlowest: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        floatParticle: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)', opacity: '0.3' },
          '25%': { transform: 'translateY(-22px) rotate(12deg)', opacity: '0.5' },
          '75%': { transform: 'translateY(-12px) rotate(-8deg)', opacity: '0.4' },
        },
        floatParticleDelay: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)', opacity: '0.25' },
          '33%': { transform: 'translateY(-18px) rotate(-12deg)', opacity: '0.4' },
          '66%': { transform: 'translateY(-28px) rotate(6deg)', opacity: '0.35' },
        },
        floatParticleSlow: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)', opacity: '0.3' },
          '50%': { transform: 'translateY(-32px) rotate(-10deg)', opacity: '0.5' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-10px) scale(1.02)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.1)' },
        },
        flickerFire: {
          '0%': { transform: 'scale(1) rotate(-3deg)', filter: 'brightness(1)' },
          '25%': { transform: 'scale(1.06) rotate(2deg)', filter: 'brightness(1.1)' },
          '50%': { transform: 'scale(1.03) rotate(-1deg)', filter: 'brightness(0.95)' },
          '75%': { transform: 'scale(1.08) rotate(3deg)', filter: 'brightness(1.05)' },
          '100%': { transform: 'scale(1) rotate(-3deg)', filter: 'brightness(1)' },
        },
        progress: {
          '0%': { width: '0%' },
          '20%': { width: '35%' },
          '50%': { width: '65%' },
          '80%': { width: '88%' },
          '100%': { width: '100%' },
        },
        grow: {
          '0%': { width: '0%' },
          '100%': { width: '75%' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
