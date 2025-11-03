/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Custom colors for the iceberg theme
        'visible-bg': '#E8F4F8',
        'visible-text': '#2C5F7C',
        'water': '#4A90E2',
        'hidden-bg': '#1E3A5F',
        'hidden-text': '#FFFFFF',
        'accent': '#FF6B6B',
        'success': '#51CF66',
      },
    },
  },
  plugins: [],
}
