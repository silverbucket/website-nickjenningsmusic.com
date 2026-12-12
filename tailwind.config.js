/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				surface: '#12110f',
				'surface-elevated': '#1b1916',
				cream: '#f5f0e8',
				gold: '#cfa766',
				'gold-light': '#dcba7e',
				muted: '#9b948a'
			},
			fontFamily: {
				display: ['"Playfair Display"', 'Georgia', 'serif'],
				body: ['Inter', 'system-ui', 'sans-serif']
			},
			letterSpacing: {
				'widest-plus': '0.2em'
			}
		}
	},
	plugins: []
};
