import { Link } from "react-router-dom"
import logo from "../../assets/logos.png"
import { company, residencia, meriton } from "../../Data/site.js"
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "../ui/Icons"

const Footer = () => {
	const year = new Date().getFullYear()

	return (
		<footer className="bg-[#070e22] text-white/75">
			<div className="gold-rule" aria-hidden="true" />
			<div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
				<div className="lg:col-span-1">
					<Link to="/" aria-label="Al-Rehmat Developers — home" className="inline-block rounded-lg bg-white px-3 py-2">
						<img src={logo} alt="Al-Rehmat Developers" width="1385" height="269" className="h-8 w-auto" loading="lazy" decoding="async" />
					</Link>
					<p className="mt-5 text-sm leading-relaxed">
						{company.name} is a Lahore real estate developer with {company.experienceYears}+ years of experience, building
						RUDA-approved {residencia.name} on Sheikhupura Road and {meriton.name} in Bahria Town.
					</p>
					<div className="mt-6 flex gap-3">
						<a
							href={company.social.facebook}
							target="_blank"
							rel="noopener noreferrer"
							aria-label="Al-Rehmat Developers on Facebook"
							className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-gold transition hover:bg-gold hover:text-ink"
						>
							<FacebookIcon />
						</a>
						<a
							href={company.social.instagram}
							target="_blank"
							rel="noopener noreferrer"
							aria-label="Al-Rehmat Developers on Instagram"
							className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-gold transition hover:bg-gold hover:text-ink"
						>
							<InstagramIcon />
						</a>
						<a
							href={`https://wa.me/${company.whatsapp.number}`}
							target="_blank"
							rel="noopener noreferrer"
							aria-label="Chat with Al-Rehmat Developers on WhatsApp"
							className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-gold transition hover:bg-gold hover:text-ink"
						>
							<WhatsAppIcon />
						</a>
					</div>
				</div>

				<nav aria-label="Projects">
					<p className="font-arvo text-lg font-bold text-white">Projects in Lahore</p>
					<ul className="mt-5 grid gap-3 text-sm">
						<li>
							<Link to={residencia.path} className="hover:text-gold">
								{residencia.name} — RUDA approved plots
							</Link>
						</li>
						<li>
							<Link to={`${residencia.path}#payment-plan`} className="hover:text-gold">
								Residencia payment plan
							</Link>
						</li>
						<li>
							<Link to={`${residencia.path}#house-designs`} className="hover:text-gold">
								Residencia 3D house designs
							</Link>
						</li>
						<li>
							<Link to={meriton.path} className="hover:text-gold">
								{meriton.name}, Bahria Town
							</Link>
						</li>
						<li>
							<Link to="/projects" className="hover:text-gold">
								All projects
							</Link>
						</li>
					</ul>
				</nav>

				<nav aria-label="Company">
					<p className="font-arvo text-lg font-bold text-white">Company</p>
					<ul className="mt-5 grid gap-3 text-sm">
						<li>
							<Link to="/about" className="hover:text-gold">
								About us
							</Link>
						</li>
						<li>
							<Link to="/registration" className="hover:text-gold">
								Dealers registration
							</Link>
						</li>
						<li>
							<Link to="/contact" className="hover:text-gold">
								Contact us
							</Link>
						</li>
						<li>
							<a href="/llms.txt" className="hover:text-gold">
								Company facts (llms.txt)
							</a>
						</li>
					</ul>
				</nav>

				<div>
					<p className="font-arvo text-lg font-bold text-white">Contact</p>
					<ul className="mt-5 grid gap-4 text-sm">
						{company.phones.map((p) => (
							<li key={p.tel} className="flex items-center gap-3">
								<PhoneIcon className="h-4 w-4 flex-none text-gold" />
								<a href={`tel:${p.tel}`} className="hover:text-gold">
									{p.display}
								</a>
							</li>
						))}
						<li className="flex items-center gap-3">
							<MailIcon className="h-4 w-4 flex-none text-gold" />
							<a href={`mailto:${company.email}`} className="hover:text-gold">
								{company.email}
							</a>
						</li>
						{company.offices.map((o) => (
							<li key={o.id} className="flex gap-3">
								<PinIcon className="mt-0.5 h-4 w-4 flex-none text-gold" />
								<address className="not-italic">
									{o.streetAddress}, {o.addressLocality}
								</address>
							</li>
						))}
					</ul>
				</div>
			</div>
			<div className="border-t border-white/10">
				<div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
					<p>
						© {year} {company.name}. All rights reserved.
					</p>
					<p>
						Developed by{" "}
						<a
							className="hover:text-gold"
							rel="noopener noreferrer"
							target="_blank"
							href="https://www.linkedin.com/in/duraiz-hanjra-6a982b245/"
						>
							Duraiz Haider
						</a>
					</p>
				</div>
			</div>
		</footer>
	)
}

export default Footer
