import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import poster from "../../assets/g1.jpg"
import { company, residencia } from "../../Data/site.js"
import { ArrowRightIcon, CubeIcon, ShieldIcon, WalletIcon } from "../ui/Icons"

/** WebGL is available and the device isn't asking us to save data. */
function canRender3D() {
	try {
		if (navigator.connection?.saveData) return false
		const c = document.createElement("canvas")
		return !!(c.getContext("webgl2") || c.getContext("webgl"))
	} catch {
		return false
	}
}

/**
 * Home hero: an interactive three.js master plan of a gated community
 * (drag to orbit, pointer parallax). The static poster image is server-rendered
 * so the hero looks complete before — or without — WebGL. three.js is loaded
 * only after the page is idle, so it never blocks first paint or hydration.
 */
const Hero3D = () => {
	const stageRef = useRef(null)
	const [ready, setReady] = useState(false)

	useEffect(() => {
		const el = stageRef.current
		if (!el || !canRender3D()) return
		let scene = null
		let cancelled = false
		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

		const start = () =>
			import("./cityScene.js").then(({ createCityScene }) => {
				if (cancelled) return
				scene = createCityScene(el, { reducedMotion, onReady: () => !cancelled && setReady(true) })
			})

		const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 600))
		const cancelIdle = window.cancelIdleCallback || clearTimeout
		const handle = idle(start, { timeout: 2500 })

		return () => {
			cancelled = true
			cancelIdle(handle)
			scene?.dispose()
		}
	}, [])

	return (
		<section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink text-white">
			<div className="absolute inset-0 -z-10">
				<img
					src={poster}
					alt=""
					aria-hidden="true"
					width="1600"
					height="847"
					fetchpriority="high"
					decoding="async"
					className={`h-full w-full object-cover transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-40"}`}
				/>
				<div ref={stageRef} className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`} />
				{/* Legibility scrim; pointer-events none so the canvas stays draggable */}
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(11,21,48,0.92)_0%,rgba(11,21,48,0.7)_38%,rgba(11,21,48,0.05)_75%)] max-lg:bg-[linear-gradient(180deg,rgba(11,21,48,0.88)_0%,rgba(11,21,48,0.55)_55%,rgba(11,21,48,0.9)_100%)]"
				/>
			</div>

			<div className="pointer-events-none mx-auto flex min-h-[calc(100svh-var(--nav-h))] max-w-7xl flex-col justify-center px-5 py-16 sm:px-8 lg:min-h-[min(820px,calc(100svh-var(--nav-h)))]">
				<div className="pointer-events-auto max-w-2xl">
					<p className="eyebrow !text-gold-200">Real estate developers in Lahore · {company.experienceYears}+ years</p>
					<h1 id="hero-title" className="mt-5 font-arvo text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl xl:text-7xl">
						Building trusted communities.{" "}
						<span className="text-gold-gradient sheen">Creating opportunities.</span>
					</h1>
					<p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
						RUDA-approved <strong className="font-semibold text-white">{residencia.name}</strong> plots on Lahore–Sheikhupura Road with
						20% booking and 36 easy monthly instalments — and luxury Meriton apartments in Bahria Town.
					</p>
					<div className="mt-9 flex flex-wrap gap-3">
						<Link to={residencia.path} className="btn-gold">
							Explore Residencia <ArrowRightIcon className="h-4 w-4" />
						</Link>
						<Link to="/contact" className="btn-ghost-light">
							Book a site visit
						</Link>
					</div>
					<ul className="mt-12 grid max-w-xl grid-cols-1 gap-4 text-sm text-white/80 sm:grid-cols-3">
						<li className="flex items-center gap-3">
							<ShieldIcon className="h-5 w-5 flex-none text-gold" /> RUDA &amp; LDA approved
						</li>
						<li className="flex items-center gap-3">
							<WalletIcon className="h-5 w-5 flex-none text-gold" /> 36-month instalments
						</li>
						<li className="flex items-center gap-3">
							<CubeIcon className="h-5 w-5 flex-none text-gold" /> 3D house designs
						</li>
					</ul>
				</div>
			</div>

			<p
				aria-hidden="true"
				className={`pointer-events-none absolute bottom-8 right-28 hidden rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs tracking-widest text-white/70 backdrop-blur transition-opacity duration-700 lg:block ${
					ready ? "opacity-100" : "opacity-0"
				}`}
			>
				DRAG TO EXPLORE THE MASTER PLAN
			</p>
		</section>
	)
}

export default Hero3D
