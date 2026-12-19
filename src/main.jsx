import { StrictMode } from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import { HelmetProvider } from "react-helmet-async"
import "./index.css"
import App from "./App.jsx"

const rootElement = document.getElementById("root")

const app = (
	<StrictMode>
		<HelmetProvider>
			<BrowserRouter>
				<App />
			</BrowserRouter>
		</HelmetProvider>
	</StrictMode>
)

// Pages are prerendered to static HTML at build time (scripts/prerender.mjs) so
// search engines and AI crawlers get full content without running JavaScript.
// When that markup is present we hydrate it; in dev we render from scratch.
if (rootElement.firstElementChild) {
	ReactDOM.hydrateRoot(rootElement, app)
} else {
	ReactDOM.createRoot(rootElement).render(app)
}
