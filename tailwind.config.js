/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        backgroundImage: {
          'hero1': "url('/img_fullgroup.JPG')",
          'hero2': "url('/img_running1.jpg')",
          'hero3': "url('/img_warmup.jpg')",
          'hero4': "url('/img_running2.jpg')"
        },
        height: {
          '128': '32rem',
          'half-screen': '50vh',
        },
      },
    },
    plugins: [],
  }