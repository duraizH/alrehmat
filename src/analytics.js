const TRACKING_ID = "G-111B6N0MNE"

let gaPromise = null

/** Lazily load and initialise GA4 on the client (never during prerender). */
function loadGA() {
	if (typeof window === "undefined") return null
	if (!gaPromise) {
		gaPromise = import("react-ga4").then(({ default: ReactGA }) => {
			ReactGA.initialize(TRACKING_ID, { gtagOptions: { send_page_view: false } })
			return ReactGA
		})
	}
	return gaPromise
}

/** Send a SPA page view (the old setup only ever tracked the first page). */
export function trackPageview(path) {
	const ga = loadGA()
	if (!ga) return
	// Wait a moment so react-helmet-async has updated document.title.
	setTimeout(() => {
		ga.then((ReactGA) => ReactGA.send({ hitType: "pageview", page: path, title: document.title })).catch(() => {})
	}, 400)
}

export function trackEvent(action, params = {}) {
	const ga = loadGA()
	if (!ga) return
	ga.then((ReactGA) => ReactGA.event(action, params)).catch(() => {})
}
