/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#402872',      // Оригінальний фіолетовий з хедера Impreza (rgba(64,40,114))
          purpleDark: '#2d1b52',
          teal: '#00828F',        // Акцентний бірюзовий з мобільного меню (#00828F)
          orange: '#FA6B03',      // Акцентний помаранчевий (#FA6B03)
          slate: '#303640',       // Напівпрозора підкладка на головній (rgba(48,54,64))
          surface: '#F8F9FB',
        }
      },
      fontFamily: {
        sans: ['"Montserrat"', '"Inter"', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
