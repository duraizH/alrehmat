import { useEffect, useState, Suspense, lazy } from "react"
import { Route, Routes, useLocation } from "react-router-dom"
import Footer from "./Components/Footer/Footer"
import Navbar from "./Components/Navbar/Navbar"
import Loader from "./Components/Loader/Loader"
import { trackPageview } from "./analytics"

const Home = lazy(() => import("./Pages/Home"))
const About = lazy(() => import("./Pages/About"))
const Contact = lazy(() => import("./Pages/Contact"))
const DealersRegistration = lazy(() => import("./Pages/DealersRegistration"))
const Projects = lazy(() => import("./Pages/Projects"))
const Meriton = lazy(() => import("./Pages/Meriton"))
const RoyalResidenciaPage = lazy(() => import("./Pages/RoyalResidencia"))
const NotFound = lazy(() => import("./Pages/NotFound"))
const WhatsApp = lazy(() => import("./Components/WhatsApp/WhatsApp"))

function RouteEffects() {
	const { pathname, hash } = useLocation()

	useEffect(() => {
		if (!hash) window.scrollTo(0, 0)
	}, [pathname, hash])

	useEffect(() => {
		trackPageview(pathname)
	}, [pathname])

	return null
}

/** Mount non-critical widgets only after hydration (keeps SSR markup lean). */
function useMounted(delay = 0) {
	const [mounted, setMounted] = useState(false)
	useEffect(() => {
		const t = setTimeout(() => setMounted(true), delay)
		return () => clearTimeout(t)
	}, [delay])
	return mounted
}

function App() {
	const showWidgets = useMounted(1500)

	return (
		<>
			<a href="#main" className="skip-link">
				Skip to content
			</a>
			<Navbar />
			<RouteEffects />
			<main id="main">
				<Suspense fallback={<Loader />}>
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/about" element={<About />} />
						<Route path="/contact" element={<Contact />} />
						<Route path="/registration" element={<DealersRegistration />} />
						<Route path="/projects" element={<Projects />} />
						<Route path="/projects/meriton" element={<Meriton />} />
						<Route path="/projects/alrehmat-residencia" element={<RoyalResidenciaPage />} />
						<Route path="*" element={<NotFound />} />
					</Routes>
				</Suspense>
			</main>
			<Footer />
			{showWidgets && (
				<Suspense fallback={null}>
					<WhatsApp />
				</Suspense>
			)}
		</>
	)
}

export default App
