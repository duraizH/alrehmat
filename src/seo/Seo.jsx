import PropTypes from "prop-types"
import { Helmet } from "react-helmet-async"
import { SITE_URL, company, routeMeta } from "../Data/site.js"
import { webPageSchema } from "./schema.js"

// Escape "<" so a value containing "</script>" can never break out of the JSON-LD block.
const safeJson = (obj) => JSON.stringify(obj).replace(/</g, "\\u003c")

const abs = (p) => (p.startsWith("http") ? p : `${SITE_URL}${p}`)

/**
 * Per-page SEO: title, description, canonical, Open Graph, Twitter and JSON-LD.
 * Defaults come from the route table in src/Data/site.js so metadata lives in one place.
 */
const Seo = ({ path, title, description, image, noindex = false, schemas = [], pageType = "WebPage" }) => {
	const meta = routeMeta(path) || {}
	const t = title || meta.title || company.name
	const d = description || meta.description || company.shortDescription
	const img = abs(image || meta.image || "/og-image.jpg")
	const url = abs(path === "/" ? "/" : path)

	const allSchemas = noindex ? [] : [webPageSchema({ path, title: t, description: d, image: img, type: pageType }), ...schemas]

	return (
		<Helmet prioritizeSeoTags>
			<title>{t}</title>
			<meta name="description" content={d} />
			<meta
				name="robots"
				content={noindex ? "noindex, follow" : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"}
			/>
			{!noindex && <link rel="canonical" href={url} />}

			<meta property="og:site_name" content={company.name} />
			<meta property="og:type" content="website" />
			<meta property="og:locale" content="en_PK" />
			<meta property="og:url" content={url} />
			<meta property="og:title" content={t} />
			<meta property="og:description" content={d} />
			<meta property="og:image" content={img} />
			<meta property="og:image:width" content="1200" />
			<meta property="og:image:height" content="630" />
			<meta property="og:image:alt" content={t} />

			<meta name="twitter:card" content="summary_large_image" />
			<meta name="twitter:title" content={t} />
			<meta name="twitter:description" content={d} />
			<meta name="twitter:image" content={img} />

			{allSchemas.map((s, i) => (
				<script key={i} type="application/ld+json">
					{safeJson(s)}
				</script>
			))}
		</Helmet>
	)
}

Seo.propTypes = {
	path: PropTypes.string.isRequired,
	title: PropTypes.string,
	description: PropTypes.string,
	image: PropTypes.string,
	noindex: PropTypes.bool,
	schemas: PropTypes.arrayOf(PropTypes.object),
	pageType: PropTypes.string,
}

export default Seo
