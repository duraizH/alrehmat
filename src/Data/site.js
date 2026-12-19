/**
 * Single source of truth for business facts.
 *
 * Everything that search engines and AI assistants should know about
 * Al-Rehmat Developers lives here. It is consumed by:
 *   - page components (visible content)
 *   - src/seo/schema.js (JSON-LD structured data)
 *   - scripts/prerender.mjs (sitemap.xml, llms.txt, llms-full.txt)
 *
 * Keep this file free of asset imports so it can be loaded by plain Node.
 */

export const SITE_URL = "https://alrehmatdevelopers.com"

export const company = {
	name: "Al-Rehmat Developers",
	alternateNames: ["Al Rehmat Developers", "AlRehmat Developers", "Al-Rehmat", "Al Rehmat Builders"],
	legalName: "Al-Rehmat Developers",
	tagline: "Creating opportunities",
	description:
		"Al-Rehmat Developers is a Lahore-based real estate developer and construction company with over 20 years of experience. It develops Al-Rehmat Residencia, a RUDA-approved gated housing society on Lahore–Sheikhupura Road offering 3, 3.5, 5, 7 and 10 Marla plots on 36-month instalments, and Meriton Apartments, an LDA-approved luxury apartment, office and retail building in Bahria Town, Lahore.",
	shortDescription:
		"Lahore real estate developer behind RUDA-approved Al-Rehmat Residencia (plots on instalments, Sheikhupura Road) and Meriton luxury apartments in Bahria Town.",
	experienceYears: 20,
	chairman: "Mohammad Usman",
	email: "alrehmatdev@gmail.com",
	phones: [
		{ label: "Head office", display: "+92 42 3733 9430", tel: "+924237339430" },
		{ label: "Sales", display: "+92 321 030 1786", tel: "+923210301786" },
	],
	residenciaPhones: [
		{ label: "Residencia sales", display: "0333 444 3747", tel: "+923334443747" },
		{ label: "Residencia sales", display: "0300 774 2207", tel: "+923007742207" },
	],
	whatsapp: { display: "+92 301 000 0762", number: "923010000762" },
	offices: [
		{
			id: "head-office",
			name: "Al-Rehmat Developers — Head Office",
			streetAddress: "50-D, Block D, OPF Housing Scheme",
			addressLocality: "Lahore",
			addressRegion: "Punjab",
			addressCountry: "PK",
		},
		{
			id: "residencia-site-office",
			name: "Al-Rehmat Residencia — Site Office",
			streetAddress: "Near Millat Tractors Ltd, Lahore–Sheikhupura Road",
			addressLocality: "Lahore",
			addressRegion: "Punjab",
			postalCode: "54000",
			addressCountry: "PK",
		},
	],
	social: {
		facebook: "https://www.facebook.com/alrehmatdeveloper",
		instagram: "https://www.instagram.com/al.rehmat.tm",
	},
	areaServed: ["Lahore", "Punjab", "Pakistan"],
	knowsAbout: [
		"Real estate in Lahore",
		"Residential plots on instalments",
		"Housing societies in Lahore",
		"RUDA approved housing projects",
		"Luxury apartments in Bahria Town Lahore",
		"Commercial shops and offices in Lahore",
		"Construction and home building",
		"Real estate investment in Pakistan",
	],
}

