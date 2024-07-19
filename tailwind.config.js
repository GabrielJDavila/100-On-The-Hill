/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        backgroundImage: {
          'hero-background': "url('/img_fullgroup.JPG')",
        },
        height: {
          '128': '32rem',
          'half-screen': '50vh',
        },
      },
    },
    plugins: [],
  }