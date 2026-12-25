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
				'primary-soft': '#F0F8FC',
				'primary-tint': '#E5F0F5',
				surface: '#F8FAFC',
			},
			boxShadow: {
				card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 10px 28px -12px rgba(0, 101, 145, 0.14)',
				soft: '0 12px 32px -12px rgba(15, 23, 42, 0.08)',
			},
			keyframes: {
				'fade-up': {
					'0%': { opacity: '0', transform: 'translateY(14px)' },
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