export const residencia = {
	slug: "alrehmat-residencia",
	path: "/projects/alrehmat-residencia",
	name: "Al-Rehmat Residencia",
	alternateNames: ["Al Rehmat Residencia", "Al-Rehmat Royal Residencia", "Rehmat Residencia Lahore"],
	type: "Gated residential housing society",
	status: "Bookings open",
	approval: "RUDA (Ravi Urban Development Authority) approved — NOC issued by RUDA",
	otherApprovals: [
		"Environmental Protection Agency (EPA) — environmental compliance",
		"Water and Power Development Authority (WAPDA) — utility infrastructure and power supply",
		"Other regulatory authorities — construction safety, technical and legal guidelines",
	],
	location: {
		summary: "Near Millat Tractors Ltd on Lahore–Sheikhupura Road, Lahore, Punjab, Pakistan",
		area: "Lahore–Sheikhupura Road (near Shahdara / Ravi Urban Development area)",
		city: "Lahore",
		mapQuery: "Millat Tractors Limited, Sheikhupura Road, Lahore",
	},
	summary:
		"Al-Rehmat Residencia is a RUDA-approved, secure gated housing society on Lahore–Sheikhupura Road near Millat Tractors, offering 3, 3.5, 5, 7 and 10 Marla residential plots with 20% booking and the balance in 36 easy monthly instalments.",
	plotSizes: ["3 Marla", "3.5 Marla", "5 Marla", "7 Marla", "10 Marla"],
	paymentPlan: {
		booking: "20% of the total price at booking",
		instalments: "Remaining amount in 36 monthly instalments (3 years)",
		developmentCharges: "PKR 200,000 per Marla (3.5 to 7 Marla and 10 Marla plots), with a dedicated additional year to pay",
		processingFee: "PKR 1,000 per Marla (form & processing fee)",
		preferentialLocation: "10% extra for corner, boulevard or park-facing plots",
		upfrontDiscount: "5% discount on full upfront payment",
		benefits: [
			"Affordable monthly instalments spread over 3 years",
			"Lower booking and balloting fees for a reduced upfront cost",
			"Clear and transparent payment schedule",
			"Accessible ownership designed for all financial capacities",
		],
	},
	connectivity: [
		{ place: "Lahore–Islamabad Motorway (M-2)", time: "5 minutes" },
		{ place: "Lahore Ring Road", time: "15 minutes" },
		{ place: "District Courts, Lahore", time: "20 minutes" },
		{ place: "Walled City of Lahore", time: "20 minutes" },
	],
	landmarks: [
		{ name: "Lahore Ring Road", note: "Seamless connectivity across the city" },
		{ name: "GT Road Lahore", note: "A well-developed neighbouring corridor" },
		{ name: "Babu Sabu Interchange", note: "Quick access to major routes" },
		{ name: "Minar-e-Pakistan", note: "Iconic historical landmark nearby" },
		{ name: "Lahore–Islamabad Motorway", note: "Smooth long-distance travel" },
		{ name: "Band Road Lahore", note: "A vital route connecting different parts of the city" },
	],
	amenities: [
		{ name: "Secure gated community", note: "Boundary wall and controlled entry for peace of mind" },
		{ name: "24/7 security", note: "CCTV-monitored, round-the-clock security staff" },
		{ name: "Beautiful mosque", note: "Timeless Islamic architecture at the heart of the community" },
		{ name: "Family parks", note: "Landscaped parks for relaxing family outings" },
		{ name: "Quality schools", note: "Easy reach for your children's education" },
		{ name: "Smooth carpeted roads", note: "Wide, carpeted roads for hassle-free travel" },
	],
	services: [
		"Team of experienced architects, engineers and horticulture experts available to residents",
		"Owners can design their own homes; 3D house elevation designs available",
	],
}

export const meriton = {
	slug: "meriton",
	path: "/projects/meriton",
	name: "Meriton Apartments",
	alternateNames: ["Meriton Heights", "Meriton Apartments Bahria Town", "Meriton Al-Rehmat"],
	type: "Luxury residential and commercial apartment building",
	approval: "LDA (Lahore Development Authority) approved",
	location: {
		summary: "Main 100 ft Maj. Aziz Bhatti Avenue, Bahria Town, Lahore, Punjab, Pakistan",
		area: "Bahria Town, Lahore",
		city: "Lahore",
		mapQuery: "Aziz Bhatti Avenue, Bahria Town, Lahore",
	},
	summary:
		"Meriton Apartments (Meriton Heights) by Al-Rehmat Developers is an LDA-approved luxury residential and commercial building on the main 100 ft Maj. Aziz Bhatti Avenue in Bahria Town, Lahore, offering serviced apartments, offices and shops on easy instalments.",
	units: ["Luxury apartments", "Serviced apartments", "Offices", "Shops"],
	amenities: [
		"Roof-top garden",
		"Serviced apartments",
		"High-speed elevators",
		"Luxurious apartments",
		"Valet parking",
		"Spacious lobby",
		"CCTV security",
		"Grand reception",
	],
	features: [
		"Located in Bahria Town, Lahore",
		"Well-planned layout",
		"Earthquake-resistant structure",
		"Top-quality flooring",
		"Aluminium windows with glass",
		"Imported tiles in baths and kitchens",
		"24-hour electricity",
		"Wide parking",
		"Near masjid and park",
		"Telephone line and hot/cold water lines",
		"Imported electric fixtures and concealed wiring",
		"24/7 support",
	],
}

