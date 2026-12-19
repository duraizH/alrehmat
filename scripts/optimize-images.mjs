/**
 * One-off image pipeline (run with `npm run images`).
 *
 * - Converts the Al-Rehmat Residencia 3D elevation renders into responsive WebP
 *   files with descriptive, SEO-friendly file names.
 * - Converts the Residencia brochure pages into WebP thumbnails + full size.
 * - Builds 1200x630 Open Graph share images for the main pages.
 *
 * Outputs are committed to /public/images so they have stable, crawlable URLs
 * (used in JSON-LD, llms.txt, Open Graph tags and the sitemap).
 */
import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const out = (...p) => path.join(root, "public", "images", ...p)

const RENDERS_SRC = path.join(root, "src/assets/residendia-3d-samples")
const BROCHURE_SRC = path.join(root, "public/royal/royalImages")

// source file -> slug (order here does not matter; display order lives in src/data/residencia3d.js)
const renders = {
	"WhatsApp Image 2026-12-14 at 06.38.28.jpeg": "luxury-three-storey-stone-facade-house",
	"WhatsApp Image 2026-12-14 at 06.38.26.jpeg": "luxury-marble-wood-louvre-house",
	"WhatsApp Image 2026-12-14 at 06.38.27.jpeg": "dark-marble-frame-modern-house",
	"WhatsApp Image 2026-12-14 at 06.38.27 (2).jpeg": "contemporary-fin-facade-house",
	"WhatsApp Image 2026-12-14 at 06.38.23 (1).jpeg": "spanish-style-villa-terracotta-roof",
	"WhatsApp Image 2026-12-14 at 06.38.25 (2).jpeg": "three-storey-modern-house-led-accents",
	"WhatsApp Image 2026-12-14 at 06.38.23.jpeg": "contemporary-wood-stone-house",
	"WhatsApp Image 2026-12-14 at 06.38.25 (1).jpeg": "beige-contemporary-house-cove-lighting",
	"WhatsApp Image 2026-12-14 at 06.38.24 (1).jpeg": "minimal-grey-cantilever-house",
	"WhatsApp Image 2026-12-14 at 06.38.25.jpeg": "classic-cream-arched-villa",
	"WhatsApp Image 2026-12-14 at 06.38.24.jpeg": "monochrome-modern-house-car-porch",
	"WhatsApp Image 2026-12-14 at 06.38.27 (1).jpeg": "traditional-brick-stone-house",
}

const WIDTHS = [480, 960, 1600]

async function ensure(dir) {
	await fs.mkdir(dir, { recursive: true })
}

async function doRenders() {
	const dir = out("residencia", "3d")
	await ensure(dir)
	const meta = {}
	for (const [file, slug] of Object.entries(renders)) {
		const src = path.join(RENDERS_SRC, file)
		const img = sharp(src).rotate()
		const { width, height } = await img.metadata()
		for (const w of WIDTHS) {
			const target = Math.min(w, width)
			await sharp(src)
				.rotate()
				.resize({ width: target, withoutEnlargement: true })
				.webp({ quality: 80, effort: 6 })
				.toFile(path.join(dir, `al-rehmat-residencia-${slug}-${w}.webp`))
		}
		meta[slug] = { width, height }
	}
	console.log("renders:", JSON.stringify(meta, null, 1))
}

async function doBrochure() {
	const dir = out("residencia", "brochure")
	await ensure(dir)
	for (let i = 1; i <= 16; i++) {
		const n = String(i).padStart(2, "0")
		const src = path.join(BROCHURE_SRC, `Al Rehmat Residencia (2)_page-00${n}.jpg`)
		await sharp(src).resize({ width: 640 }).webp({ quality: 76 }).toFile(path.join(dir, `al-rehmat-residencia-brochure-page-${n}-640.webp`))
		await sharp(src).webp({ quality: 82 }).toFile(path.join(dir, `al-rehmat-residencia-brochure-page-${n}-1600.webp`))
	}
	console.log("brochure: 16 pages")
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;")

async function ogImage({ src, file, eyebrow, title, subtitle, position = "centre" }) {
	const W = 1200
	const H = 630
	const svg = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#0b1530" stop-opacity="0.96"/>
      <stop offset="0.55" stop-color="#0b1530" stop-opacity="0.72"/>
      <stop offset="1" stop-color="#0b1530" stop-opacity="0.05"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect x="64" y="150" width="72" height="4" fill="#CBA664"/>
  <text x="64" y="128" font-family="Helvetica, Arial, sans-serif" font-size="24" letter-spacing="4" fill="#E9D3A6">${esc(eyebrow)}</text>
  ${title
		.map(
			(line, i) =>
				`<text x="64" y="${230 + i * 76}" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="66" fill="#ffffff">${esc(line)}</text>`
		)
		.join("")}
  <text x="64" y="${250 + title.length * 76}" font-family="Helvetica, Arial, sans-serif" font-size="28" fill="#d9dde8">${esc(subtitle)}</text>
  <text x="64" y="572" font-family="Helvetica, Arial, sans-serif" font-size="24" font-weight="700" fill="#CBA664">alrehmatdevelopers.com</text>
</svg>`)
	await sharp(src)
		.resize(W, H, { fit: "cover", position })
		.composite([{ input: svg, top: 0, left: 0 }])
		.jpeg({ quality: 84, mozjpeg: true })
		.toFile(path.join(root, "public", file))
	console.log("og:", file)
}

async function doOg() {
	await ogImage({
		src: path.join(RENDERS_SRC, "WhatsApp Image 2026-12-14 at 06.38.26.jpeg"),
		file: "og-image.jpg",
		eyebrow: "REAL ESTATE DEVELOPERS · LAHORE",
		title: ["Al-Rehmat", "Developers"],
		subtitle: "Plots, houses & apartments in Lahore",
		position: "right",
	})
	await ogImage({
		src: path.join(RENDERS_SRC, "WhatsApp Image 2026-12-14 at 06.38.28.jpeg"),
		file: "og-residencia.jpg",
		eyebrow: "RUDA APPROVED · SHEIKHUPURA ROAD, LAHORE",
		title: ["Al-Rehmat", "Residencia"],
		subtitle: "3–10 Marla plots on 36-month instalments",
		position: "right",
	})
	await ogImage({
		src: path.join(root, "src/assets/projectslide1.webp"),
		file: "og-meriton.jpg",
		eyebrow: "BAHRIA TOWN · LAHORE",
		title: ["Meriton", "Apartments"],
		subtitle: "Luxury apartments, offices & shops",
		position: "right",
	})
}

async function doIcons() {
	const fav = path.join(root, "public/favicon.png")
	await sharp(fav)
		.resize(160, 160, { fit: "contain", background: "#ffffff" })
		.extend({ top: 10, bottom: 10, left: 10, right: 10, background: "#ffffff" })
		.png()
		.toFile(path.join(root, "public/apple-touch-icon.png"))
	console.log("icons: apple-touch-icon.png")
}

const only = process.argv[2]
if (!only || only === "renders") await doRenders()
if (!only || only === "brochure") await doBrochure()
if (!only || only === "og") await doOg()
if (!only || only === "icons") await doIcons()
