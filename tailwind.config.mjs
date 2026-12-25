import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			fontFamily: {
				sans: ['Inter', ...defaultTheme.fontFamily.sans],
				display: ['Poppins', ...defaultTheme.fontFamily.sans],
				poppins: ['Poppins', ...defaultTheme.fontFamily.sans],
			},
			colors: {
				primary: '#006591',
				'primary-hover': '#004D70',
				'primary-soft': '#EDF5F8',
				'primary-tint': '#DCECF2',
				linen: '#F7F6F2',
				surface: '#F7F6F2',
				line: '#E6E4DD',
				ink: '#161616',
				'ink-muted': '#57534E',
			},
			boxShadow: {
				card: '0 1px 2px rgba(22, 22, 22, 0.04), 0 12px 32px -18px rgba(22, 22, 22, 0.16)',
				soft: '0 10px 28px -16px rgba(22, 22, 22, 0.14)',
			},
			keyframes: {
				'fade-up': {
					'0%': { opacity: '0', transform: 'translateY(12px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
			},
			animation: {
				'fade-up': 'fade-up 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards',
			},
		},
	},
	plugins: [],
};
