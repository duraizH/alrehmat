import { Link } from "react-router-dom"
import Seo from "../seo/Seo"
import { faqSchema, organizationSchema, websiteSchema } from "../seo/schema"
import { company, homeFaqs, meriton, residencia } from "../Data/site.js"
import Hero3D from "../Components/Hero3D/Hero3D"
import ProjectCard from "../Components/ProjectCard/ProjectCard"
import ContactForm from "../Components/ContactForm/ContactForm"
import Faq from "../Components/ui/Faq"
import { BuildingIcon, CubeIcon, HomeIcon, ShieldIcon, UsersIcon, WalletIcon } from "../Components/ui/Icons"
import residenciaImg from "../assets/royal-residencia/royal1.webp"
import meritonImg from "../assets/meritonwebp/meritonbuilding.webp"
import interiorImg from "../assets/work/d2.jpg"

const stats = [
	{ value: `${company.experienceYears}+`, label: "Years of experience" },
	{ value: "2", label: "Approved projects in Lahore" },
	{ value: "36", label: "Monthly instalments" },
	{ value: "5%", label: "Discount on full payment" },
]

const reasons = [
	{ icon: ShieldIcon, title: "Legally approved", text: "Al-Rehmat Residencia is RUDA approved with EPA & WAPDA clearances; Meriton is LDA approved." },
	{ icon: WalletIcon, title: "Easy instalments", text: "Book with 20% and pay the rest over 36 months. Development charges get an extra year." },
	{ icon: CubeIcon, title: "3D house designs", text: "Choose from modern, Spanish and classic 3D elevations, adapted to your plot by our architects." },
	{ icon: HomeIcon, title: "Gated & secure", text: "Boundary wall, controlled entry, CCTV and 24/7 security staff for complete peace of mind." },
	{ icon: BuildingIcon, title: "Builders, not just sellers", text: "A construction company for two decades, with architects and engineers available to residents." },
	{ icon: UsersIcon, title: "Client care", text: "One team from booking to possession, with clear payment schedules and fast responses." },
]

const Home = () => (
	<>
		<Seo path="/" schemas={[organizationSchema(), websiteSchema(), faqSchema(homeFaqs)]} />
		<Hero3D />

		{/* Stats */}
		<section aria-label="Al-Rehmat in numbers" className="surface-marble">
			<dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-4 px-5 py-12 sm:px-8 lg:grid-cols-4">
				{stats.map((s) => (
					<div key={s.label} className="reveal flex flex-col px-4 py-4 text-center">
						<dt className="order-2 mt-1 text-xs font-medium uppercase tracking-widest text-gray-500">{s.label}</dt>
						<dd className="font-arvo text-4xl font-bold text-ink sm:text-5xl">{s.value}</dd>
					</div>
				))}
			</dl>
		</section>

		{/* Projects */}
		<section aria-labelledby="projects-title" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
			<div className="reveal max-w-3xl">
				<p className="eyebrow">Our projects</p>
				<h2 id="projects-title" className="mt-4 font-arvo text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-5xl">
					Plots on instalments &amp; luxury apartments in Lahore
				</h2>
				<p className="mt-5 text-gray-600 leading-relaxed">
					From an affordable RUDA-approved housing society on Sheikhupura Road to serviced apartments, offices and shops in Bahria
					Town — every Al-Rehmat project is legally approved and built by our own construction team.
				</p>
			</div>
			<div className="mt-12 grid gap-8 md:grid-cols-2">
				<div className="reveal-tilt">
					<ProjectCard
						to={residencia.path}
						image={residenciaImg}
						width={1600}
						height={900}
						imageAlt="Illustrative render of modern homes at Al-Rehmat Residencia, Lahore–Sheikhupura Road"
						badge="Bookings open"
						title={residencia.name}
						location="Lahore–Sheikhupura Road · RUDA approved"
						points={["3, 3.5, 5, 7 & 10 Marla residential plots", "20% booking, 36 monthly instalments", "5 min from Lahore–Islamabad Motorway (M-2)"]}
					/>
				</div>
				<div className="reveal-tilt">
					<ProjectCard
						to={meriton.path}
						image={meritonImg}
						width={986}
						height={1011}
						imageAlt="Meriton Apartments building elevation on Aziz Bhatti Avenue, Bahria Town Lahore"
						badge="LDA approved"
						title={meriton.name}
						location="Bahria Town, Lahore"
						points={["Luxury & serviced apartments", "Offices and shops on 100 ft avenue", "Roof-top garden, valet parking, CCTV"]}
					/>
				</div>
			</div>
		</section>

		{/* Why us */}
		<section aria-labelledby="why-title" className="bg-ink text-white">
			<div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-28">
				<div className="reveal">
					<p className="eyebrow !text-gold-200">Why Al-Rehmat</p>
					<h2 id="why-title" className="mt-4 font-arvo text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
						A Lahore developer you can build a future with
					</h2>
					<p className="mt-5 leading-relaxed text-white/75">
						For over {company.experienceYears} years {company.name} has designed and built residential and land development projects
						across Lahore. We invest our own capital and reputation in every project — and stay with our clients long after handover.
					</p>
					<div className="relative mt-10 overflow-hidden rounded-3xl">
						<img src={interiorImg} alt="Luxury living room interior with a gold chandelier and marble fireplace" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
						<div aria-hidden="true" className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl" />
					</div>
					<Link to="/about" className="btn-ghost-light mt-8">
						About our company
					</Link>
				</div>
				<ul className="grid gap-5 sm:grid-cols-2">
					{reasons.map(({ icon: Icon, title, text }) => (
						<li key={title} className="reveal rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-gold/50 hover:bg-white/[0.07]">
							<span className="grid h-12 w-12 place-items-center rounded-xl bg-gold/15 text-gold">
								<Icon className="h-6 w-6" />
							</span>
							<h3 className="mt-5 font-arvo text-lg font-bold">{title}</h3>
							<p className="mt-2 text-sm leading-relaxed text-white/70">{text}</p>
						</li>
					))}
				</ul>
			</div>
		</section>

		{/* FAQ */}
		<section aria-labelledby="faq-title" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
			<div className="reveal">
				<p className="eyebrow">FAQ</p>
				<h2 id="faq-title" className="mt-4 font-arvo text-3xl font-bold leading-tight text-ink sm:text-4xl">
					Questions buyers ask us
				</h2>
				<p className="mt-5 text-gray-600 leading-relaxed">
					Can&apos;t find your answer? Call <a className="font-semibold text-ink underline decoration-gold underline-offset-4" href={`tel:${company.phones[0].tel}`}>{company.phones[0].display}</a> or message us on WhatsApp.
				</p>
			</div>
			<Faq items={homeFaqs} className="reveal" />
		</section>

		<ContactForm />
	</>
)

export default Home
