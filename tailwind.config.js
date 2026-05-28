/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'mobile': '320px',
        'tablet': '768px',
        'laptop': '1024px',
        'desktop': '1280px',
      },
      colors: {
        // Primary Colors - الألوان الأساسية
        olive: {
          50: '#F5F7F0',
          100: '#E8EBE0',
          200: '#C4D0A8',
          300: '#9BAC7F',
          400: '#8B9C5F',
          500: '#7B8C4F',
          600: '#6B7C3F',
          700: '#5A6D2F',
          800: '#4A5D23',
          900: '#3A4D1A',
        },
        earth: {
          50: '#F9F7F0',
          100: '#F0EBE0',
          200: '#D9C8A8',
          300: '#C4A572',
          400: '#A58B6A',
          500: '#8B6F47',
          600: '#6C5D47',
          700: '#5C4D3E',
          800: '#4C3D2E',
          900: '#3C2D1E',
        },
        wheat: {
          50: '#FFFBF4',
          100: '#FDF0DC',
          200: '#F9DDB8',
          300: '#F5CC8E',
          400: '#F0BA7B',
          500: '#E8AA5B',
          600: '#D68A3B',
          700: '#C17A2B',
          800: '#A66A1B',
          900: '#8B5A0B',
        },
        sky: {
          50: '#F0F7FC',
          100: '#DAE8F7',
          200: '#BAD0EF',
          300: '#9ABADF',
          400: '#7A9ABF',
          500: '#5A7A9F',
          600: '#4A6A8F',
          700: '#3A5A7F',
          800: '#2A4A5F',
          900: '#1A3A4F',
        },

        // Special Colors - الألوان الخاصة
        damascus: {
          blue: '#1B4B6B',
          turquoise: '#4FA5A5',
        },
        brocade: {
          purple: '#6B4173',
          burgundy: '#862633',
          emerald: '#2D5D4F',
        },
        mosaic: {
          navy: '#1E3A5F',
          coral: '#E06C5C',
          mint: '#88BFA3',
        },

        // Semantic Colors - الألوان الدلالية
        pomegranate: {
          50: '#FEF2F1',
          100: '#FCE7E4',
          400: '#DC6A5B',
          500: '#C44536',
          600: '#B82F2F',
        },

        // Aliases for components
        'secondary-emerald': '#2D5D4F',
        'accent-gold': '#D68A3B',
        'accent-cyan': '#4FA5A5',

        // Neutral Colors - الألوان المحايدة
        neutral: {
          50: '#F5F7FA',
          100: '#E8EDF7',
          200: '#DADFEE',
          300: '#BABFCE',
          400: '#9A9FAE',
          500: '#7A7F8E',
          600: '#5A5F6E',
          700: '#3A3F4E',
          800: '#2A2F3E',
          900: '#1A1F2E',
          950: '#0F1419',
        },

        // Text Colors - ألوان النصوص
        text: {
          primary: '#2A2F3E',
          secondary: '#5A5F6E',
          tertiary: '#7A7F8E',
        },
      },

      fontFamily: {
        display: ['Amiri', 'serif'],
        heading: ['Cairo', 'sans-serif'],
        body: ['Tajawal', 'sans-serif'],
        decorative: ['Lateef', 'serif'],
        cairo: ['Cairo', 'sans-serif'],
        tajawal: ['Tajawal', 'sans-serif'],
        amiri: ['Amiri', 'serif'],
        lateef: ['Lateef', 'serif'],
      },

      fontSize: {
        xs: ['0.75rem', '1rem'],
        sm: ['0.875rem', '1.25rem'],
        base: ['1rem', '1.5rem'],
        lg: ['1.125rem', '1.75rem'],
        xl: ['1.25rem', '1.75rem'],
        '2xl': ['1.5rem', '2rem'],
        '3xl': ['1.875rem', '2.25rem'],
        '4xl': ['2.25rem', '2.5rem'],
        '5xl': ['3rem', '3.5rem'],
        '6xl': ['3.75rem', '4rem'],
      },

      spacing: {
        0: '0',
        1: '0.25rem',
        2: '0.5rem',
        3: '0.75rem',
        4: '1rem',
        5: '1.25rem',
        6: '1.5rem',
        8: '2rem',
        10: '2.5rem',
        12: '3rem',
        16: '4rem',
        20: '5rem',
        24: '6rem',
        32: '8rem',
      },

      borderRadius: {
        none: '0',
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '24px',
        full: '9999px',
      },

      boxShadow: {
        xs: '0 1px 2px rgba(107, 124, 63, 0.05)',
        sm: '0 2px 4px rgba(107, 124, 63, 0.08)',
        md: '0 4px 8px rgba(107, 124, 63, 0.12)',
        lg: '0 8px 16px rgba(107, 124, 63, 0.15)',
        xl: '0 12px 24px rgba(107, 124, 63, 0.18)',
        '2xl': '0 20px 40px rgba(107, 124, 63, 0.25)',
        'glow-olive': '0 0 20px rgba(107, 124, 63, 0.3)',
        'glow-wheat': '0 0 20px rgba(232, 170, 91, 0.4)',
        'glow-emerald': '0 0 20px rgba(16, 185, 129, 0.3)',
        'glow-sky': '0 0 20px rgba(74, 106, 143, 0.3)',
        'inset': 'inset 0 2px 4px rgba(0, 0, 0, 0.06)',
        'inset-lg': 'inset 0 4px 8px rgba(0, 0, 0, 0.1)',
      },

      animation: {
        'shimmer': 'shimmer 2s infinite',
        'pulse-ring': 'pulse-ring 2s ease-out infinite',
        'bounce': 'bounce 1s ease infinite',
        'float': 'float 3s ease-in-out infinite',
        'spin': 'spin 1s linear infinite',
      },

      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'pulse-ring': {
          '0%': { opacity: '0.6', transform: 'scale(1)' },
          '100%': { opacity: '0', transform: 'scale(1.3)' },
        },
        bounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        spin: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },

      backgroundImage: {
        'gradient-sunset': 'linear-gradient(135deg, var(--wheat-500) 0%, var(--error-400) 50%, var(--brocade-purple) 100%)',
        'gradient-olive-grove': 'linear-gradient(180deg, var(--olive-800) 0%, var(--olive-600) 50%, var(--olive-400) 100%)',
        'gradient-wheat-field': 'linear-gradient(90deg, var(--wheat-700) 0%, var(--wheat-500) 50%, var(--wheat-300) 100%)',
        'gradient-damascus': 'linear-gradient(135deg, var(--damascus-blue) 0%, var(--sky-600) 50%, var(--damascus-turquoise) 100%)',
        'gradient-earth-sky': 'linear-gradient(to bottom, var(--sky-100) 0%, var(--bg-primary) 50%, var(--earth-100) 100%)',
        'gradient-subtle': 'linear-gradient(135deg, var(--bg-primary) 0%, var(--olive-50) 50%, var(--wheat-50) 100%)',
      },

      zIndex: {
        '0': '0',
        '10': '10',
        '20': '20',
        '30': '30',
        '40': '40',
        '50': '50',
        '100': '100',
        '999': '999',
        '9999': '9999',
        '10000': '10000',
      },

      transitionDuration: {
        '150': '150ms',
        '300': '300ms',
        '500': '500ms',
        '800': '800ms',
      },

      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },

  plugins: [],
};
