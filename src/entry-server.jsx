import { Writable } from "node:stream"
import { renderToPipeableStream } from "react-dom/server"
import { StaticRouter } from "react-router-dom"
import { HelmetProvider } from "react-helmet-async"
import App from "./App.jsx"

/**
 * Server render used only at build time by scripts/prerender.mjs.
 * Waits for all lazy routes (onAllReady) so the HTML is complete.
 */
export function render(url) {
	const helmetContext = {}
	return new Promise((resolve, reject) => {
		let html = ""
		const stream = renderToPipeableStream(
			<HelmetProvider context={helmetContext}>
				<StaticRouter location={url}>
					<App />
				</StaticRouter>
			</HelmetProvider>,
			{
				onAllReady() {
					const sink = new Writable({
						write(chunk, _enc, cb) {
							html += chunk.toString()
							cb()
						},
						final(cb) {
							resolve({ html, helmet: helmetContext.helmet })
							cb()
						},
					})
					stream.pipe(sink)
				},
				onShellError: reject,
				onError(err) {
					console.error(`[prerender] ${url}:`, err)
				},
			}
		)
	})
}
