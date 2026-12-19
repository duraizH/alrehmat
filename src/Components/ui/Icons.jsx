/* Lightweight inline SVG icons (replaces Font Awesome — smaller bundle, SSR-safe). */
const base = {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 1.8,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	"aria-hidden": true,
	focusable: "false",
}

const make = (paths) => {
	const Icon = ({ className = "h-5 w-5", ...rest }) => (
		<svg {...base} className={className} {...rest}>
			{paths}
		</svg>
	)
	return Icon
}

export const PhoneIcon = make(
	<path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372a1.125 1.125 0 0 0-.852-1.091l-4.423-1.106a1.125 1.125 0 0 0-1.173.417l-.97 1.293a1.125 1.125 0 0 1-1.21.38 12.035 12.035 0 0 1-7.143-7.143 1.125 1.125 0 0 1 .38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
)
export const MailIcon = make(
	<>
		<rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
		<path d="m3 6 9 7 9-7" />
	</>
)
export const PinIcon = make(
	<>
		<path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" />
		<circle cx="12" cy="9.5" r="2.5" />
	</>
)
export const ArrowRightIcon = make(<path d="M5 12h14m-6-6 6 6-6 6" />)
export const ArrowLeftIcon = make(<path d="M19 12H5m6 6-6-6 6-6" />)
export const CheckIcon = make(<path d="m5 12.5 4.5 4.5L19 7.5" />)
export const ShieldIcon = make(
	<>
		<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" />
		<path d="m9 12 2 2 4-4" />
	</>
)
export const ClockIcon = make(
	<>
		<circle cx="12" cy="12" r="9" />
		<path d="M12 7v5l3 2" />
	</>
)
export const HomeIcon = make(
	<>
		<path d="M3 10.5 12 3l9 7.5" />
		<path d="M5 9.5V21h14V9.5" />
		<path d="M10 21v-6h4v6" />
	</>
)
export const BuildingIcon = make(
	<>
		<rect x="4" y="3" width="10" height="18" rx="1" />
		<path d="M14 9h5a1 1 0 0 1 1 1v11H14" />
		<path d="M7.5 7h3M7.5 11h3M7.5 15h3" />
	</>
)
export const MosqueIcon = make(
	<>
		<path d="M6 21V12a6 6 0 0 1 12 0v9" />
		<path d="M3 21h18M12 3v3M4 21V10M20 21V10" />
		<path d="M10 21v-4a2 2 0 0 1 4 0v4" />
	</>
)
export const TreeIcon = make(
	<>
		<path d="M12 21v-5" />
		<path d="M12 3 6 11h3l-4 5h14l-4-5h3L12 3Z" />
	</>
)
export const SchoolIcon = make(
	<>
		<path d="m2 9 10-5 10 5-10 5L2 9Z" />
		<path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
	</>
)
export const RoadIcon = make(<path d="M8 3 4 21M16 3l4 18M12 4v3M12 10.5v3M12 17v3" />)
export const CameraIcon = make(
	<>
		<path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8Z" />
		<circle cx="12" cy="13" r="3.5" />
	</>
)
export const CubeIcon = make(
	<>
		<path d="m12 2.5 8.5 4.75v9.5L12 21.5l-8.5-4.75v-9.5L12 2.5Z" />
		<path d="M12 21.5V12m0 0 8.5-4.75M12 12 3.5 7.25" />
	</>
)
export const WalletIcon = make(
	<>
		<rect x="3" y="6" width="18" height="14" rx="2.5" />
		<path d="M3 10h18M16 15h2" />
		<path d="M6 6V5a2 2 0 0 1 2-2h9" />
	</>
)
export const CloseIcon = make(<path d="M6 6l12 12M18 6 6 18" />)
export const PauseIcon = make(<path d="M9 5v14M15 5v14" />)
export const PlayIcon = make(<path d="M7 4.5v15l12-7.5-12-7.5Z" />)
export const MenuIcon = make(<path d="M4 7h16M4 12h10M4 17h16" />)
export const UsersIcon = make(
	<>
		<circle cx="9" cy="8" r="3.5" />
		<path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
		<path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6" />
	</>
)

/* Brand icons (filled) */
export const WhatsAppIcon = ({ className = "h-5 w-5" }) => (
	<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
		<path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35ZM12.05 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47a9.4 9.4 0 0 1 6.7 2.78 9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46Zm8.06-17.53A11.33 11.33 0 0 0 12.05.63C5.77.63.66 5.73.66 12.01c0 2.01.52 3.96 1.52 5.69L.57 23.5l5.94-1.56a11.37 11.37 0 0 0 5.54 1.41h.01c6.27 0 11.38-5.1 11.38-11.38 0-3.04-1.18-5.9-3.33-8.05Z" />
	</svg>
)
export const FacebookIcon = ({ className = "h-5 w-5" }) => (
	<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
		<path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07Z" />
	</svg>
)
export const InstagramIcon = ({ className = "h-5 w-5" }) => (
	<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
		<rect x="3" y="3" width="18" height="18" rx="5" />
		<circle cx="12" cy="12" r="4" />
		<circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
	</svg>
)
