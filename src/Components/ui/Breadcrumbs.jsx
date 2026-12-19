import PropTypes from "prop-types"
import { Link } from "react-router-dom"

/** Visible breadcrumb trail (pair with breadcrumbSchema() for BreadcrumbList JSON-LD). */
const Breadcrumbs = ({ items, light = false }) => (
	<nav aria-label="Breadcrumb" className="text-sm">
		<ol className={`flex flex-wrap items-center gap-2 ${light ? "text-white/70" : "text-gray-500"}`}>
			{items.map((it, i) => {
				const last = i === items.length - 1
				return (
					<li key={it.path} className="flex items-center gap-2">
						{last ? (
							<span aria-current="page" className={light ? "text-gold-200" : "text-ink font-medium"}>
								{it.name}
							</span>
						) : (
							<>
								<Link to={it.path} className="hover:text-gold transition-colors">
									{it.name}
								</Link>
								<span aria-hidden="true">/</span>
							</>
						)}
					</li>
				)
			})}
		</ol>
	</nav>
)

Breadcrumbs.propTypes = {
	items: PropTypes.arrayOf(PropTypes.shape({ name: PropTypes.string, path: PropTypes.string })).isRequired,
	light: PropTypes.bool,
}

export default Breadcrumbs
