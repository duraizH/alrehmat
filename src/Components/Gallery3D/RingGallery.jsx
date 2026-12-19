import { useCallback, useEffect, useRef, useState } from "react"
import PropTypes from "prop-types"
import Lightbox from "../ui/Lightbox"
import { ArrowLeftIcon, ArrowRightIcon, PauseIcon, PlayIcon } from "../ui/Icons"

/**
 * Interactive 3D ring carousel (pure CSS 3D transforms — no WebGL needed).
 * - drag / swipe to spin with inertia, arrow buttons, ← → keys
 * - auto-rotates until the user interacts; pauses off-screen and on reduced motion
 * - clicking the front card opens the full-size image in a lightbox
 * All images are also listed in a visually-hidden list for crawlers and screen readers.
 */
const RingGallery = ({ images, label }) => {
	const n = images.length
	const step = 360 / n
	const stageRef = useRef(null)
	const ringRef = useRef(null)
	const lightbox = useRef(null)
	const cardRefs = useRef([])
	const state = useRef({ angle: 0, vel: 0, target: null, dragging: false, lastX: 0, moved: 0, auto: true, visible: false })
	const [active, setActive] = useState(0)
	const [playing, setPlaying] = useState(true)
	const [radius, setRadius] = useState(520)

	// Card ring radius from the stage width
	useEffect(() => {
		const el = stageRef.current
		const ro = new ResizeObserver(([e]) => {
			const w = e.contentRect.width
			const card = Math.min(w * 0.62, 340)
			setRadius(Math.round(card / 2 / Math.tan(Math.PI / n) + 30))
		})
		ro.observe(el)
		return () => ro.disconnect()
	}, [n])

	useEffect(() => {
		const s = state.current
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
		if (reduce) {
			s.auto = false
			setPlaying(false)
		}
		const io = new IntersectionObserver(([e]) => (s.visible = e.isIntersecting))
		io.observe(stageRef.current)

		let raf = 0
		let last = performance.now()
		let shown = -1
		const tick = (now) => {
			raf = requestAnimationFrame(tick)
			const dt = Math.min((now - last) / 1000, 0.05)
			last = now
			if (!s.visible) return
			if (s.target !== null) {
				const d = s.target - s.angle
				s.angle += d * Math.min(1, dt * 9)
				if (Math.abs(d) < 0.05) {
					s.angle = s.target
					s.target = null
				}
			} else if (!s.dragging) {
				s.vel *= Math.pow(0.04, dt)
				s.angle += s.vel * dt
				if (Math.abs(s.vel) < 4 && s.auto) s.angle -= 9 * dt
				else if (Math.abs(s.vel) < 4 && !s.auto) {
					// settle on the nearest card
					const snap = Math.round(s.angle / step) * step
					s.angle += (snap - s.angle) * Math.min(1, dt * 6)
				}
			}
			ringRef.current.style.transform = `translateZ(${-radius}px) rotateX(-6deg) rotateY(${s.angle}deg)`
			// Hide cards facing away (backface-visibility alone leaves edge slivers in some browsers)
			cardRefs.current.forEach((el, i) => {
				if (!el) return
				const rel = ((((i * step + s.angle) % 360) + 540) % 360) - 180
				const a = Math.abs(rel)
				el.style.opacity = a > 110 ? "0" : a > 80 ? String((110 - a) / 30) : "1"
				el.style.pointerEvents = a > 80 ? "none" : ""
			})
			const idx = ((Math.round(-s.angle / step) % n) + n) % n
			if (idx !== shown) {
				shown = idx
				setActive(idx)
			}
		}
		raf = requestAnimationFrame(tick)
		return () => {
			cancelAnimationFrame(raf)
			io.disconnect()
		}
	}, [n, step, radius])

	const stopAuto = () => {
		state.current.auto = false
		setPlaying(false)
	}

	const go = useCallback(
		(dir) => {
			const s = state.current
			s.auto = false
			setPlaying(false)
			s.vel = 0
			const base = s.target ?? Math.round(s.angle / step) * step
			s.target = base - dir * step
		},
		[step]
	)

	const toggle = () => {
		const s = state.current
		s.auto = !s.auto
		s.target = null
		setPlaying(s.auto)
	}

	const onPointerDown = (e) => {
		const s = state.current
		s.dragging = true
		s.lastX = e.clientX
		s.moved = 0
		s.downOnFront = !!e.target.closest("[data-front='true']")
		s.vel = 0
		s.target = null
		stopAuto()
		e.currentTarget.setPointerCapture(e.pointerId)
	}
	const onPointerMove = (e) => {
		const s = state.current
		if (!s.dragging) return
		const dx = e.clientX - s.lastX
		s.lastX = e.clientX
		s.moved += Math.abs(dx)
		s.angle += dx * 0.25
		s.vel = dx * 15
	}
	const onPointerUp = (e) => {
		const s = state.current
		s.dragging = false
		// treat as a click on the front card if barely moved
		if (e.type === "pointerup" && s.moved < 6 && s.downOnFront) lightbox.current?.open(active)
	}

	const onKeyDown = (e) => {
		if (e.key === "ArrowRight") {
			e.preventDefault()
			go(1)
		} else if (e.key === "ArrowLeft") {
			e.preventDefault()
			go(-1)
		} else if (e.key === "Enter" || e.key === " ") {
			e.preventDefault()
			lightbox.current?.open(active)
		}
	}

	return (
		<div className="relative">
			<div
				ref={stageRef}
				role="region"
				aria-roledescription="3D carousel"
				aria-label={`${label}. Use left and right arrow keys to rotate, Enter to enlarge.`}
				tabIndex={0}
				onKeyDown={onKeyDown}
				onPointerDown={onPointerDown}
				onPointerMove={onPointerMove}
				onPointerUp={onPointerUp}
				onPointerCancel={onPointerUp}
				className="ring-stage relative mx-auto h-[420px] w-full cursor-grab active:cursor-grabbing sm:h-[520px]"
			>
				<div className="absolute left-1/2 top-[46%] h-[300px] w-[min(62%,340px)] -translate-x-1/2 -translate-y-1/2 sm:h-[400px]">
					<div ref={ringRef} className="ring3d h-full w-full" style={{ transform: `translateZ(${-radius}px)` }}>
						{images.map((img, i) => (
							<figure
								key={img.slug}
								ref={(el) => (cardRefs.current[i] = el)}
								data-front={i === active}
								className={`ring-card transition-[filter] duration-300 ${i === active ? "" : "brightness-[0.55]"}`}
								style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)` }}
							>
								<img src={img.thumb} srcSet={img.srcSet} sizes="340px" alt={img.alt} loading="lazy" decoding="async" draggable="false" />
								<figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-10 text-sm font-medium text-white">
									{img.title}
								</figcaption>
							</figure>
						))}
					</div>
				</div>
				<div aria-hidden="true" className="ring-floor absolute bottom-6 left-1/2 h-16 w-[70%] -translate-x-1/2" />
			</div>

			<div className="mt-2 flex items-center justify-center gap-3">
				<button type="button" onClick={() => go(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 bg-white text-ink shadow-sm transition hover:border-gold hover:text-gold-700" aria-label="Previous design">
					<ArrowLeftIcon />
				</button>
				<button type="button" onClick={toggle} className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 bg-white text-ink shadow-sm transition hover:border-gold hover:text-gold-700" aria-label={playing ? "Pause rotation" : "Play rotation"}>
					{playing ? <PauseIcon /> : <PlayIcon />}
				</button>
				<button type="button" onClick={() => go(1)} className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 bg-white text-ink shadow-sm transition hover:border-gold hover:text-gold-700" aria-label="Next design">
					<ArrowRightIcon />
				</button>
				<button type="button" onClick={() => lightbox.current?.open(active)} className="btn-outline-ink ml-2 !py-2.5 text-sm">
					View full size
				</button>
			</div>
			<p aria-live="polite" className="mt-4 text-center text-sm text-gray-600">
				<span className="font-semibold text-ink">{images[active].title}</span> · {active + 1} / {n}
			</p>

			{/* Crawlable, accessible list of every design */}
			<ul className="sr-only">
				{images.map((img) => (
					<li key={img.slug}>
						<a href={img.large}>{img.alt}</a>
					</li>
				))}
			</ul>

			<Lightbox ref={lightbox} images={images} label={label} />
		</div>
	)
}

RingGallery.propTypes = {
	images: PropTypes.arrayOf(
		PropTypes.shape({
			slug: PropTypes.string.isRequired,
			thumb: PropTypes.string.isRequired,
			srcSet: PropTypes.string,
			large: PropTypes.string.isRequired,
			alt: PropTypes.string.isRequired,
			title: PropTypes.string,
		})
	).isRequired,
	label: PropTypes.string.isRequired,
}

export default RingGallery
