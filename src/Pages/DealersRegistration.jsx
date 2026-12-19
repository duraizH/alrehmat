import Seo from "../seo/Seo"
import { breadcrumbSchema } from "../seo/schema"
import { company } from "../Data/site.js"
import PageHero from "../Components/PageHero/PageHero"
import LeadForm from "../Components/LeadForm/LeadForm"
import { HomeIcon, ShieldIcon, UsersIcon, CheckIcon } from "../Components/ui/Icons"

const crumbs = [
	{ name: "Home", path: "/" },
	{ name: "Dealers registration", path: "/registration" },
]

const offers = [
	{ icon: HomeIcon, title: "Plot sales", text: "Discover and sell plots in prime, RUDA-approved locations with Al-Rehmat Developers." },
	{ icon: ShieldIcon, title: "Exclusive sector sales rights", text: "Secure exclusive rights to market and sell an entire sector of Al-Rehmat Residencia." },
	{ icon: UsersIcon, title: "Investor bulk sales", text: "Explore bulk-sale opportunities for investors — your partner in real estate success." },
]

const DealersRegistration = () => (
	<>
		<Seo path="/registration" schemas={[breadcrumbSchema(crumbs)]} />
		<PageHero
			crumbs={crumbs}
			eyebrow="Dealers & investors"
			title="Partner with Al-Rehmat Developers"
			intro="We welcome dealers and investors to join us on the road to prosperity, with business propositions tailored through thorough homework and due diligence."
		/>

		<section aria-labelledby="offers-title" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
			<h2 id="offers-title" className="font-arvo text-3xl font-bold text-ink sm:text-4xl">
				Our exclusive business offerings
			</h2>
			<ul className="mt-10 grid gap-6 md:grid-cols-3">
				{offers.map(({ icon: Icon, title, text }) => (
					<li key={title} className="reveal-tilt rounded-3xl border border-gold/30 bg-gradient-to-br from-gold-50 to-white p-8 shadow-sm">
						<span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-gold">
							<Icon className="h-6 w-6" />
						</span>
						<h3 className="mt-6 font-arvo text-xl font-bold text-ink">{title}</h3>
						<p className="mt-3 text-sm leading-relaxed text-gray-600">{text}</p>
					</li>
				))}
			</ul>
		</section>

		<section aria-labelledby="register-title" className="bg-ink text-white">
			<div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-28">
				<div>
					<p className="eyebrow !text-gold-200">Register</p>
					<h2 id="register-title" className="mt-4 font-arvo text-3xl font-bold leading-tight sm:text-4xl">
						Register your interest as a dealer or investor
					</h2>
					<ul className="mt-8 grid gap-4 text-white/80">
						{["Propositions tailored to your needs", "Projects with RUDA and LDA approvals", "Direct contact with our sales team", `${company.experienceYears}+ years of developer track record`].map((t) => (
							<li key={t} className="flex gap-3">
								<CheckIcon className="mt-0.5 h-5 w-5 flex-none text-gold" />
								{t}
							</li>
						))}
					</ul>
				</div>
				<div className="rounded-3xl bg-white p-6 text-ink shadow-luxe sm:p-10">
					<LeadForm defaultInterest="Dealer / investor partnership" submitLabel="Register interest" />
				</div>
			</div>
		</section>
	</>
)

export default DealersRegistration
