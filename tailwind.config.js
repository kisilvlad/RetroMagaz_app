/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rm: {
          black: '#0F1115',      // Основний фон (Deep Space)
          dark: '#151921',       // Фон карток/хедера
          gray: '#242936',       // Фон полів вводу
          lightGray: '#8D95A6',  // Текст підказок
          white: '#FFFFFF',      // Основний текст
          green: '#9FEF00',      // TOXIC LIME (Офіційний акцент)
          greenHover: '#8AD100', // Трохи темніший для натискання
          blue: '#00A3FF',       // Додатковий акцент (PlayStation blue)
          red: '#FF3B30',        // Помилки/Важливо
        }
      },
      fontFamily: {
        // Офіційний шрифт бренду
        sans: ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        // Світіння для кнопок
        'neon': '0 0 20px rgba(159, 239, 0, 0.4)',
        'glass': '0 4px 30px rgba(0, 0, 0, 0.5)',
      },
      backgroundImage: {
        'gradient-main': 'linear-gradient(180deg, rgba(15,17,21,0) 0%, #0F1115 100%)',
      }
    },
  },
  plugins: [],
}