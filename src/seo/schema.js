import { SITE_URL, company, residencia, meriton } from "../Data/site.js"

const abs = (p) => (p.startsWith("http") ? p : `${SITE_URL}${p}`)

const ORG_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`

const postalAddress = (o) => ({
	"@type": "PostalAddress",
	streetAddress: o.streetAddress,
	addressLocality: o.addressLocality,
	addressRegion: o.addressRegion,
	...(o.postalCode ? { postalCode: o.postalCode } : {}),
	addressCountry: o.addressCountry,
})

export const organizationSchema = () => ({
	"@context": "https://schema.org",
	"@type": ["RealEstateAgent", "HomeAndConstructionBusiness"],
	"@id": ORG_ID,
	name: company.name,
	alternateName: company.alternateNames,
	legalName: company.legalName,
	slogan: company.tagline,
	description: company.description,
	url: `${SITE_URL}/`,
	logo: abs("/apple-touch-icon.png"),
	image: abs("/og-image.jpg"),
	email: company.email,
	telephone: company.phones[0].tel,
	address: postalAddress(company.offices[0]),
	location: company.offices.map((o) => ({
		"@type": "Place",
		name: o.name,
		address: postalAddress(o),
	})),
	contactPoint: [
		...company.phones.map((p) => ({
			"@type": "ContactPoint",
			telephone: p.tel,
			contactType: p.label === "Sales" ? "sales" : "customer service",
			areaServed: "PK",
			availableLanguage: ["English", "Urdu"],
		})),
		{
			"@type": "ContactPoint",
			telephone: `+${company.whatsapp.number}`,
			contactType: "sales",
			contactOption: "WhatsApp",
			areaServed: "PK",
			availableLanguage: ["English", "Urdu"],
		},
	],
	areaServed: company.areaServed.map((name) => ({ "@type": "Place", name })),
	knowsAbout: company.knowsAbout,
	employee: {
		"@type": "Person",
		name: company.chairman,
		jobTitle: "Chairman",
	},
	sameAs: [company.social.facebook, company.social.instagram],
	makesOffer: [residencia, meriton].map((p) => ({
		"@type": "Offer",
		itemOffered: {
			"@type": "Service",
			name: p.name,
			description: p.summary,
			url: abs(p.path),
		},
		areaServed: { "@type": "City", name: "Lahore" },
	})),
})

export const websiteSchema = () => ({
	"@context": "https://schema.org",
	"@type": "WebSite",
	"@id": WEBSITE_ID,
	name: company.name,
	alternateName: company.alternateNames,
	url: `${SITE_URL}/`,
	inLanguage: "en-PK",
	publisher: { "@id": ORG_ID },
})

export const webPageSchema = ({ path, title, description, image, type = "WebPage" }) => ({
	"@context": "https://schema.org",
	"@type": type,
	"@id": `${abs(path)}#webpage`,
	url: abs(path),
	name: title,
	description,
	inLanguage: "en-PK",
	isPartOf: { "@id": WEBSITE_ID },
	about: { "@id": ORG_ID },
	...(image ? { primaryImageOfPage: { "@type": "ImageObject", url: abs(image) } } : {}),
})

export const breadcrumbSchema = (items) => ({
	"@context": "https://schema.org",
	"@type": "BreadcrumbList",
	itemListElement: items.map((it, i) => ({
		"@type": "ListItem",
		position: i + 1,
		name: it.name,
		item: abs(it.path),
	})),
})

export const faqSchema = (faqs) => ({
	"@context": "https://schema.org",
	"@type": "FAQPage",
	mainEntity: faqs.map((f) => ({
		"@type": "Question",
		name: f.q,
		acceptedAnswer: { "@type": "Answer", text: f.a },
	})),
})

export const residenciaSchema = (images = []) => ({
	"@context": "https://schema.org",
	"@type": ["GatedResidenceCommunity", "Place"],
	"@id": `${abs(residencia.path)}#project`,
	name: residencia.name,
	alternateName: residencia.alternateNames,
	description: residencia.summary,
	url: abs(residencia.path),
	image: images.map(abs),
	address: postalAddress(company.offices[1]),
	containedInPlace: { "@type": "City", name: "Lahore" },
	telephone: company.residenciaPhones[0].tel,
	amenityFeature: residencia.amenities.map((a) => ({
		"@type": "LocationFeatureSpecification",
		name: a.name,
		value: true,
	})),
	publicAccess: false,
	additionalProperty: [
		{ "@type": "PropertyValue", name: "Approval", value: residencia.approval },
		{ "@type": "PropertyValue", name: "Plot sizes", value: residencia.plotSizes.join(", ") },
		{ "@type": "PropertyValue", name: "Booking", value: residencia.paymentPlan.booking },
		{ "@type": "PropertyValue", name: "Instalments", value: residencia.paymentPlan.instalments },
		{ "@type": "PropertyValue", name: "Development charges", value: residencia.paymentPlan.developmentCharges },
		{ "@type": "PropertyValue", name: "Upfront payment discount", value: residencia.paymentPlan.upfrontDiscount },
	],
	brand: { "@id": ORG_ID },
	subjectOf: { "@id": `${abs(residencia.path)}#webpage` },
})

export const meritonSchema = (images = []) => ({
	"@context": "https://schema.org",
	"@type": ["ApartmentComplex", "Place"],
	"@id": `${abs(meriton.path)}#project`,
	name: meriton.name,
	alternateName: meriton.alternateNames,
	description: meriton.summary,
	url: abs(meriton.path),
	image: images.map(abs),
	address: {
		"@type": "PostalAddress",
		streetAddress: "Main 100 ft Maj. Aziz Bhatti Avenue, Bahria Town",
		addressLocality: "Lahore",
		addressRegion: "Punjab",
		addressCountry: "PK",
	},
	containedInPlace: { "@type": "City", name: "Lahore" },
	amenityFeature: meriton.amenities.map((name) => ({
		"@type": "LocationFeatureSpecification",
		name,
		value: true,
	})),
	petsAllowed: false,
	brand: { "@id": ORG_ID },
	subjectOf: { "@id": `${abs(meriton.path)}#webpage` },
})

export const imageGallerySchema = ({ name, path, images }) => ({
	"@context": "https://schema.org",
	"@type": "ImageGallery",
	name,
	url: abs(path),
	associatedMedia: images.map((img) => ({
		"@type": "ImageObject",
		contentUrl: abs(img.large),
		thumbnailUrl: abs(img.thumb),
		name: img.title,
		description: img.alt,
		width: img.width,
		height: img.height,
		creator: { "@id": ORG_ID },
		copyrightHolder: { "@id": ORG_ID },
	})),
})
