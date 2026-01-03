/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './contexts/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    screens: {
      'xs': '475px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00f0ff',
          dark: '#00b8cc',
          light: '#33f3ff',
          // Light mode specific colors
          'light-mode': '#3b82f6', // Blue for light mode
          'light-mode-dark': '#2563eb',
          'light-mode-light': '#60a5fa',
        },
        secondary: '#ff00ff',
        'secondary-light-mode': '#8b5cf6', // Purple for light mode
        accent: '#ff0080',
        // Dark mode colors
        'dark-bg': '#0a0a0f',
        'dark-bg-secondary': '#151520',
        'dark-bg-tertiary': '#1f1f2e',
        // Light mode colors
        'light-bg': '#ffffff',
        'light-bg-secondary': '#f8f9fa',
        'light-bg-tertiary': '#e9ecef',
        // Text colors - dark mode
        'text-primary': '#ffffff',
        'text-secondary': '#b8b8c8',
        'text-muted': '#888898',
        // Text colors - light mode
        'text-primary-light': '#1a1a1a',
        'text-secondary-light': '#4a4a5a',
        'text-muted-light': '#6a6a7a',
      },
      fontFamily: {
        primary: ['var(--font-inter)', 'Inter', 'sans-serif'],
        display: ['var(--font-orbitron)', 'Orbitron', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-1': 'linear-gradient(135deg, #00f0ff 0%, #0080ff 100%)',
        'gradient-2': 'linear-gradient(135deg, #ff00ff 0%, #ff0080 100%)',
        'gradient-3': 'linear-gradient(135deg, #8000ff 0%, #00f0ff 100%)',
        // Light mode gradients
        'gradient-1-light': 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
        'gradient-2-light': 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
        'gradient-3-light': 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
      },
      animation: {
        'float': 'float 20s ease-in-out infinite',
        'bounce-slow': 'bounce 2s infinite',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in-up': 'fadeInUp 1s ease-out',
        'fade-in-up-fast': 'fadeInUp 0.6s ease-out',
        'scroll-wheel': 'scroll 2s infinite',
        'spin-slow': 'spin 20s linear infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'float3D': 'float3D 6s ease-in-out infinite',
        'orbit': 'orbit 8s linear infinite',
        'gridMove': 'gridMove 10s linear infinite',
        'scanline': 'scanline 3s linear infinite',
        'particleFloat': 'particleFloat 3s ease-in-out infinite',
        'ring-pulse': 'ringPulse 3s ease-in-out infinite',
        'wave-animation': 'waveAnimation 8s ease-in-out infinite',
        'particle-rise': 'particleRise 6s ease-in-out infinite',
        'orb-float': 'orbFloat 15s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -30px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scroll: {
          '0%': { opacity: '1', transform: 'translateX(-50%) translateY(0)' },
          '100%': { opacity: '0', transform: 'translateX(-50%) translateY(12px)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        float3D: {
          '0%, 100%': { transform: 'translateY(0) rotateX(5deg) rotateY(-5deg)' },
          '50%': { transform: 'translateY(-15px) rotateX(8deg) rotateY(-8deg)' },
        },
        orbit: {
          'from': { transform: 'rotate(0deg) translateX(180px) rotate(0deg)' },
          'to': { transform: 'rotate(360deg) translateX(180px) rotate(-360deg)' },
        },
        gridMove: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '20px 20px' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        particleFloat: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)', opacity: '0.6' },
          '50%': { transform: 'translate(10px, -10px) scale(1.5)', opacity: '1' },
        },
        ringPulse: {
          '0%, 100%': { 
            opacity: '0.15',
            transform: 'translate(-50%, -50%) scale(1)',
          },
          '50%': { 
            opacity: '0.35',
            transform: 'translate(-50%, -50%) scale(1.05)',
          },
        },
        waveAnimation: {
          '0%, 100%': { 
            transform: 'translateX(0)',
            clipPath: 'polygon(0 100%, 0 60%, 15% 55%, 30% 65%, 45% 50%, 60% 70%, 75% 45%, 90% 60%, 100% 55%, 100% 100%)',
          },
          '50%': { 
            transform: 'translateX(-20px)',
            clipPath: 'polygon(0 100%, 0 55%, 15% 60%, 30% 50%, 45% 65%, 60% 45%, 75% 70%, 90% 50%, 100% 60%, 100% 100%)',
          },
        },
        particleRise: {
          '0%': { 
            transform: 'translateY(0) scale(0)',
            opacity: '0',
          },
          '10%': { 
            opacity: '1',
            transform: 'translateY(-10px) scale(1)',
          },
          '90%': { 
            opacity: '1',
            transform: 'translateY(-180px) scale(1)',
          },
          '100%': { 
            transform: 'translateY(-200px) scale(0)',
            opacity: '0',
          },
        },
        orbFloat: {
          '0%, 100%': { 
            transform: 'translateY(50%) translateX(0) scale(1)',
            opacity: '0.15',
          },
          '33%': { 
            transform: 'translateY(40%) translateX(15px) scale(1.1)',
            opacity: '0.25',
          },
          '66%': { 
            transform: 'translateY(55%) translateX(-10px) scale(0.9)',
            opacity: '0.20',
          },
        },
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
}
