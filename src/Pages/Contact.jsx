import Seo from "../seo/Seo"
import { breadcrumbSchema, organizationSchema } from "../seo/schema"
import { company } from "../Data/site.js"
import ContactForm from "../Components/ContactForm/ContactForm"
import Breadcrumbs from "../Components/ui/Breadcrumbs"

const crumbs = [
	{ name: "Home", path: "/" },
	{ name: "Contact", path: "/contact" },
]

const office = company.offices[0]
const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(`${office.streetAddress}, ${office.addressLocality}`)}&output=embed`

const Contact = () => (
	<>
		<Seo path="/contact" pageType="ContactPage" schemas={[organizationSchema(), breadcrumbSchema(crumbs)]} />
		<div className="bg-ink px-5 pt-8 sm:px-8">
			<div className="mx-auto max-w-7xl">
				<Breadcrumbs items={crumbs} light />
			</div>
		</div>
		<ContactForm
			headingLevel="h1"
			eyebrow="Contact Al-Rehmat Developers"
			heading="Talk to our Lahore sales team"
			showResidenciaPhones
		/>
		<section aria-label="Head office map" className="h-[380px] w-full">
			<iframe
				title={`Map: ${office.name}, ${office.streetAddress}, Lahore`}
				src={mapSrc}
				className="h-full w-full border-0"
				loading="lazy"
				referrerPolicy="no-referrer-when-downgrade"
				sandbox="allow-scripts allow-same-origin allow-popups"
			/>
		</section>
	</>
)

export default Contact
