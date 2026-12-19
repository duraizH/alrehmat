import { useState, useEffect, useRef } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import logo from "../../assets/logos.png"
import { CloseIcon, MenuIcon } from "../ui/Icons"

const navLinks = [
	{ to: "/", label: "Home", end: true },
	{ to: "/about", label: "About Us" },
	{ to: "/projects", label: "Projects" },
	{ to: "/projects/alrehmat-residencia", label: "Residencia" },
	{ to: "/registration", label: "Dealers" },
	{ to: "/contact", label: "Contact" },
]

const Navbar = () => {
	const [scrolled, setScrolled] = useState(false)
	const [open, setOpen] = useState(false)
	const location = useLocation()
	const buttonRef = useRef(null)

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 8)
		onScroll()
		window.addEventListener("scroll", onScroll, { passive: true })
		return () => window.removeEventListener("scroll", onScroll)
	}, [])

	// Close the mobile menu on navigation
	useEffect(() => setOpen(false), [location.pathname])

	// Close on Escape and return focus to the toggle
	useEffect(() => {
		if (!open) return
		const onKey = (e) => {
			if (e.key === "Escape") {
				setOpen(false)
				buttonRef.current?.focus()
			}
		}
		document.addEventListener("keydown", onKey)
		return () => document.removeEventListener("keydown", onKey)
	}, [open])

	// "/projects" would also match the Residencia page, which has its own nav item.
	const activeFor = (l, isActive) => isActive && !(l.to === "/projects" && location.pathname.startsWith("/projects/alrehmat-residencia"))

	const linkClass = (l) => ({ isActive }) =>
		`nav-link-hover text-[0.82rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
			activeFor(l, isActive) ? "text-gold-600 nav-link-active" : "text-ink hover:text-gold-600"
		}`

	return (
		<header
			className={`fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] border-b transition-[background-color,box-shadow,border-color] duration-300 ${
				scrolled || open ? "bg-white/95 shadow-[0_8px_30px_-12px_rgba(11,21,48,0.25)] border-gray-200/70 backdrop-blur" : "bg-white border-transparent"
			}`}
		>
			<div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
				<Link to="/" className="flex-none" aria-label="Al-Rehmat Developers — home">
					<img
						className="h-8 w-auto sm:h-9 lg:h-10"
						src={logo}
						alt="Al-Rehmat Developers logo"
						width="1385"
						height="269"
						fetchpriority="high"
						decoding="async"
					/>
				</Link>

				<nav aria-label="Primary" className="hidden lg:block">
					<ul className="flex items-center gap-7">
						{navLinks.map((l) => (
							<li key={l.to}>
								<NavLink to={l.to} end={l.end} className={linkClass(l)}>
									{l.label}
								</NavLink>
							</li>
						))}
					</ul>
				</nav>

				<div className="flex items-center gap-2">
					<Link to="/contact" className="btn-gold !px-4 !py-2 text-sm sm:!px-5">
						Book a visit
					</Link>
					<button
						ref={buttonRef}
						type="button"
						className="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-gray-100 lg:hidden"
						aria-expanded={open}
						aria-controls="mobile-menu"
						aria-label={open ? "Close menu" : "Open menu"}
						onClick={() => setOpen((o) => !o)}
					>
						{open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
					</button>
				</div>
			</div>

			<nav
				id="mobile-menu"
				aria-label="Mobile"
				hidden={!open}
				className="border-t border-gray-100 bg-white shadow-xl lg:hidden"
			>
				<ul className="mx-auto grid max-w-7xl gap-1 px-4 py-4 sm:px-6">
					{navLinks.map((l) => (
						<li key={l.to}>
							<NavLink
								to={l.to}
								end={l.end}
								className={({ isActive }) =>
									`block rounded-xl px-4 py-3 font-semibold ${activeFor(l, isActive) ? "bg-gold-50 text-gold-700" : "text-ink hover:bg-gray-50"}`
								}
							>
								{l.label}
							</NavLink>
						</li>
					))}
				</ul>
			</nav>
		</header>
	)
}

export default Navbar
