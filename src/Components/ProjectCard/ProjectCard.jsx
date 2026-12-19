import PropTypes from "prop-types"
import { Link } from "react-router-dom"
import useTilt from "../../hooks/useTilt"
import { ArrowRightIcon, CheckIcon } from "../ui/Icons"

/** 3D tilt project card with pointer-follow glare and a floating badge layer. */
const ProjectCard = ({ to, image, imageAlt, width, height, badge, title, location, points, headingLevel = "h3" }) => {
	const ref = useTilt({ max: 7 })
	const H = headingLevel

	return (
		<Link to={to} className="group block rounded-[1.75rem] focus-visible:outline-offset-8" aria-label={`${title} — ${location}`}>
			<article ref={ref} className="tilt relative h-full overflow-hidden rounded-[1.75rem] bg-white shadow-luxe">
				<div className="relative aspect-[16/10] overflow-hidden">
					<img
						src={image}
						alt={imageAlt}
						width={width}
						height={height}
						loading="lazy"
						decoding="async"
						className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
					/>
					<div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
					<span className="tilt-pop absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink shadow">
						{badge}
					</span>
				</div>
				<div className="p-6 sm:p-8">
					<H className="font-arvo text-2xl font-bold text-ink">{title}</H>
					<p className="mt-1 text-sm font-medium text-gold-700">{location}</p>
					<ul className="mt-5 grid gap-2.5 text-sm text-gray-600">
						{points.map((p) => (
							<li key={p} className="flex gap-2.5">
								<CheckIcon className="mt-0.5 h-4 w-4 flex-none text-gold-600" />
								{p}
							</li>
						))}
					</ul>
					<span className="mt-7 inline-flex items-center gap-2 font-semibold text-ink transition-colors group-hover:text-gold-700">
						View project <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
					</span>
				</div>
				<div className="tilt-glare" aria-hidden="true" />
			</article>
		</Link>
	)
}

ProjectCard.propTypes = {
	to: PropTypes.string.isRequired,
	image: PropTypes.string.isRequired,
	imageAlt: PropTypes.string.isRequired,
	width: PropTypes.number,
	height: PropTypes.number,
	badge: PropTypes.string.isRequired,
	title: PropTypes.string.isRequired,
	location: PropTypes.string.isRequired,
	points: PropTypes.arrayOf(PropTypes.string).isRequired,
	headingLevel: PropTypes.oneOf(["h2", "h3"]),
}

export default ProjectCard
