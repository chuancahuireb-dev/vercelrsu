export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        vino: {
          DEFAULT: '#520C17',
          dark: '#3A0710',
          deep: '#2D040A',
          light: '#6E1222',
          glow: '#85172B',
        },
        negro: {
          DEFAULT: '#000000',
          pure: '#000000',
          soft: '#1A1A1A',
          muted: '#333333',
        },
        crema: {
          DEFAULT: '#F9F4EE',
          card: '#FAF5EF',
          light: '#FFFFFF',
          accent: '#EFE3D5',
          border: '#DBC9B5',
        },
        dorado: {
          DEFAULT: '#D4AF37',
          light: '#E6C65A',
          dark: '#AA851C',
        },
        cuero: {
          DEFAULT: '#7B3F00',
          light: '#965015',
          tan: '#C18554',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
