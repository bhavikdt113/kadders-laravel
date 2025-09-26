import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    content: ["./src/**/*.{js,ts,jsx,tsx}"], // adjust to your structure
    theme: {
        extend: {
            keyframes: {
                scrollLeft: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                scrollRight: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(50%)' },
                },
                dash: {
                    'to': {
                        backgroundPosition: '200% 0',
                    },
                },
            },
            animation: {
                scrollLeft: 'scrollLeft 30s linear infinite',
                scrollRight: 'scrollRight 30s linear infinite',
                dash: 'dash 5s linear infinite',
            },
        },
    },
    build: {
        chunkSizeWarningLimit: 1000, // in KB (default is 500)
        rollupOptions: {
            output: {
                manualChunks: {
                    react: ['react', 'react-dom'],
                }
            }
        }
    },
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.jsx'],
            refresh: true,
        }),
        tailwindcss(),
        react(),
    ],
});
