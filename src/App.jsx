import { useEffect, Suspense, lazy } from "react"
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom"
import Footer from "./Components/Footer/Footer"
import Navbar from "./Components/Navbar/Navbar"
import Loader from "./Components/Loader/Loader"
import ReactGA from "react-ga4"
import { Helmet } from "react-helmet"
import { WhatsAppWidget } from "react-whatsapp-widget"
import "react-whatsapp-widget/dist/index.css"

const About = lazy(() => import("./Pages/About"))
const Contact = lazy(() => import("./Pages/Contact"))
const DealersRegistration = lazy(() => import("./Pages/DealersRegistration"))
const Home = lazy(() => import("./Pages/Home"))
const Meriton = lazy(() => import("./Pages/Meriton"))
const Projects = lazy(() => import("./Pages/Projects"))
const RoyalResidenciaPage = lazy(() => import("./Pages/RoyalResidencia"))
const NotFound = lazy(() => import("./Pages/NotFound"))

const TRACKING_ID = "G-111B6N0MNE"
ReactGA.initialize(TRACKING_ID)

function ScrollToTop() {
	const { pathname } = useLocation()

	useEffect(() => {
		window.scrollTo(0, 0)
	}, [pathname])

	return null
}

function App() {
	// useEffect(() => {
	//   ReactGA.pageview(window.location.pathname + window.location.search);
	// }, []);

	return (
		<>
			<Helmet>
				<meta charSet="utf-8" />
				<title>Al-Rehmat Developers | Premium Real Estate &amp; Construction in Pakistan</title>
				<meta
					name="description"
					content="Al-Rehmat Developers (Al Rehmat Developers) — Pakistan's trusted real estate & construction company. Premium residential & commercial projects including Meriton and Al-Rehmat Residencia. Book your plot today!"
				/>
				<meta
					name="keywords"
					content="Al-Rehmat Developers, Al Rehmat Developers, AlRehmat Developers, Al-Rehmat, Meriton, Al-Rehmat Residencia, real estate Pakistan, construction company Pakistan, premium plots Pakistan, residential projects, commercial projects, property investment Pakistan, builders Pakistan"
				/>
				<meta name="author" content="Al-Rehmat Developers" />
				<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
				<meta
					name="google-site-verification"
					content="ZaamaPju4b_YQslADdx5QhirEtNsrkxE8IGpPmEEHpE"
				/>
				<link rel="canonical" href="https://alrehmatdevelopers.com/" />

				{/* Geo Targeting */}
				<meta name="geo.region" content="PK" />
				<meta name="geo.placename" content="Pakistan" />
				<meta name="language" content="English" />

				{/* Open Graph Global Tags */}
				<meta property="og:site_name" content="Al-Rehmat Developers" />
				<meta property="og:type" content="website" />
				<meta property="og:url" content="https://alrehmatdevelopers.com/" />
				<meta property="og:title" content="Al-Rehmat Developers | Premium Real Estate &amp; Construction in Pakistan" />
				<meta property="og:description" content="Al-Rehmat Developers — Pakistan's trusted real estate & construction company. Premium residential & commercial projects including Meriton and Al-Rehmat Residencia." />
				<meta property="og:image" content="https://alrehmatdevelopers.com/og-image.jpg" />
				<meta property="og:image:width" content="1200" />
				<meta property="og:image:height" content="630" />
				<meta property="og:image:alt" content="Al-Rehmat Developers - Premium Real Estate &amp; Construction" />
				<meta property="og:locale" content="en_US" />

				{/* Twitter Cards Global Tags */}
				<meta name="twitter:card" content="summary_large_image" />
				<meta name="twitter:title" content="Al-Rehmat Developers | Premium Real Estate &amp; Construction" />
				<meta name="twitter:description" content="Al-Rehmat Developers — Pakistan's trusted real estate & construction company. Premium residential & commercial projects." />
				<meta name="twitter:image" content="https://alrehmatdevelopers.com/og-image.jpg" />
				<meta name="twitter:image:alt" content="Al-Rehmat Developers - Premium Real Estate &amp; Construction" />

				{/* JSON-LD Structured Data */}
				<script type="application/ld+json">
					{`
					{
						"@context": "https://schema.org",
						"@type": "RealEstateAgent",
						"name": "Al-Rehmat Developers",
						"alternateName": ["Al Rehmat Developers", "AlRehmat Developers", "Al-Rehmat"],
						"url": "https://alrehmatdevelopers.com/",
						"logo": "https://alrehmatdevelopers.com/favicon.png",
						"image": "https://alrehmatdevelopers.com/og-image.jpg",
						"description": "Al-Rehmat Developers is a premium real estate and construction company in Pakistan, specializing in luxury residential and commercial projects including Meriton and Al-Rehmat Residencia.",
						"telephone": "+923010000762",
						"address": {
							"@type": "PostalAddress",
							"addressCountry": "PK",
							"addressRegion": "Pakistan"
						},
						"areaServed": {
							"@type": "Country",
							"name": "Pakistan"
						},
						"sameAs": ["https://www.facebook.com/alrehmatdeveloper/", "https://www.instagram.com/al.rehmat.tm/"],
						"makesOffer": [
							{
								"@type": "Offer",
								"itemOffered": {
									"@type": "Product",
									"name": "Meriton",
									"description": "Premium real estate project offering luxury amenities, premium floor plans, and exceptional ROI.",
									"url": "https://alrehmatdevelopers.com/projects/meriton"
								}
							},
							{
								"@type": "Offer",
								"itemOffered": {
									"@type": "Product",
									"name": "Al-Rehmat Residencia",
									"description": "Luxurious residential plots with exceptional amenities and prime locations.",
									"url": "https://alrehmatdevelopers.com/projects/alrehmat-residencia"
								}
							}
						]
					}
					`}
				</script>
			</Helmet>
			<BrowserRouter>
				<Navbar />
				<ScrollToTop />
				<Suspense fallback={<Loader />}>
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/about" element={<About />} />
						<Route path="/contact" element={<Contact />} />
						<Route path="/registration" element={<DealersRegistration />} />
						<Route path="/projects" element={<Projects />} />
						<Route path="/projects/meriton" element={<Meriton />} />
						<Route
							path="/projects/alrehmat-residencia"
							element={<RoyalResidenciaPage />}
						/>
						<Route path="*" element={<NotFound />} />
					</Routes>
				</Suspense>
				<Footer />
			</BrowserRouter>
			<WhatsAppWidget
				style={{ zIndex: "99999999999", position: "relative" }}
				inputPlaceHolder={"Type your message"}
				companyName={"Al-Rehmat"}
				message={
					"Welcome to Al-Rehmat Developers,\n Please type your query and our agent will respond to you soon.\n Thank you."
				}
				phoneNumber="+923010000762"
			/>
		</>
	)
}

export default App
