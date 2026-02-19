/** @type {import('tailwindcss').Config} */
module.exports = {
    // 1. Ensure this points to ALL your files
    content: [
        "./app/**/*.{js,jsx,ts,tsx}",
        "./components/**/*.{js,jsx,ts,tsx}"
    ],
    // 2. THIS IS THE MISSING PIECE
    presets: [require("nativewind/dist/tailwind")],
    theme: {
        extend: {},
    },
    plugins: [],
};