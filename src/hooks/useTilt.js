import { useEffect, useRef } from "react"

/**
 * Pointer-driven 3D tilt. Sets CSS custom properties on the element
 * (consumed by the `.tilt` class in index.css). Disabled for touch-only
 * devices and users who prefer reduced motion.
 */
export default function useTilt({ max = 10 } = {}) {
	const ref = useRef(null)

	useEffect(() => {
		const el = ref.current
		if (!el) return
		const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
		if (!fine || reduce) return

		let frame = 0
		const onMove = (e) => {
			const r = el.getBoundingClientRect()
			const px = (e.clientX - r.left) / r.width
			const py = (e.clientY - r.top) / r.height
			cancelAnimationFrame(frame)
			frame = requestAnimationFrame(() => {
				el.classList.add("is-tilting")
				el.style.setProperty("--ry", `${(px - 0.5) * 2 * max}deg`)
				el.style.setProperty("--rx", `${(0.5 - py) * 2 * max}deg`)
				el.style.setProperty("--mx", `${px * 100}%`)
				el.style.setProperty("--my", `${py * 100}%`)
			})
		}
		const onLeave = () => {
			cancelAnimationFrame(frame)
			el.classList.remove("is-tilting")
			el.style.setProperty("--rx", "0deg")
			el.style.setProperty("--ry", "0deg")
		}
		el.addEventListener("pointermove", onMove)
		el.addEventListener("pointerleave", onLeave)
		return () => {
			cancelAnimationFrame(frame)
			el.removeEventListener("pointermove", onMove)
			el.removeEventListener("pointerleave", onLeave)
		}
	}, [max])

	return ref
}
