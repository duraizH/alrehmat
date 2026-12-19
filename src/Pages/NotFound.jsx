import { Link } from "react-router-dom"
import Seo from "../seo/Seo"

const NotFound = () => (
	<>
		<Seo path="/404" title="Page not found | Al-Rehmat Developers" description="The page you are looking for does not exist." noindex />
		<section className="surface-marble flex min-h-[70vh] items-center">
			<div className="mx-auto max-w-2xl px-5 py-24 text-center">
				<p className="font-arvo text-7xl font-bold text-gold-gradient sm:text-8xl">404</p>
				<h1 className="mt-6 font-arvo text-3xl font-bold text-ink">This page doesn&apos;t exist</h1>
				<p className="mt-4 text-gray-600">It may have moved. Try one of these instead:</p>
				<div className="mt-8 flex flex-wrap justify-center gap-3">
					<Link to="/" className="btn-gold">
						Home
					</Link>
					<Link to="/projects/alrehmat-residencia" className="btn-outline-ink">
						Al-Rehmat Residencia
					</Link>
					<Link to="/contact" className="btn-outline-ink">
						Contact
					</Link>
				</div>
			</div>
		</section>
	</>
)

export default NotFound