export const projects = [residencia, meriton]

/* ------------------------------------------------------------------ */
/* FAQs (rendered visibly on pages AND as FAQPage JSON-LD)             */
/* ------------------------------------------------------------------ */

export const homeFaqs = [
	{
		q: "Who are Al-Rehmat Developers?",
		a: "Al-Rehmat Developers is a Lahore-based real estate developer and construction company with over 20 years of experience. Its current projects are Al-Rehmat Residencia, a RUDA-approved housing society on Lahore–Sheikhupura Road, and Meriton Apartments in Bahria Town, Lahore.",
	},
	{
		q: "Which projects are Al-Rehmat Developers currently selling in Lahore?",
		a: "Al-Rehmat Residencia (3, 3.5, 5, 7 and 10 Marla residential plots on 36-month instalments, near Millat Tractors on Sheikhupura Road) and Meriton Apartments (luxury apartments, offices and shops on 100 ft Maj. Aziz Bhatti Avenue, Bahria Town, Lahore).",
	},
	{
		q: "Can I buy a plot in Lahore on instalments with Al-Rehmat?",
		a: "Yes. At Al-Rehmat Residencia you pay 20% at booking and the balance in 36 monthly instalments. Development charges are PKR 200,000 per Marla with a dedicated extra year to pay, and full upfront payment gets a 5% discount.",
	},
	{
		q: "Are Al-Rehmat projects legally approved?",
		a: "Al-Rehmat Residencia is approved by the Ravi Urban Development Authority (RUDA), which has issued its NOC, along with EPA and WAPDA approvals. Meriton Apartments is an LDA-approved project.",
	},
	{
		q: "How can I contact Al-Rehmat Developers or book a site visit?",
		a: "Call +92 42 3733 9430 or +92 321 030 1786, WhatsApp +92 301 000 0762, email alrehmatdev@gmail.com, or visit the head office at 50-D, Block D, OPF Housing Scheme, Lahore.",
	},
]

export const residenciaFaqs = [
	{
		q: "Where is Al-Rehmat Residencia located?",
		a: "Al-Rehmat Residencia is on Lahore–Sheikhupura Road near Millat Tractors Ltd, Lahore. It is about 5 minutes from the Lahore–Islamabad Motorway, 15 minutes from Lahore Ring Road and 20 minutes from the District Courts and the Walled City of Lahore.",
	},
	{
		q: "Is Al-Rehmat Residencia RUDA approved?",
		a: "Yes. Al-Rehmat Residencia is an approved project of the Ravi Urban Development Authority (RUDA), which has issued its No-Objection Certificate (NOC). The project also holds EPA and WAPDA approvals.",
	},
	{
		q: "What plot sizes are available at Al-Rehmat Residencia?",
		a: "Residential plots are available in 3 Marla, 3.5 Marla, 5 Marla, 7 Marla and 10 Marla sizes. Corner, boulevard and park-facing plots carry 10% preferential location charges.",
	},
	{
		q: "What is the payment plan for Al-Rehmat Residencia?",
		a: "Book with 20% of the total price and pay the remaining amount in 36 monthly instalments. Development charges are PKR 200,000 per Marla with a dedicated additional year to pay, the form and processing fee is PKR 1,000 per Marla, and full upfront payment receives a 5% discount.",
	},
	{
		q: "What amenities does Al-Rehmat Residencia offer?",
		a: "A secure gated community with 24/7 security, a mosque, family parks, nearby quality schools and smooth carpeted roads. Residents also get access to architects, engineers and horticulture experts, and can choose from 3D house elevation designs.",
	},
	{
		q: "Can I build my own house design at Al-Rehmat Residencia?",
		a: "Yes. Owners can design their own homes. Al-Rehmat shares sample 3D house elevations — from modern glass-and-stone facades to Spanish-style villas — and its architects can help adapt a design to your plot.",
	},
]

