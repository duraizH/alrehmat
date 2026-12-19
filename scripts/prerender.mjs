/**
 * Build-time prerender (runs after `vite build` + `vite build --ssr`).
 *
 * - Renders every route in src/Data/site.js to static HTML (dist/<route>/index.html)
 *   with its <title>, meta, canonical and JSON-LD already in the <head>.
 * - Writes dist/404.html (noindex), sitemap.xml, robots.txt, llms.txt and llms-full.txt.
 *
 * Search engines and AI crawlers get complete content without executing JavaScript;
 * the client then hydrates the markup (see src/main.jsx).
 */
import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { SITE_URL, company, residencia, meriton, routes, homeFaqs, residenciaFaqs, meritonFaqs } from "../src/Data/site.js"
import { residenciaRenders, brochurePages } from "../src/Data/residencia3d.js"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const dist = path.join(root, "dist")
const ssrDir = path.join(root, "dist-ssr")
const today = new Date().toISOString().slice(0, 10)

const template = await fs.readFile(path.join(dist, "index.html"), "utf8")
const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href)

async function renderPage(url) {
	const { html, helmet } = await render(url)
	const head = helmet
		? [helmet.title, helmet.priority, helmet.meta, helmet.link, helmet.script].map((h) => h.toString()).join("\n\t\t")
		: ""
	if (!html.includes("<h1")) throw new Error(`[prerender] ${url} rendered without an <h1> — did a route fail to load?`)
	return template.replace("<!--app-head-->", head).replace("<!--app-html-->", html)
}

async function write(rel, content) {
	const file = path.join(dist, rel)
	await fs.mkdir(path.dirname(file), { recursive: true })
	await fs.writeFile(file, content)
}

/* ── Pages ─────────────────────────────────────────────── */
for (const r of routes) {
	const out = r.path === "/" ? "index.html" : `${r.path.slice(1)}/index.html`
	await write(out, await renderPage(r.path))
	console.log(`[prerender] ${r.path} → dist/${out}`)
}
await write("404.html", await renderPage("/404"))
console.log("[prerender] 404 → dist/404.html")

/* ── sitemap.xml (with image extension) ────────────────── */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
const imagesFor = (p) => {
	if (p === residencia.path)
		return [
			...residenciaRenders.map((r) => ({ loc: r.large, title: r.title, caption: r.alt })),
			...brochurePages.map((b) => ({ loc: b.large, title: b.caption, caption: b.caption })),
		]
	return []
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routes
	.map(
		(r) => `	<url>
		<loc>${SITE_URL}${r.path}</loc>
		<lastmod>${today}</lastmod>
		<changefreq>${r.changefreq}</changefreq>
		<priority>${r.priority.toFixed(2)}</priority>${imagesFor(r.path)
			.map(
				(i) => `
		<image:image><image:loc>${SITE_URL}${esc(i.loc)}</image:loc><image:title>${esc(i.title)}</image:title><image:caption>${esc(i.caption)}</image:caption></image:image>`
			)
			.join("")}
	</url>`
	)
	.join("\n")}
</urlset>
`
await write("sitemap.xml", sitemap)

/* ── robots.txt ────────────────────────────────────────── */
await write(
	"robots.txt",
	`# ${company.name}
User-agent: *
Allow: /
Disallow: /404.html

Sitemap: ${SITE_URL}/sitemap.xml
`
)

/* ── llms.txt / llms-full.txt (AI assistant summaries) ── */
const faqMd = (faqs) => faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")
const phones = [...company.phones, ...company.residenciaPhones].map((p) => `- ${p.label}: ${p.display}`).join("\n")

const llms = `# ${company.name}

> ${company.shortDescription}

${company.description}

## Projects

- [${residencia.name}](${SITE_URL}${residencia.path}): ${residencia.summary}
- [${meriton.name}](${SITE_URL}${meriton.path}): ${meriton.summary}

## Pages

${routes.map((r) => `- [${r.title}](${SITE_URL}${r.path}): ${r.description}`).join("\n")}

## Contact

${phones}
- WhatsApp: ${company.whatsapp.display}
- Email: ${company.email}
${company.offices.map((o) => `- ${o.name}: ${o.streetAddress}, ${o.addressLocality}, ${o.addressRegion}, Pakistan`).join("\n")}

## Optional

- [Full details](${SITE_URL}/llms-full.txt)
`
await write("llms.txt", llms)

const p = residencia.paymentPlan
const llmsFull = `${llms}
---

## ${residencia.name} — details

- Type: ${residencia.type}
- Status: ${residencia.status}
- Approval: ${residencia.approval}
- Other approvals: ${residencia.otherApprovals.join("; ")}
- Location: ${residencia.location.summary}
- Plot sizes: ${residencia.plotSizes.join(", ")}

### Payment plan

- Booking: ${p.booking}
- Instalments: ${p.instalments}
- Development charges: ${p.developmentCharges}
- Processing fee: ${p.processingFee}
- Preferential location: ${p.preferentialLocation}
- Upfront discount: ${p.upfrontDiscount}

### Connectivity

${residencia.connectivity.map((c) => `- ${c.place}: ${c.time}`).join("\n")}

### Amenities

${residencia.amenities.map((a) => `- ${a.name}: ${a.note}`).join("\n")}

### FAQ

${faqMd(residenciaFaqs)}

## ${meriton.name} — details

- Type: ${meriton.type}
- Approval: ${meriton.approval}
- Location: ${meriton.location.summary}
- Units: ${meriton.units.join(", ")}
- Amenities: ${meriton.amenities.join(", ")}
- Features: ${meriton.features.join(", ")}

### FAQ

${faqMd(meritonFaqs)}

## About ${company.name} — FAQ

${faqMd(homeFaqs)}
`
await write("llms-full.txt", llmsFull)

await fs.rm(ssrDir, { recursive: true, force: true })
console.log("[prerender] sitemap.xml, robots.txt, llms.txt, llms-full.txt written")
