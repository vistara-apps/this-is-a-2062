/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "hsl(210 40% 6%)",
        text: "hsl(210 40% 95%)",
        accent: "hsl(217 91% 60%)",
        primary: "hsl(220 90% 50%)",
        surface: "hsl(210 40% 10%)",
        border: "hsl(210 40% 20%)",
        muted: "hsl(210 40% 40%)",
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px hsl(217 91% 60%), 0 0 10px hsl(217 91% 60%), 0 0 15px hsl(217 91% 60%)' },
          '100%': { boxShadow: '0 0 10px hsl(217 91% 60%), 0 0 20px hsl(217 91% 60%), 0 0 30px hsl(217 91% 60%)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      },
      boxShadow: {
        'card': '0 8px 24px hsla(217, 91%, 60%, 0.12)',
        'modal': '0 12px 32px hsla(217, 91%, 60%, 0.16)',
        'glow': '0 0 20px hsla(217, 91%, 60%, 0.3)',
      },
    },
  },
  plugins: [],
}