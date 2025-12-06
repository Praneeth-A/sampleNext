// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: ["./src/**/*.{js,ts,jsx,tsx}",],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/layout/**/*.{js,jsx}",
    "./src/hooks/**/*.{js,jsx}",
    "./src/context/**/*.{js,jsx}",
    "./src/utility/**/*.{js,jsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  darkMode: "class",
};

// **/