/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0a0a0a',
          surface: '#1a1a1a',
          card: '#2a2a2a',
          border: '#333333',
          text: '#ffffff',
          muted: '#999999',
        },
        gold: {
          primary: '#FFD700',
          secondary: '#FFA500',
          accent: '#FF8C00',
          light: '#FFEB3B',
          dark: '#B8860B',
        },
        neon: {
          blue: '#00D9FF',
          green: '#00FF41',
          purple: '#FF10F0',
          pink: '#FF006E',
          cyan: '#00F5FF',
          lime: '#BFFF00',
        },
        vibrant: {
          blue: '#0066FF',
          green: '#00CC44',
          purple: '#DD00FF',
          pink: '#FF0099',
          orange: '#FF6600',
        }
      },
      backgroundImage: {
        'gradient-premium': 'linear-gradient(135deg, #FFD700 0%, #FF10F0 50%, #00D9FF 100%)',
        'gradient-neon': 'linear-gradient(45deg, #00D9FF 0%, #00FF41 50%, #FF10F0 100%)',
        'gradient-vibrant': 'linear-gradient(135deg, #0066FF 0%, #DD00FF 50%, #FF0099 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-gold': 'pulseGold 2s infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'glow-neon': 'glowNeon 1.5s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'slide-in-right': 'slideInRight 0.4s ease-out',
        'bounce-in': 'bounceIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'spin-slow': 'spin 3s linear infinite',
        'shimmer': 'shimmer 2s infinite',
        'rainbow': 'rainbow 3s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255, 215, 0, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(255, 215, 0, 0.8)' },
        },
        glow: {
          '0%, 100%': { 
            textShadow: '0 0 10px rgba(255, 215, 0, 0.5), 0 0 20px rgba(255, 215, 0, 0.3)',
            boxShadow: '0 0 15px rgba(255, 215, 0, 0.4)'
          },
          '50%': { 
            textShadow: '0 0 20px rgba(255, 215, 0, 0.8), 0 0 40px rgba(255, 215, 0, 0.5)',
            boxShadow: '0 0 30px rgba(255, 215, 0, 0.6)'
          },
        },
        glowNeon: {
          '0%, 100%': { 
            boxShadow: '0 0 5px rgba(0, 217, 255, 0.3), 0 0 15px rgba(255, 16, 240, 0.3)'
          },
          '50%': { 
            boxShadow: '0 0 20px rgba(0, 217, 255, 0.6), 0 0 30px rgba(255, 16, 240, 0.6)'
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        rainbow: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      boxShadow: {
        'neon-blue': '0 0 20px rgba(0, 217, 255, 0.6), 0 0 40px rgba(0, 217, 255, 0.3)',
        'neon-purple': '0 0 20px rgba(255, 16, 240, 0.6), 0 0 40px rgba(255, 16, 240, 0.3)',
        'neon-green': '0 0 20px rgba(0, 255, 65, 0.6), 0 0 40px rgba(0, 255, 65, 0.3)',
        'glow-gold': '0 0 30px rgba(255, 215, 0, 0.5), 0 0 60px rgba(255, 215, 0, 0.3)',
        'premium': '0 20px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(255, 215, 0, 0.2)',
      }
    },
  },
  plugins: [],
}