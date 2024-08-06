/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,vue,jsx,tsx,ts}"  //* 模糊匹配 ** 所有 任何层级
  ],
  theme: {
    extend: {
      fontFamily:{
        'myfont':['MyFont','sans-serif'],
      }

    },
  },
  plugins: [],
}

