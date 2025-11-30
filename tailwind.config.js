/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'muji-bg': '#f4f4f0',
                'muji-text': '#333333',
                'muji-gray': '#8c8c8c',
                'muji-border': '#e0e0e0',
                'muji-white': '#ffffff',
            },
            fontFamily: {
                sans: ['"Hiragino Kaku Gothic ProN"', '"Hiragino Sans"', 'Meiryo', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
