import { Link } from "react-router-dom"
import Seo from "../seo/Seo"
import { breadcrumbSchema } from "../seo/schema"
import { company } from "../Data/site.js"
import PageHero from "../Components/PageHero/PageHero"
import experienceImg from "../assets/experience.webp"
import communityImg from "../assets/community.webp"
import clientImg from "../assets/client.webp"
import heroImg from "../assets/teamwork.jpeg"

const crumbs = [
	{ name: "Home", path: "/" },
	{ name: "About us", path: "/about" },
]

const pillars = [
	{
		img: experienceImg,
		alt: "Two site engineers in hard hats reviewing construction plans",
		title: "Protecting our people",
		text: "Our people are the lifeblood of Al-Rehmat. A deeply ingrained safety culture educates, promotes and regulates occupational health and safety across every site — because a safe site creates efficient teams.",
	},
	{
		img: communityImg,
		alt: "House under construction with a telehandler lifting materials on site",
		title: "Building communities with excellence",
		text: "Specialists in construction, business, finance, design and property development work together to deliver full-scale construction services. We recruit and nurture the best people in the industry.",
	},
	{
		img: clientImg,
		alt: "Client meeting around a conference table",
		title: "Client care",
		text: "Delivering on time and to the highest quality is only the beginning. Our client care process makes every plot or residence handover smooth, with clear communication at every step.",
	},
]

const About = () => (
	<>
		<Seo path="/about" pageType="AboutPage" schemas={[breadcrumbSchema(crumbs)]} />
		<PageHero
			crumbs={crumbs}
			image={heroImg}
			eyebrow={`${company.experienceYears}+ years in Lahore real estate`}
			title="A unique approach to property development"
			intro={`${company.name} has spent over two decades developing and building design-driven residential and land development projects in some of Lahore's finest locations.`}
		/>

		<section aria-labelledby="story-title" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1fr] lg:py-28">
			<div className="reveal">
				<p className="eyebrow">Our story</p>
				<h2 id="story-title" className="mt-4 font-arvo text-3xl font-bold leading-tight text-ink sm:text-4xl">
					Invested commercially and intellectually in every project
				</h2>
			</div>
			<div className="reveal space-y-5 leading-relaxed text-gray-600">
				<p>
					With an unparalleled track record, Al-Rehmat is invested in the projects we develop and build on behalf of our community and
					culture. Our reputation rests on a resolute commitment to quality, consistent delivery and a vision of long-term success.
				</p>
				<p>
					That attitude shapes how we act as a business, how we develop and build, and what we demand of ourselves and our partners.
					We celebrate the new and the next — creating residences that leave a lasting impression you&apos;ll return to time and
					again.
				</p>
				<p className="border-l-2 border-gold pl-5 font-arvo text-lg italic text-ink">
					&ldquo;Wa ma tawfiqi illa billah — my success can only come from Allah.&rdquo;
					<span className="mt-2 block font-sans text-sm not-italic text-gray-500">— Al-Rehmat Developers, led by Chairman {company.chairman}</span>
				</p>
			</div>
		</section>

		<section aria-labelledby="values-title" className="surface-marble">
			<div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
				<p className="eyebrow">What we stand for</p>
				<h2 id="values-title" className="mt-4 font-arvo text-3xl font-bold leading-tight text-ink sm:text-4xl">
					Why choose Al-Rehmat
				</h2>
				<ul className="mt-12 grid gap-8 md:grid-cols-3">
					{pillars.map((p) => (
						<li key={p.title} className="reveal-tilt overflow-hidden rounded-3xl bg-white shadow-luxe">
							<img src={p.img} alt={p.alt} loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover" />
							<div className="p-7">
								<h3 className="font-arvo text-xl font-bold text-ink">{p.title}</h3>
								<p className="mt-3 text-sm leading-relaxed text-gray-600">{p.text}</p>
							</div>
						</li>
					))}
				</ul>
			</div>
		</section>

		<section className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8">
			<h2 className="font-arvo text-3xl font-bold text-ink sm:text-4xl">See our work for yourself</h2>
			<p className="mt-4 text-gray-600">Explore our current projects or book a guided site visit with our team.</p>
			<div className="mt-8 flex flex-wrap justify-center gap-3">
				<Link to="/projects" className="btn-gold">
					View projects
				</Link>
				<Link to="/contact" className="btn-outline-ink">
					Contact us
				</Link>
			</div>
		</section>
	</>
)

export default About
