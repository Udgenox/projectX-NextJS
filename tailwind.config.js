/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    safelist: [
        'text-white',
        'text-gray-400',
        'hover:text-white',
        'transition-colors',
        'duration-200',
    ],
    theme: {
        extend: {},
    },
    plugins: [],
};