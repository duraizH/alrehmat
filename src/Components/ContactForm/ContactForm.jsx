import PropTypes from "prop-types"
import LeadForm from "../LeadForm/LeadForm"
import { company } from "../../Data/site.js"
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "../ui/Icons"

/**
 * Contact section: NAP details (clickable tel:/mailto:/WhatsApp links) + enquiry form.
 * Note: this component intentionally does NOT set page <title>/meta — the page does.
 */
const ContactForm = ({
	id = "contact-form",
	eyebrow = "Get in touch",
	heading = "Book a site visit or ask us anything",
	intro = "Our Lahore team will help you choose the right plot, apartment or payment plan — usually within one working day.",
	defaultInterest = "",
	headingLevel = "h2",
	showResidenciaPhones = false,
}) => {
	const H = headingLevel
	const phones = showResidenciaPhones ? [...company.residenciaPhones, ...company.phones] : company.phones

	return (
		<section id={id} aria-labelledby={`${id}-title`} className="relative overflow-hidden bg-ink text-white">
			<div aria-hidden="true" className="pointer-events-none absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-gold/20 blur-3xl float-slow" />
			<div aria-hidden="true" className="pointer-events-none absolute -bottom-48 right-0 h-[30rem] w-[30rem] rounded-full bg-ink-600/60 blur-3xl" />
			<div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:py-28">
				<div className="reveal">
					<p className="eyebrow !text-gold-200">{eyebrow}</p>
					<H id={`${id}-title`} className="mt-4 font-arvo text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
						{heading}
					</H>
					<p className="mt-5 max-w-xl text-white/75 leading-relaxed">{intro}</p>

					<ul className="mt-10 grid gap-5">
						{phones.map((p) => (
							<li key={p.tel} className="flex items-center gap-4">
								<span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-white/10 text-gold">
									<PhoneIcon />
								</span>
								<span>
									<span className="block text-xs uppercase tracking-widest text-white/50">{p.label}</span>
									<a href={`tel:${p.tel}`} className="text-lg font-medium hover:text-gold">
										{p.display}
									</a>
								</span>
							</li>
						))}
						<li className="flex items-center gap-4">
							<span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-white/10 text-gold">
								<WhatsAppIcon />
							</span>
							<span>
								<span className="block text-xs uppercase tracking-widest text-white/50">WhatsApp</span>
								<a
									href={`https://wa.me/${company.whatsapp.number}`}
									target="_blank"
									rel="noopener noreferrer"
									className="text-lg font-medium hover:text-gold"
								>
									{company.whatsapp.display}
								</a>
							</span>
						</li>
						<li className="flex items-center gap-4">
							<span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-white/10 text-gold">
								<MailIcon />
							</span>
							<span>
								<span className="block text-xs uppercase tracking-widest text-white/50">Email</span>
								<a href={`mailto:${company.email}`} className="text-lg font-medium hover:text-gold break-all">
									{company.email}
								</a>
							</span>
						</li>
					</ul>

					<address className="mt-10 grid gap-5 not-italic sm:grid-cols-2">
						{company.offices.map((o) => (
							<div key={o.id} className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-5">
								<PinIcon className="mt-0.5 h-5 w-5 flex-none text-gold" />
								<div>
									<p className="font-semibold">{o.name.replace("Al-Rehmat Developers — ", "").replace("Al-Rehmat ", "")}</p>
									<p className="mt-1 text-sm text-white/70">
										{o.streetAddress}, {o.addressLocality}, {o.addressRegion}, Pakistan
									</p>
								</div>
							</div>
						))}
					</address>
				</div>

				<div className="reveal rounded-3xl bg-white p-6 text-ink shadow-luxe sm:p-10">
					<p className="font-arvo text-2xl font-bold">Send us an enquiry</p>
					<p className="mt-2 mb-6 text-sm text-gray-500">Your details are only used to respond to your enquiry.</p>
					<LeadForm defaultInterest={defaultInterest} />
				</div>
			</div>
		</section>
	)
}

ContactForm.propTypes = {
	id: PropTypes.string,
	eyebrow: PropTypes.string,
	heading: PropTypes.string,
	intro: PropTypes.string,
	defaultInterest: PropTypes.string,
	headingLevel: PropTypes.oneOf(["h1", "h2"]),
	showResidenciaPhones: PropTypes.bool,
}

export default ContactForm
