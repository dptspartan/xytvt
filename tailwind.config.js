/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}",],
  theme: {
    extend: {fontFamily: {
        // Now you can use the class 'font-bday' in your components
        // 'BirthdayWish' must match the font-family name from Step 2.
        bday: ['BirthdayWish', 'Georgia', 'serif'], 
      },},
  },
  plugins: [],
}

