import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react"
import PropTypes from "prop-types"
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from "./Icons"

/**
 * Accessible image lightbox built on the native <dialog> element:
 * - showModal() for top-layer, focus trapping and Esc to close
 * - closedby="any" for light dismiss, with a click-outside fallback for Safari
 * - arrow keys / buttons to move between images
 *
 * Usage: const lb = useRef(); lb.current.open(index)
 */
const Lightbox = forwardRef(function Lightbox({ images, label }, ref) {
	const dialogRef = useRef(null)
	const [index, setIndex] = useState(0)

	const open = useCallback((i) => {
		setIndex(i)
		const d = dialogRef.current
		if (d && !d.open) d.showModal()
	}, [])
	const close = useCallback(() => dialogRef.current?.close(), [])
	const step = useCallback((dir) => setIndex((i) => (i + dir + images.length) % images.length), [images.length])

	useImperativeHandle(ref, () => ({ open, close }), [open, close])

	useEffect(() => {
		const d = dialogRef.current
		if (!d) return
		const onKey = (e) => {
			if (e.key === "ArrowRight") step(1)
			if (e.key === "ArrowLeft") step(-1)
		}
		// Light-dismiss fallback for browsers without `closedby` support (Safari).
		const onClick = (e) => {
			if ("closedBy" in HTMLDialogElement.prototype) return
			if (e.target !== d) return
			const r = d.getBoundingClientRect()
			const inside = r.top <= e.clientY && e.clientY <= r.bottom && r.left <= e.clientX && e.clientX <= r.right
			if (!inside) d.close()
		}
		d.addEventListener("keydown", onKey)
		d.addEventListener("click", onClick)
		return () => {
			d.removeEventListener("keydown", onKey)
			d.removeEventListener("click", onClick)
		}
	}, [step])

	const img = images[index]

	return (
		<dialog ref={dialogRef} className="lightbox" closedby="any" aria-label={label}>
			{img && (
				<figure className="relative">
					<img
						key={img.large}
						src={img.large}
						alt={img.alt}
						width={img.width}
						height={img.height}
						className="block max-h-[82vh] w-auto max-w-[94vw] rounded-xl object-contain shadow-2xl"
						decoding="async"
					/>
					<figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-white/85">
						<span>{img.title}</span>
						<span className="tabular-nums text-white/60">
							{index + 1} / {images.length}
						</span>
					</figcaption>
				</figure>
			)}
			<button
				type="button"
				onClick={close}
				className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 grid h-11 w-11 place-items-center rounded-full bg-white text-ink shadow-lg hover:bg-gold-100"
				aria-label="Close"
			>
				<CloseIcon />
			</button>
			{images.length > 1 && (
				<>
					<button
						type="button"
						onClick={() => step(-1)}
						className="absolute left-2 top-1/2 -translate-y-1/2 grid h-12 w-12 place-items-center rounded-full bg-black/55 text-white backdrop-blur hover:bg-black/75"
						aria-label="Previous image"
					>
						<ArrowLeftIcon />
					</button>
					<button
						type="button"
						onClick={() => step(1)}
						className="absolute right-2 top-1/2 -translate-y-1/2 grid h-12 w-12 place-items-center rounded-full bg-black/55 text-white backdrop-blur hover:bg-black/75"
						aria-label="Next image"
					>
						<ArrowRightIcon />
					</button>
				</>
			)}
		</dialog>
	)
})

Lightbox.propTypes = {
	images: PropTypes.arrayOf(
		PropTypes.shape({
			large: PropTypes.string.isRequired,
			alt: PropTypes.string.isRequired,
			title: PropTypes.string,
			width: PropTypes.number,
			height: PropTypes.number,
		})
	).isRequired,
	label: PropTypes.string.isRequired,
}

export default Lightbox
