import { Suspense } from "react"
import { Helmet } from "react-helmet"
import ContactForm from "../Components/ContactForm/ContactForm"
import RoyalHero from "../Components/RoyalHero/RoyalHero"
import Loader from "../Components/Loader/Loader"

const RoyalResidenciaPage = () => {
	//  useEffect(() => {
	//    ReactGA.pageview(window.location.pathname + window.location.search);
	//  }, []);
	return (
		<>
			<Helmet>
				<title>Al-Rehmat Residencia | Premium Residential Plots by Al-Rehmat Developers</title>
				<meta name="description" content="Al-Rehmat Residencia by Al-Rehmat Developers (Al Rehmat Developers) — luxury residential plots with prime locations and exceptional amenities in Pakistan. Secure your dream plot today!" />
				<link rel="canonical" href="https://alrehmatdevelopers.com/projects/alrehmat-residencia" />
				<meta property="og:title" content="Al-Rehmat Residencia | Al-Rehmat Developers" />
				<meta property="og:description" content="Al-Rehmat Residencia — luxury residential plots with prime locations and exceptional amenities by Al-Rehmat Developers." />
				<meta property="og:url" content="https://alrehmatdevelopers.com/projects/alrehmat-residencia" />
				<meta property="og:image" content="https://alrehmatdevelopers.com/og-image.jpg" />
				<meta name="twitter:title" content="Al-Rehmat Residencia | Al-Rehmat Developers" />
				<meta name="twitter:description" content="Luxury residential plots with prime locations by Al-Rehmat Developers." />
				<meta name="twitter:image" content="https://alrehmatdevelopers.com/og-image.jpg" />
			</Helmet>
			<Suspense fallback={<Loader />}>
				<div className="flex flex-col min-h-[100dvh]  mx-auto bg-[#ECE3D4]">
					<RoyalHero />
					{/* <RoyalLuxury />
          <RoyalPlots />
          <RoyalAmeneties /> */}
					<ContactForm />
				</div>
			</Suspense>
		</>
	)
}

export default RoyalResidenciaPage
