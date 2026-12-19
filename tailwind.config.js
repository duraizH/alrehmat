/** @type {import('tailwindcss').Config} */
import daisyui from "daisyui"
import animated from "tailwindcss-animated"

export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			fontFamily: {
				arvo: ['"Arvo"', "Georgia", "serif"],
				sans: ['"Poppins"', "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
			},
			colors: {
				gold: {
					50: "#FBF6EC",
					100: "#F4E8CF",
					200: "#E9D3A6",
					300: "#DCBD83",
					DEFAULT: "#CBA664",
					500: "#CBA664",
					600: "#B08D55",
					700: "#8C6D3B",
				},
				ink: {
					DEFAULT: "#0B1530",
					800: "#111D3D",
					700: "#1B2A55",
					600: "#2A3A6A",
				},
				ivory: "#F7F3EC",
			},
			// Brand type scale (extends Tailwind's defaults instead of replacing them,
			// so utilities like text-xs / text-lg / text-8xl keep working).
			fontSize: {
				sm: "0.8rem",
				base: "1rem",
				xl: "1.25rem",
				"2xl": "1.563rem",
				"3xl": "1.953rem",
				"4xl": "2.441rem",
				"5xl": "3.052rem",
				"6xl": "3.75rem",
				"7xl": "4.5rem",
			},
			boxShadow: {
				luxe: "0 30px 60px -20px rgba(11,21,48,0.35), 0 18px 36px -18px rgba(11,21,48,0.25)",
			},
		},
	},
	plugins: [daisyui, animated],
	daisyui: {
		// Only ship the light theme: the default config auto-switched to a dark
		// theme for dark-mode users, which made text unreadable on white sections.
		themes: ["light"],
		darkTheme: "light",
		logs: false,
	},
}
