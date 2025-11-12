const config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif']
      },
      gridTemplateColumns: {
        '70/30': '70% 28%',
      }
    }
  },

  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
