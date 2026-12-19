import { useRef } from "react"
import Seo from "../seo/Seo"
import { breadcrumbSchema, faqSchema, imageGallerySchema, residenciaSchema } from "../seo/schema"
import { company, residencia, residenciaFaqs } from "../Data/site.js"
import { brochurePages, residenciaRenders } from "../Data/residencia3d.js"
import PageHero from "../Components/PageHero/PageHero"
import RingGallery from "../Components/Gallery3D/RingGallery"
import ContactForm from "../Components/ContactForm/ContactForm"
import Faq from "../Components/ui/Faq"
import Lightbox from "../Components/ui/Lightbox"
import { CheckIcon, ClockIcon, HomeIcon, MosqueIcon, PinIcon, RoadIcon, SchoolIcon, ShieldIcon, TreeIcon } from "../Components/ui/Icons"
import heroImg from "../assets/royal-residencia/royal1.webp"
import plotImg from "../assets/royal-residencia/royalPlot.webp"

const PATH = residencia.path
const crumbs = [
	{ name: "Home", path: "/" },
	{ name: "Projects", path: "/projects" },
	{ name: residencia.name, path: PATH },
]

const amenityIcons = [ShieldIcon, ClockIcon, MosqueIcon, TreeIcon, SchoolIcon, RoadIcon]

const brochureImages = brochurePages.map((p) => ({ ...p, alt: p.caption, title: p.caption }))