export const meritonFaqs = [
	{
		q: "Where is Meriton Apartments located?",
		a: "Meriton Apartments is on the main 100 ft Maj. Aziz Bhatti Avenue in Bahria Town, Lahore.",
	},
	{
		q: "Is Meriton Apartments LDA approved?",
		a: "Yes. Meriton is a Lahore Development Authority (LDA) approved project developed by Al-Rehmat Developers.",
	},
	{
		q: "What is available at Meriton Bahria Town?",
		a: "Luxury and serviced apartments, offices and shops, with a roof-top garden, high-speed elevators, valet parking, CCTV security, a spacious lobby and a grand reception. Easy instalment plans are available.",
	},
]

/* ------------------------------------------------------------------ */
/* Route metadata                                                      */
/* ------------------------------------------------------------------ */

export const routes = [
	{
		path: "/",
		title: "Al-Rehmat Developers | Real Estate Developers in Lahore — Plots, Houses & Apartments",
		description:
			"Al-Rehmat Developers builds trusted communities in Lahore: RUDA-approved Al-Rehmat Residencia plots (3–10 Marla) on 36-month instalments on Sheikhupura Road, and Meriton luxury apartments in Bahria Town.",
		image: "/og-image.jpg",
		changefreq: "weekly",
		priority: 1.0,
	},
	{
		path: "/projects",
		title: "Real Estate Projects in Lahore | Al-Rehmat Residencia & Meriton Apartments",
		description:
			"Explore Al-Rehmat Developers' projects in Lahore: Al-Rehmat Residencia RUDA-approved housing society on Sheikhupura Road and Meriton luxury apartments, offices & shops in Bahria Town.",
		image: "/og-image.jpg",
		changefreq: "monthly",
		priority: 0.9,
	},
	{
		path: "/projects/alrehmat-residencia",
		title: "Al-Rehmat Residencia Lahore | RUDA Approved Plots on Instalments — Payment Plan & 3D Designs",
		description:
			"Al-Rehmat Residencia: RUDA-approved gated housing society on Sheikhupura Road, Lahore. 3, 3.5, 5, 7 & 10 Marla plots — 20% booking, 36 monthly instalments. View 3D house designs, location & payment plan.",
		image: "/og-residencia.jpg",
		changefreq: "weekly",
		priority: 0.95,
	},
	{
		path: "/projects/meriton",
		title: "Meriton Apartments Bahria Town Lahore | Luxury Apartments, Offices & Shops",
		description:
			"Meriton Apartments by Al-Rehmat Developers: LDA-approved luxury & serviced apartments, offices and shops on 100 ft Maj. Aziz Bhatti Avenue, Bahria Town, Lahore. Amenities, floor plan & interiors.",
		image: "/og-meriton.jpg",
		changefreq: "monthly",
		priority: 0.9,
	},
	{
		path: "/about",
		title: "About Al-Rehmat Developers | 20+ Years Building Communities in Lahore",
		description:
			"Learn about Al-Rehmat Developers — a Lahore real estate developer with 20+ years of experience delivering design-driven residential and land development projects with a commitment to quality and client care.",
		image: "/og-image.jpg",
		changefreq: "yearly",
		priority: 0.7,
	},
	{
		path: "/registration",
		title: "Real Estate Dealers Registration Lahore | Partner with Al-Rehmat Developers",
		description:
			"Register as a dealer or investor with Al-Rehmat Developers. Plot sales, exclusive sector sales rights and investor bulk-sale opportunities for Al-Rehmat Residencia and Meriton in Lahore.",
		image: "/og-image.jpg",
		changefreq: "yearly",
		priority: 0.6,
	},
	{
		path: "/contact",
		title: "Contact Al-Rehmat Developers Lahore | Phone, WhatsApp & Office Address",
		description:
			"Contact Al-Rehmat Developers in Lahore. Call +92 42 3733 9430, WhatsApp +92 301 000 0762 or visit 50-D Block D, OPF Housing Scheme, Lahore. Book a site visit to Al-Rehmat Residencia.",
		image: "/og-image.jpg",
		changefreq: "yearly",
		priority: 0.8,
	},
]

export const routeMeta = (path) => routes.find((r) => r.path === path)
