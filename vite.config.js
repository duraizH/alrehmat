import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [react()],
	server:{
    allowedHosts: [
      'consulting-spec-automated-morgan.trycloudflare.com'
    ]
	},
	ssr: {
		// CJS packages whose named exports Node can't detect: bundle them into the SSR build.
		noExternal: ["react-helmet-async", "prop-types"],
	},
	build: {
		rollupOptions: {
			output: {
				// Keep three.js in its own long-cached chunk (only loaded by the home hero).
				manualChunks: (id) => (id.includes("node_modules/three/") ? "three" : undefined),
			},
		},
	},
})
