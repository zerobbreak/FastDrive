/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Brand & Navy Colors
        navy: {
          DEFAULT: '#1C2740',
          primary: '#1C2740',
          secondary: '#24334F',
          deep: '#202B43',
        },
        brand: {
          DEFAULT: '#1C2740',
          primary: '#1C2740',
          secondary: '#24334F',
        },
        // Accent Colors (Teal)
        accent: {
          DEFAULT: '#76D8C5',
          primary: '#76D8C5',
          secondary: '#4D9E93',
          dark: '#4D9E93',
        },
        teal: {
          DEFAULT: '#76D8C5',
          accent: '#76D8C5',
          dark: '#4D9E93',
        },
        // Surfaces
        surface: {
          DEFAULT: '#FFFFFF',
          dark: '#202B43',
          card: '#FFFFFF',
          page: '#F5F6F8',
        },
        // Direct semantic mappings for ease of use
        card: '#FFFFFF',
        page: '#F5F6F8',

        // State Colors
        success: '#34D399',
        warning: '#FBBF24',
        error: '#EF4444',
        state: {
          success: '#34D399',
          warning: '#FBBF24',
          error: '#EF4444',
        },

        // Text / Typography Colors
        text: {
          primary: '#1C2740',
          secondary: '#667085',
          muted: '#98A2B3',
          inverse: '#F8FAFC',
        },
        copy: {
          primary: '#1C2740',
          secondary: '#667085',
          muted: '#98A2B3',
          inverse: '#F8FAFC',
        },
        muted: '#98A2B3',
      },
      fontFamily: {
        display: ["Manrope", "sans-serif"],
        body: ["Inter", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
      borderRadius: {
        '3xl': '24px',
        '4xl': '32px',
      },
    },
  },
  plugins: [],
}