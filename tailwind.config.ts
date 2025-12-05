import type { Config } from 'tailwindcss';

const config: Config = {
    darkMode: 'class',
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}'
    ],
    theme: {
        extend: {
            colors: {
                // Night - Deep spiritual background
                night: {
                    50: '#e6eaf0',
                    100: '#c2cad9',
                    200: '#9aa9c0',
                    300: '#7288a7',
                    400: '#536f94',
                    500: '#345681',
                    600: '#2c4a74',
                    700: '#223b62',
                    800: '#192d50',
                    900: '#0D1B2A', // Primary background
                    950: '#081220'
                },
                // Gold - Soft accent
                gold: {
                    50: '#fdf8e9',
                    100: '#faefcc',
                    200: '#f5e19f',
                    300: '#efd072',
                    400: '#e8bd4d',
                    500: '#D4AF37', // Main accent
                    600: '#b8952e',
                    700: '#977825',
                    800: '#775d1d',
                    900: '#5c4716',
                    950: '#3d2f0e'
                },
                // Emerald - Secondary accent
                emerald: {
                    50: '#edf7f3',
                    100: '#d4ece3',
                    200: '#a8d9c6',
                    300: '#7cc4a9',
                    400: '#54ae8d',
                    500: '#3a9573',
                    600: '#2d7a5e',
                    700: '#1F5F4B', // Secondary accent
                    800: '#1a4d3e',
                    900: '#143c31',
                    950: '#0c2520'
                },
                // Warm - Surface backgrounds
                warm: {
                    50: '#FDFBF7',
                    100: '#F6F1E5', // Content cards
                    200: '#EDE4D3',
                    300: '#E0D3BD',
                    400: '#D1C0A5',
                    500: '#C2AC8D',
                    600: '#A89271',
                    700: '#8A7558',
                    800: '#6B5A44',
                    900: '#4D4032',
                    950: '#2F271F'
                },
                // Primary - Islamic Green (keep for compatibility)
                primary: {
                    50: '#ecfdf5',
                    100: '#d1fae5',
                    200: '#a7f3d0',
                    300: '#6ee7b7',
                    400: '#34d399',
                    500: '#10b981',
                    600: '#059669',
                    700: '#047857',
                    800: '#065f46',
                    900: '#064e3b',
                    950: '#022c22'
                },
                // Secondary - Gold/Amber (keep for compatibility)
                secondary: {
                    50: '#fffbeb',
                    100: '#fef3c7',
                    200: '#fde68a',
                    300: '#fcd34d',
                    400: '#fbbf24',
                    500: '#f59e0b',
                    600: '#d97706',
                    700: '#b45309',
                    800: '#92400e',
                    900: '#78350f',
                    950: '#451a03'
                }
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
                display: ['var(--font-outfit)', 'Outfit', 'system-ui', 'sans-serif'],
                arabic: ['var(--font-amiri)', 'Amiri', 'Noto Naskh Arabic', 'serif'],
                amiri: ['var(--font-amiri)', 'Amiri', 'serif']
            },
            // Design tokens - Spacing
            spacing: {
                '4.5': '1.125rem',
                '5.5': '1.375rem',
                '18': '4.5rem',
                '22': '5.5rem',
            },
            // Design tokens - Border radius
            borderRadius: {
                '4xl': '2rem',
                '5xl': '2.5rem',
            },
            // Design tokens - Shadows
            boxShadow: {
                'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
                'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
                'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                'glass': '0 8px 32px 0 rgba(13, 27, 42, 0.15)',
                'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.4)',
                'glow-gold': '0 0 30px rgba(212, 175, 55, 0.3)',
                'glow-emerald': '0 0 30px rgba(31, 95, 75, 0.3)',
                'card': '0 4px 20px rgba(0, 0, 0, 0.08)',
                'card-hover': '0 8px 30px rgba(0, 0, 0, 0.12)',
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
                'hero-pattern': 'url("/patterns/islamic-pattern.svg")',
                'gradient-night': 'linear-gradient(135deg, #0D1B2A 0%, #1a3a5c 50%, #0D1B2A 100%)',
                'gradient-gold': 'linear-gradient(135deg, #D4AF37 0%, #f5e19f 50%, #D4AF37 100%)',
                'gradient-spiritual': 'linear-gradient(180deg, #0D1B2A 0%, #1F5F4B 100%)',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'glow': 'glow 2s ease-in-out infinite alternate',
                'fade-in': 'fadeIn 0.5s ease-out',
                'slide-up': 'slideUp 0.5s ease-out',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'shimmer': 'shimmer 2s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' }
                },
                glow: {
                    '0%': { boxShadow: '0 0 20px rgba(212, 175, 55, 0.3)' },
                    '100%': { boxShadow: '0 0 40px rgba(212, 175, 55, 0.6)' }
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' }
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' }
                }
            },
            backdropBlur: {
                'glass': '16px',
                'xs': '2px',
            },
            // Container
            container: {
                center: true,
                padding: {
                    DEFAULT: '1rem',
                    sm: '1.5rem',
                    lg: '2rem',
                },
            },
        }
    },
    plugins: []
};

export default config;
