import PropTypes from "prop-types"
import Breadcrumbs from "../ui/Breadcrumbs"

/**
 * Dark navy page header used by inner pages: breadcrumbs, eyebrow, H1, intro.
 * Optional background image is decorative (alt text lives in page content).
 */
const PageHero = ({ eyebrow, title, intro, crumbs, image, children }) => (
	<section className="relative isolate overflow-hidden bg-ink text-white">
		{image && (
			<img
				src={image}
				alt=""
				aria-hidden="true"
				className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30"
				fetchpriority="high"
				decoding="async"
			/>
		)}
		<div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/60 via-ink/80 to-ink" />
		<div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-gold/25 blur-3xl float-slow" />
		<div className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pb-20 lg:pb-24 lg:pt-14">
			{crumbs && <Breadcrumbs items={crumbs} light />}
			{eyebrow && <p className="eyebrow mt-8 !text-gold-200">{eyebrow}</p>}
			<h1 className="mt-4 max-w-4xl font-arvo text-3xl font-bold leading-tight sm:text-4xl lg:text-6xl">{title}</h1>
			{intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{intro}</p>}
			{children}
		</div>
		<div className="gold-rule" aria-hidden="true" />
	</section>
)

PageHero.propTypes = {
	eyebrow: PropTypes.string,
	title: PropTypes.node.isRequired,
	intro: PropTypes.node,
	crumbs: PropTypes.arrayOf(PropTypes.shape({ name: PropTypes.string, path: PropTypes.string })),
	image: PropTypes.string,
	children: PropTypes.node,
}

export default PageHero
