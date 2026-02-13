/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#f0fdf4',
                    100: '#dcfce7',
                    200: '#bbf7d0',
                    300: '#86efac',
                    400: '#4ade80',
                    500: '#22c55e',
                    600: '#16a34a',
                    700: '#15803d',
                    800: '#166534',
                    900: '#14532d',
                },
                // Technical dark palette
                dark: {
                    900: '#0a0f0d',
                    800: '#0d1612',
                    700: '#111d17',
                    600: '#16251e',
                    500: '#1a2e24',
                    400: '#1e3a2d',
                    300: '#2a4a3a',
                    200: '#3a5f4d',
                    100: '#4a7560',
                },
                // Terminal green accent
                accent: {
                    DEFAULT: '#22c55e',
                    dim: '#166534',
                    bright: '#4ade80',
                    glow: 'rgba(34, 197, 94, 0.15)',
                },
                // Alert colors
                alert: {
                    red: '#ef4444',
                    yellow: '#f59e0b',
                    blue: '#3b82f6',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['"JetBrains Mono"', '"Fira Code"', '"SF Mono"', 'Consolas', 'monospace'],
                tech: ['"Space Grotesk"', '"Inter"', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                'glow': '0 0 15px rgba(34, 197, 94, 0.15)',
                'glow-lg': '0 0 30px rgba(34, 197, 94, 0.2)',
                'inner-glow': 'inset 0 0 20px rgba(34, 197, 94, 0.05)',
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'blink': 'blink 1s step-end infinite',
            },
            keyframes: {
                blink: {
                    '0%, 100%': { opacity: 1 },
                    '50%': { opacity: 0 },
                }
            },
        },
    },
    plugins: [],
}
