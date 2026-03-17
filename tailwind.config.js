/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'oklch(0.1448 0 0)',
        foreground: 'oklch(0.9288 0 0)',
        primary: 'oklch(0.6860 0.1541 312.7926)',
        secondary: 'oklch(0.2500 0 0)',
        muted: 'oklch(0.2000 0 0)',
        mutedForeground: 'oklch(0.7000 0 0)',
        accent: 'oklch(0.2500 0 0)',
        border: 'oklch(0.2500 0 0)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}