import { useRef } from "react"
import Seo from "../seo/Seo"
import { breadcrumbSchema, faqSchema, meritonSchema } from "../seo/schema"
import { meriton, meritonFaqs } from "../Data/site.js"
import PageHero from "../Components/PageHero/PageHero"
import ContactForm from "../Components/ContactForm/ContactForm"
import Faq from "../Components/ui/Faq"
import Lightbox from "../Components/ui/Lightbox"
import useTilt from "../hooks/useTilt"
import { BuildingIcon, CheckIcon } from "../Components/ui/Icons"
import buildingImg from "../assets/meritonwebp/meritonbuilding.webp"
import floorPlanImg from "../assets/meritonwebp/11.webp"
import m1 from "../assets/meritonwebp2/m1.webp"
import m2 from "../assets/meritonwebp2/m2.webp"
import m3 from "../assets/meritonwebp2/m3.webp"
import m4 from "../assets/meritonwebp2/m4.webp"
import m5 from "../assets/meritonwebp2/m5.webp"
import m6 from "../assets/meritonwebp2/m6.webp"
import m7 from "../assets/meritonwebp2/m7.webp"
import m8 from "../assets/meritonwebp2/m8.webp"
import m9 from "../assets/meritonwebp2/m9.webp"
import m10 from "../assets/meritonwebp2/m10.webp"
import m11 from "../assets/meritonwebp2/m11.webp"
import m12 from "../assets/meritonwebp2/m12.webp"
import m13 from "../assets/meritonwebp2/m13.webp"
import m14 from "../assets/meritonwebp2/m14.webp"

const heroImg = m1
const PATH = meriton.path
const crumbs = [
	{ name: "Home", path: "/" },
	{ name: "Projects", path: "/projects" },
	{ name: meriton.name, path: PATH },
]

const interiors = [m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13, m14].map((src, i) => ({
	large: src,
	alt: `Meriton Apartments Bahria Town Lahore — interior view ${i + 1}`,
	title: `Interior ${i + 1}`,
}))

const highlights = [
	{ title: "Central Bahria Town location", text: "On the main 100 ft Maj. Aziz Bhatti Avenue, with easy access to shopping, dining and public transport." },
	{ title: "LDA approved", text: "A Lahore Development Authority approved project — built to code with an earthquake-resistant structure." },
	{ title: "Apartment variety", text: "Studio, one- and two-bedroom apartments plus commercial offices and shops to suit living or investment." },
	{ title: "Easy instalments", text: "Flexible instalment plans so you can secure your apartment without paying everything upfront." },
]

