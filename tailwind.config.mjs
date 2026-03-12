/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        cosmos: {
          DEFAULT: '#0A0E1A',
          light: '#111827',
          surface: '#1F2937',
        },
        ion: {
          DEFAULT: '#00D4FF',
          hover: '#00B8E6',
          subtle: 'rgba(0, 212, 255, 0.1)',
        },
        stellar: {
          DEFAULT: '#FFD166',
          hover: '#FFC233',
        },
        neutral: {
          white: '#F9FAFB',
          100: '#E5E7EB',
          200: '#9CA3AF',
          300: '#6B7280',
        },
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero: ['3.75rem', { lineHeight: '1.1', fontWeight: '700' }],
      },
      boxShadow: {
        'glow-ion': '0 0 20px rgba(0, 212, 255, 0.3)',
        'glow-gold': '0 0 20px rgba(255, 209, 102, 0.3)',
      },
      backgroundImage: {
        'nebula-gradient': 'radial-gradient(ellipse at 20% 50%, rgba(0, 212, 255, 0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(255, 209, 102, 0.05) 0%, transparent 50%)',
        'starlite-grid': 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
      },
      backgroundSize: {
        'starlite': '60px 60px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
