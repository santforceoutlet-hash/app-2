/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cores Primárias
        primary: {
          50: '#E6F1FB',
          100: '#B5D4F4',
          200: '#85B7EB',
          300: '#5499E3',
          400: '#378ADD',
          500: '#185FA5',
          600: '#0C447C',
          700: '#042C53',
          800: '#021B36',
          900: '#010E1A',
        },
        // Status Colors
        success: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
          700: '#047857',
        },
        warning: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
        },
        danger: {
          50: '#FEE2E2',
          100: '#FECACA',
          200: '#FCA5A5',
          400: '#F87171',
          500: '#EF4444',
          600: '#DC2626',
          700: '#B91C1C',
        },
        info: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
        },
      },
      fontFamily: {
        sans: [
          'system-ui',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
        serif: [
          '"Noto Serif Display"',
          'ui-serif',
          'Georgia',
          'serif',
        ],
        mono: [
          '"Roboto Mono"',
          'ui-monospace',
          '"SFMono-Regular"',
          'Menlo',
          'monospace',
        ],
      },
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem',
        '5xl': '3rem',
      },
      fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
      },
      spacing: {
        0: '0px',
        0.5: '0.125rem',
        1: '0.25rem',
        2: '0.5rem',
        3: '0.75rem',
        4: '1rem',
        5: '1.25rem',
        6: '1.5rem',
        7: '1.75rem',
        8: '2rem',
        9: '2.25rem',
        10: '2.5rem',
        12: '3rem',
        14: '3.5rem',
        16: '4rem',
        20: '5rem',
        24: '6rem',
        28: '7rem',
        32: '8rem',
        36: '9rem',
        40: '10rem',
      },
      borderRadius: {
        none: '0px',
        sm: '0.25rem',
        base: '0.375rem',
        md: '0.5rem',
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        full: '9999px',
      },
      boxShadow: {
        none: 'none',
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        base: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
        'ease-in': 'cubic-bezier(0.4, 0, 1, 1)',
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      animation: {
        'spin': 'spin 1s linear infinite',
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce': 'bounce 1s infinite',
        'fadeIn': 'fadeIn 0.3s ease-in-out',
        'slideIn': 'slideIn 0.3s ease-out',
      },
      keyframes: {
        spin: {
          'to': { transform: 'rotate(360deg)' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.5' },
        },
        bounce: {
          '0%, 100%': {
            transform: 'translateY(0)',
            animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)',
          },
          '50%': {
            transform: 'translateY(-25%)',
            animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)',
          },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        base: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
      },
      opacity: {
        0: '0',
        5: '0.05',
        10: '0.1',
        20: '0.2',
        25: '0.25',
        30: '0.3',
        40: '0.4',
        50: '0.5',
        60: '0.6',
        70: '0.7',
        75: '0.75',
        80: '0.8',
        90: '0.9',
        95: '0.95',
        100: '1',
      },
      scale: {
        0: '0',
        50: '0.5',
        75: '0.75',
        90: '0.9',
        95: '0.95',
        100: '1',
        105: '1.05',
        110: '1.1',
        125: '1.25',
        150: '1.5',
      },
    },
  },
  plugins: [
    // Plugin para adicionar estilos customizados
    function ({ addComponents, theme }) {
      addComponents({
        // Buttons
        '.btn': {
          '@apply': 'px-4 py-2 rounded-lg font-semibold transition-all duration-200 cursor-pointer',
        },
        '.btn-primary': {
          '@apply': 'btn bg-primary-600 text-white hover:bg-primary-700 active:scale-95',
        },
        '.btn-secondary': {
          '@apply': 'btn bg-gray-100 text-gray-900 hover:bg-gray-200',
        },
        '.btn-danger': {
          '@apply': 'btn bg-danger-600 text-white hover:bg-danger-700',
        },
        '.btn-success': {
          '@apply': 'btn bg-success-600 text-white hover:bg-success-700',
        },
        
        // Cards
        '.card': {
          '@apply': 'bg-white rounded-lg border border-gray-200 p-6 shadow-sm',
        },
        '.card-elevated': {
          '@apply': 'card shadow-md hover:shadow-lg transition-shadow',
        },
        
        // Input
        '.input': {
          '@apply': 'w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all',
        },
        
        // Badge
        '.badge': {
          '@apply': 'inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold',
        },
        '.badge-primary': {
          '@apply': 'badge bg-primary-100 text-primary-700',
        },
        '.badge-success': {
          '@apply': 'badge bg-success-100 text-success-700',
        },
        '.badge-warning': {
          '@apply': 'badge bg-warning-100 text-warning-700',
        },
        '.badge-danger': {
          '@apply': 'badge bg-danger-100 text-danger-700',
        },
        
        // Text utilities
        '.text-gradient': {
          '@apply': 'bg-gradient-to-r from-primary-600 to-blue-600 bg-clip-text text-transparent',
        },
        '.text-muted': {
          '@apply': 'text-gray-500',
        },
        '.text-subtle': {
          '@apply': 'text-gray-400',
        },
      });
    },
  ],
  safelist: [
    // Adicione classes dinâmicas aqui se necessário
    'bg-green-50',
    'bg-yellow-50',
    'bg-red-50',
    'text-green-700',
    'text-yellow-700',
    'text-red-700',
    'border-green-200',
    'border-yellow-200',
    'border-red-200',
  ],
};
