/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Pan-African Design System Colors
        primary: {
          50: '#fef9ec',
          100: '#fbedc6',
          200: '#f8dc8d',
          300: '#F5C842', // gold highlight
          400: '#e4b930',
          500: '#D4A017', // Kente gold
          600: '#b88510',
          700: '#946b0e',
          800: '#7a5713',
          900: '#684816',
        },
        secondary: {
          50: '#ebfef9',
          100: '#c7fdef',
          200: '#8ffae1',
          300: '#4fedd1',
          400: '#1dd6bc',
          500: '#0ABFA3', // Nile teal
          600: '#059888',
          700: '#08796f',
          800: '#0b5f5a',
          900: '#0e4e4b',
        },
        // Pan-African palette
        gold: '#D4A017',      // Kente gold
        goldHi: '#F5C842',    // Gold highlight
        ember: '#E8521A',     // Sunset ember
        ember2: '#FF8C42',    // Ember mid
        teal: '#0ABFA3',      // Nile teal
        green: '#00BD59',     // Brand electric green (preserved)
        bone: '#EDE7D9',      // Adinkra bone
        muted: '#8A9E7A',     // Forest muted
        // Base colors
        'forest-night': '#0A0D08',  // Deep forest night bg
        surface: '#111610',         // Lifted surface
        card: '#181E13',            // Card bg
        border: '#2A3320',          // Subtle border
        // Element theme colors (remapped to Pan-African palette)
        earth: '#D4A017',     // Gold
        water: '#0ABFA3',     // Teal
        fire: '#E8521A',      // Ember
        air: '#8A9E7A',       // Muted green
        dark: '#0A0D08',      // Forest night
        light: '#EDE7D9',     // Bone
        'dark-accent': '#111610', // Surface
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Outfit', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-hero': 'linear-gradient(135deg, #D4A017 0%, #E8521A 50%, #0ABFA3 100%)',
        'gradient-divider': 'linear-gradient(90deg, #00BD59 0%, #0ABFA3 40%, #D4A017 100%)',
        'gradient-kente': 'linear-gradient(90deg, #D4A017, #E8521A, #0ABFA3, #00BD59)',
      },
    },
  },
  plugins: [],
};