const plan = residencia.paymentPlan
const planRows = [
	["Booking", plan.booking],
	["Instalments", plan.instalments],
	["Development charges", plan.developmentCharges],
	["Form & processing fee", plan.processingFee],
	["Corner / boulevard / park-facing", plan.preferentialLocation],
	["Full upfront payment", plan.upfrontDiscount],
]

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(residencia.location.mapQuery)}&output=embed`

const RoyalResidenciaPage = () => {
	const brochureLb = useRef(null)

	return (
		<>
			<Seo
				path={PATH}
				pageType="ItemPage"
				schemas={[
					residenciaSchema([heroImg, ...residenciaRenders.slice(0, 4).map((r) => r.large)].filter((s) => s.startsWith("/"))),
					breadcrumbSchema(crumbs),
					faqSchema(residenciaFaqs),
					imageGallerySchema({ name: `${residencia.name} 3D house designs`, path: `${PATH}#house-designs`, images: residenciaRenders }),
				]}
			/>

			<PageHero
				crumbs={crumbs}
				image={heroImg}
				eyebrow="RUDA approved · Lahore–Sheikhupura Road"
				title={
					<>
						{residencia.name}: <span className="text-gold-gradient">plots on easy instalments</span> in Lahore
					</>
				}
				intro={residencia.summary}
			>
				<div className="mt-9 flex flex-wrap gap-3">
					<a href="#payment-plan" className="btn-gold">
						See payment plan
					</a>
					<a href="#house-designs" className="btn-ghost-light">
						Explore 3D house designs
					</a>
				</div>
				<dl className="mt-12 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
					{[
						["Plot sizes", "3 – 10 Marla"],
						["Booking", "20%"],
						["Instalments", "36 months"],
						["Approval", "RUDA NOC"],
					].map(([k, v]) => (
						<div key={k} className="border-l-2 border-gold/60 pl-4">
							<dt className="text-xs uppercase tracking-widest text-white/55">{k}</dt>
							<dd className="mt-1 font-arvo text-xl font-bold sm:text-2xl">{v}</dd>
						</div>
					))}
				</dl>
			</PageHero>

			{/* Overview */}
			<section aria-labelledby="overview-title" className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
				<div className="reveal">
					<p className="eyebrow">Overview</p>
					<h2 id="overview-title" className="mt-4 font-arvo text-3xl font-bold leading-tight text-ink sm:text-4xl">
						A secure, affordable gated community near Shahdara
					</h2>
					<p className="mt-5 leading-relaxed text-gray-600">
						{residencia.name} sits {residencia.location.summary.replace(", Lahore, Punjab, Pakistan", "")} — minutes from the
						Lahore–Islamabad Motorway, Ring Road and the Ravi Urban Development area. It is an approved project of the{" "}
						<strong className="text-ink">Ravi Urban Development Authority (RUDA)</strong>, with EPA and WAPDA approvals, so your
						investment is legally protected.
					</p>
					<ul className="mt-8 grid gap-3 sm:grid-cols-2">
						{[residencia.approval.split(" — ")[0], ...residencia.otherApprovals.slice(0, 2).map((a) => a.split(" — ")[0]), ...residencia.services.slice(0, 1)].map(
							(t) => (
								<li key={t} className="flex gap-3 text-sm text-gray-700">
									<CheckIcon className="mt-0.5 h-5 w-5 flex-none text-gold-600" />
									{t}
								</li>
							)
						)}
					</ul>
				</div>
				<div className="reveal-tilt relative">
					<img
						src={plotImg}
						alt="Illustrative render of homes, green lawns and paved streets at Al-Rehmat Residencia"
						width="1600"
						height="900"
						loading="lazy"
						decoding="async"
						className="w-full rounded-3xl shadow-luxe"
					/>
					<div className="absolute -bottom-6 -left-4 hidden rounded-2xl bg-ink px-6 py-4 text-white shadow-luxe sm:block">
						<p className="text-xs uppercase tracking-widest text-gold-200">Plot sizes</p>
						<p className="font-arvo text-lg font-bold">{residencia.plotSizes.join(" · ")}</p>
					</div>
				</div>
			</section>

			{/* Payment plan */}
			<section id="payment-plan" aria-labelledby="plan-title" className="surface-marble">
				<div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:py-28">
					<div className="reveal">
						<p className="eyebrow">Payment plan</p>
						<h2 id="plan-title" className="mt-4 font-arvo text-3xl font-bold leading-tight text-ink sm:text-4xl">
							Own a plot with 20% down and 3 years to pay
						</h2>
						<ul className="mt-8 grid gap-4">
							{plan.benefits.map((b) => (
								<li key={b} className="flex gap-3 text-gray-700">
									<CheckIcon className="mt-0.5 h-5 w-5 flex-none text-gold-600" />
									{b}
								</li>
							))}
						</ul>
						<p className="mt-8 text-sm text-gray-500">
							Prices change with availability — call{" "}
							<a href={`tel:${company.residenciaPhones[0].tel}`} className="font-semibold text-ink underline decoration-gold underline-offset-4">
								{company.residenciaPhones[0].display}
							</a>{" "}
							for today&apos;s rates.
						</p>
					</div>
					<div className="reveal overflow-hidden rounded-3xl bg-white shadow-luxe">
						<table className="w-full text-left text-sm sm:text-base">
							<caption className="sr-only">{residencia.name} payment plan</caption>
							<tbody>
								{planRows.map(([k, v]) => (
									<tr key={k} className="border-b border-gray-100 last:border-0">
										<th scope="row" className="w-2/5 bg-gold-50/60 px-5 py-4 align-top font-semibold text-ink sm:px-7">
											{k}
										</th>
										<td className="px-5 py-4 text-gray-700 sm:px-7">{v}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
			</section>

			{/* 3D house designs */}
			<section id="house-designs" aria-labelledby="designs-title" className="overflow-hidden py-20 lg:py-28">
				<div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
					<p className="eyebrow justify-center">Interactive 3D gallery</p>
					<h2 id="designs-title" className="mt-4 font-arvo text-3xl font-bold leading-tight text-ink sm:text-4xl">
						Choose your dream home elevation
					</h2>
					<p className="mt-5 leading-relaxed text-gray-600">
						Drag to spin through sample 3D house designs for {residencia.name} — modern glass-and-stone, Spanish villas and classic
						facades. Our architects will adapt any design to your plot size.
					</p>
				</div>
				<div className="mt-10">
					<RingGallery images={residenciaRenders} label={`${residencia.name} 3D house designs`} />
				</div>
			</section>

			{/* Amenities */}
			<section aria-labelledby="amenities-title" className="bg-ink text-white">
				<div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
					<div className="reveal max-w-2xl">
						<p className="eyebrow !text-gold-200">Amenities</p>
						<h2 id="amenities-title" className="mt-4 font-arvo text-3xl font-bold leading-tight sm:text-4xl">
							Everything a family needs, inside the gate
						</h2>
					</div>
					<ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{residencia.amenities.map((a, i) => {
							const Icon = amenityIcons[i] || HomeIcon
							return (
								<li key={a.name} className="reveal rounded-2xl border border-white/10 bg-white/[0.04] p-6">
									<span className="grid h-12 w-12 place-items-center rounded-xl bg-gold/15 text-gold">
										<Icon className="h-6 w-6" />
									</span>
									<h3 className="mt-5 font-arvo text-lg font-bold">{a.name}</h3>
									<p className="mt-2 text-sm leading-relaxed text-white/70">{a.note}</p>
								</li>
							)
						})}
					</ul>
				</div>
			</section>

			{/* Location */}
			<section id="location" aria-labelledby="location-title" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
				<div className="reveal">
					<p className="eyebrow">Location</p>
					<h2 id="location-title" className="mt-4 font-arvo text-3xl font-bold leading-tight text-ink sm:text-4xl">
						Prime connectivity on Lahore–Sheikhupura Road
					</h2>
					<p className="mt-5 flex gap-3 leading-relaxed text-gray-600">
						<PinIcon className="mt-1 h-5 w-5 flex-none text-gold-600" />
						{residencia.location.summary}
					</p>
					<ul className="mt-8 grid gap-3 sm:grid-cols-2">
						{residencia.connectivity.map((c) => (
							<li key={c.place} className="rounded-2xl border border-gray-200 p-5">
								<p className="font-arvo text-2xl font-bold text-gold-700">{c.time}</p>
								<p className="mt-1 text-sm text-gray-600">to {c.place}</p>
							</li>
						))}
					</ul>
					<h3 className="mt-10 font-semibold text-ink">Nearby landmarks</h3>
					<ul className="mt-3 flex flex-wrap gap-2">
						{residencia.landmarks.map((l) => (
							<li key={l.name} className="rounded-full bg-gold-50 px-3 py-1.5 text-sm text-gold-700" title={l.note}>
								{l.name}
							</li>
						))}
					</ul>
				</div>
				<div className="reveal min-h-[360px] overflow-hidden rounded-3xl shadow-luxe">
					<iframe
						title={`Map: ${residencia.name} location on Lahore–Sheikhupura Road`}
						src={mapSrc}
						className="h-full min-h-[360px] w-full border-0"
						loading="lazy"
						referrerPolicy="no-referrer-when-downgrade"
						sandbox="allow-scripts allow-same-origin allow-popups"
					/>
				</div>
			</section>

			{/* Brochure */}
			<section aria-labelledby="brochure-title" className="surface-marble overflow-hidden py-20 lg:py-24">
				<div className="mx-auto max-w-7xl px-5 sm:px-8">
					<p className="eyebrow">Brochure</p>
					<h2 id="brochure-title" className="mt-4 font-arvo text-3xl font-bold leading-tight text-ink sm:text-4xl">
						Browse the official {residencia.name} brochure
					</h2>
					<p className="mt-3 text-sm text-gray-500">Swipe or scroll sideways · tap a page to enlarge</p>
				</div>
				<ul className="coverflow mt-6" aria-label="Brochure pages">
					{brochureImages.map((p, i) => (
						<li key={p.thumb}>
							<button
								type="button"
								onClick={() => brochureLb.current?.open(i)}
								className="block w-full overflow-hidden rounded-2xl bg-white shadow-luxe"
								aria-label={`Enlarge brochure page ${i + 1}: ${p.caption}`}
							>
								<img src={p.thumb} alt={p.caption} width="640" height="452" loading="lazy" decoding="async" className="aspect-[1.414] w-full object-cover" />
							</button>
						</li>
					))}
				</ul>
				<Lightbox ref={brochureLb} images={brochureImages} label={`${residencia.name} brochure`} />
			</section>

			{/* FAQ */}
			<section aria-labelledby="faq-title" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
				<div>
					<p className="eyebrow">FAQ</p>
					<h2 id="faq-title" className="mt-4 font-arvo text-3xl font-bold leading-tight text-ink sm:text-4xl">
						{residencia.name} — frequently asked questions
					</h2>
				</div>
				<Faq items={residenciaFaqs} />
			</section>

			<ContactForm
				heading="Book your plot or a site visit"
				intro="Visit the site office near Millat Tractors on Sheikhupura Road, or let our sales team call you back with current availability."
				defaultInterest="Al-Rehmat Residencia — plots on instalments"
				showResidenciaPhones
			/>
		</>
	)
}

export default RoyalResidenciaPage