const Meriton = () => {
	const lb = useRef(null)
	const tiltRef = useTilt({ max: 6 })

	return (
		<>
			<Seo path={PATH} pageType="ItemPage" schemas={[meritonSchema([buildingImg, heroImg]), breadcrumbSchema(crumbs), faqSchema(meritonFaqs)]} />

			<PageHero
				crumbs={crumbs}
				image={heroImg}
				eyebrow="LDA approved · Bahria Town Lahore"
				title={
					<>
						{meriton.name}: <span className="text-gold-gradient">luxury apartments, offices &amp; shops</span> in Bahria Town
					</>
				}
				intro={meriton.summary}
			>
				<div className="mt-9 flex flex-wrap gap-3">
					<a href="#contact-form" className="btn-gold">
						Ask about availability
					</a>
					<a href="#interiors" className="btn-ghost-light">
						View interiors
					</a>
				</div>
			</PageHero>

			{/* Overview */}
			<section aria-labelledby="overview-title" className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
				<div ref={tiltRef} className="tilt reveal-tilt relative mx-auto max-w-lg overflow-hidden rounded-3xl shadow-luxe">
					<img src={buildingImg} alt="Meriton Apartments building elevation, Bahria Town Lahore" width="986" height="1011" loading="lazy" decoding="async" className="w-full" />
					<div className="tilt-glare" aria-hidden="true" />
				</div>
				<div className="reveal">
					<p className="eyebrow">About the project</p>
					<h2 id="overview-title" className="mt-4 font-arvo text-3xl font-bold leading-tight text-ink sm:text-4xl">
						Modern, elegant living in the heart of Bahria Town
					</h2>
					<p className="mt-5 leading-relaxed text-gray-600">
						Meriton offers an unrivalled residential and commercial experience. Every apartment, office and shop is planned to use
						space efficiently, with separate kitchen and lounge areas, premium finishes and resort-style shared facilities.
					</p>
					<ul className="mt-8 grid gap-5 sm:grid-cols-2">
						{highlights.map((h) => (
							<li key={h.title}>
								<h3 className="flex items-center gap-2 font-semibold text-ink">
									<BuildingIcon className="h-5 w-5 text-gold-600" /> {h.title}
								</h3>
								<p className="mt-1.5 text-sm leading-relaxed text-gray-600">{h.text}</p>
							</li>
						))}
					</ul>
				</div>
			</section>

			{/* Amenities & features */}
			<section aria-labelledby="amenities-title" className="bg-ink text-white">
				<div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
					<div className="reveal">
						<p className="eyebrow !text-gold-200">Amenities</p>
						<h2 id="amenities-title" className="mt-4 font-arvo text-3xl font-bold leading-tight sm:text-4xl">
							Hotel-style amenities
						</h2>
						<ul className="mt-8 grid grid-cols-2 gap-3">
							{meriton.amenities.map((a) => (
								<li key={a} className="rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm">
									{a}
								</li>
							))}
						</ul>
					</div>
					<div className="reveal">
						<p className="eyebrow !text-gold-200">Salient features</p>
						<h2 className="mt-4 font-arvo text-3xl font-bold leading-tight sm:text-4xl">Built to last</h2>
						<ul className="mt-8 grid gap-3 sm:grid-cols-2">
							{meriton.features.map((f) => (
								<li key={f} className="flex gap-3 text-sm text-white/80">
									<CheckIcon className="mt-0.5 h-4 w-4 flex-none text-gold" />
									{f}
								</li>
							))}
						</ul>
					</div>
				</div>
			</section>

			{/* Floor plan */}
			<section aria-labelledby="floorplan-title" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
				<p className="eyebrow">Floor plan</p>
				<h2 id="floorplan-title" className="mt-4 font-arvo text-3xl font-bold leading-tight text-ink sm:text-4xl">
					Meriton apartment floor plan
				</h2>
				<img src={floorPlanImg} alt="Meriton Apartments Bahria Town floor plan showing apartment, office and shop layouts" width="1600" height="1094" loading="lazy" decoding="async" className="mt-8 w-full rounded-3xl border border-gray-100 shadow-luxe" />
			</section>

			{/* Interiors */}
			<section id="interiors" aria-labelledby="interiors-title" className="surface-marble">
				<div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
					<p className="eyebrow">Gallery</p>
					<h2 id="interiors-title" className="mt-4 font-arvo text-3xl font-bold leading-tight text-ink sm:text-4xl">
						Inside Meriton
					</h2>
					<ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
						{interiors.map((img, i) => (
							<li key={img.large} className={i % 5 === 0 ? "col-span-2 row-span-2" : ""}>
								<button
									type="button"
									onClick={() => lb.current?.open(i)}
									className="group block h-full w-full overflow-hidden rounded-2xl"
									aria-label={`Enlarge ${img.alt}`}
								>
									<img src={img.large} alt={img.alt} loading="lazy" decoding="async" className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
								</button>
							</li>
						))}
					</ul>
					<Lightbox ref={lb} images={interiors} label="Meriton Apartments interiors" />
				</div>
			</section>

			{/* FAQ */}
			<section aria-labelledby="faq-title" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
				<div>
					<p className="eyebrow">FAQ</p>
					<h2 id="faq-title" className="mt-4 font-arvo text-3xl font-bold leading-tight text-ink sm:text-4xl">
						Meriton Bahria Town — FAQs
					</h2>
				</div>
				<Faq items={meritonFaqs} />
			</section>

			<ContactForm heading="Enquire about Meriton Apartments" defaultInterest="Meriton Apartments — apartment" />
		</>
	)
}

export default Meriton
