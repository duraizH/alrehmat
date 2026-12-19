import Seo from "../seo/Seo"
import { breadcrumbSchema } from "../seo/schema"
import { meriton, residencia } from "../Data/site.js"
import PageHero from "../Components/PageHero/PageHero"
import ProjectCard from "../Components/ProjectCard/ProjectCard"
import ContactForm from "../Components/ContactForm/ContactForm"
import residenciaImg from "../assets/royal-residencia/royal1.webp"
import meritonImg from "../assets/meritonwebp/meritonbuilding.webp"

const crumbs = [
	{ name: "Home", path: "/" },
	{ name: "Projects", path: "/projects" },
]

const Projects = () => (
	<>
		<Seo path="/projects" pageType="CollectionPage" schemas={[breadcrumbSchema(crumbs)]} />
		<PageHero
			crumbs={crumbs}
			eyebrow="Our projects"
			title="Real estate projects in Lahore"
			intro="Two legally approved Al-Rehmat projects: an affordable gated housing society on Lahore–Sheikhupura Road and a luxury apartment building in Bahria Town."
		/>
		<section aria-label="Projects" className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-2 lg:py-24">
			<div className="reveal-tilt">
				<ProjectCard
					headingLevel="h2"
					to={residencia.path}
					image={residenciaImg}
					width={1600}
					height={900}
					imageAlt="Illustrative render of modern homes at Al-Rehmat Residencia, Lahore–Sheikhupura Road"
					badge="RUDA approved · Bookings open"
					title={residencia.name}
					location={residencia.location.area}
					points={[
						`${residencia.plotSizes.join(", ")} plots`,
						"20% booking, balance in 36 monthly instalments",
						"Gated community with mosque, parks & 24/7 security",
						"3D house elevation designs available",
					]}
				/>
			</div>
			<div className="reveal-tilt">
				<ProjectCard
					headingLevel="h2"
					to={meriton.path}
					image={meritonImg}
					width={986}
					height={1011}
					imageAlt="Meriton Apartments building elevation, Bahria Town Lahore"
					badge="LDA approved"
					title={meriton.name}
					location={meriton.location.area}
					points={[
						meriton.units.join(", "),
						"Main 100 ft Maj. Aziz Bhatti Avenue",
						"Roof-top garden, high-speed elevators, valet parking",
						"Easy instalment plans",
					]}
				/>
			</div>
		</section>
		<ContactForm heading="Not sure which project suits you?" intro="Tell us your budget and plans — our team will recommend the right plot or apartment and share current prices." />
	</>
)

export default Projects
