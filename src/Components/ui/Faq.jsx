import PropTypes from "prop-types"

/** Visible FAQ list (pair with faqSchema() on the page for FAQPage JSON-LD). */
const Faq = ({ items, className = "" }) => (
	<div className={`faq ${className}`}>
		{items.map((f, i) => (
			<details key={f.q} open={i === 0}>
				<summary>
					<h3 className="text-base sm:text-lg font-semibold">{f.q}</h3>
				</summary>
				<p className="pb-6 pr-10 text-gray-600 leading-relaxed">{f.a}</p>
			</details>
		))}
	</div>
)

Faq.propTypes = {
	items: PropTypes.arrayOf(PropTypes.shape({ q: PropTypes.string, a: PropTypes.string })).isRequired,
	className: PropTypes.string,
}

export default Faq
