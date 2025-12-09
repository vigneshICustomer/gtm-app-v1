/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html",
"./src/**/*.{js,ts,jsx,tsx}",],
  theme: {
    extend: {
      colors: {
        'primary': '#2966BC',
        'light-primary': '#D7E2F2',
        'even-light-primary': '#EEF3FA',
        'main-purple': '#722ED1',
        'light-purple': '#EFDBFF',
        'character': '#16163FD9',
        'secondary': '#00000073',
        'main-green': '#16A34A',
        'backdrop-orange': "#FCEDE2",
        'forefront-orange': "#9F7E16",
        'ai-text': "#0A1128",
        'ai-bg': "#08FDD8"
      },
      fontFamily: {
        roboto: ['Avenir', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
			addUtilities({
				'.no-scrollbar': {
					'-ms-overflow-style': 'none',
					'scrollbar-width': 'none',
					'&::-webkit-scrollbar': {
						display: 'none',
					},
				},

				'.hide-overflow': {
					overflow: 'hidden',
				},
			});
		},
  ],
}

