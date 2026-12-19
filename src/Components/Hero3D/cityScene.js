/**
 * Procedural "golden hour" 3D master plan of a gated community, rendered with three.js.
 * Used as the decorative home-page hero. Loaded lazily on the client only.
 *
 * Features: rising houses intro, glowing windows + LED accents with bloom, mosque,
 * gated entrance, central park with pond, tree-lined boulevard, street lamps,
 * moving cars, floating gold particles, drag-to-orbit and mouse parallax.
 */
import * as THREE from "three"
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js"
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js"
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js"
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js"

function mulberry32(a) {
	return function () {
		a |= 0
		a = (a + 0x6d2b79f5) | 0
		let t = Math.imul(a ^ (a >>> 15), 1 | a)
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296
	}
}

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)
const easeOutBack = (t) => {
	const c1 = 1.4
	const c3 = c1 + 1
	return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
}
const clamp01 = (t) => Math.min(1, Math.max(0, t))

const FOG = 0x3a3352

function skyTexture() {
	const c = document.createElement("canvas")
	c.width = 4
	c.height = 512
	const g = c.getContext("2d")
	const grd = g.createLinearGradient(0, 0, 0, 512)
	grd.addColorStop(0, "#081129")
	grd.addColorStop(0.3, "#16224a")
	grd.addColorStop(0.52, "#3a3352")
	grd.addColorStop(0.62, "#9a6a55")
	grd.addColorStop(0.7, "#e0a565")
	grd.addColorStop(0.78, "#3a3352")
	grd.addColorStop(1, "#1b1f33")
	g.fillStyle = grd
	g.fillRect(0, 0, 4, 512)
	const tex = new THREE.CanvasTexture(c)
	tex.colorSpace = THREE.SRGBColorSpace
	return tex
}

export function createCityScene(container, { reducedMotion = false, onReady } = {}) {
	const rand = mulberry32(20)
	const small = container.clientWidth < 768
	const disposables = []
	const track = (o) => (disposables.push(o), o)

	/* ── Renderer ─────────────────────────────────────────── */
	const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" })
	renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75))
	renderer.setSize(container.clientWidth, container.clientHeight, false)
	renderer.outputColorSpace = THREE.SRGBColorSpace
	renderer.toneMapping = THREE.ACESFilmicToneMapping
	renderer.toneMappingExposure = 1.05
	renderer.shadowMap.enabled = !small
	renderer.shadowMap.type = THREE.PCFSoftShadowMap
	const canvas = renderer.domElement
	canvas.setAttribute("aria-hidden", "true")
	canvas.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y;"
	container.appendChild(canvas)

	/* ── Scene & camera ───────────────────────────────────── */
	const scene = new THREE.Scene()
	scene.background = track(skyTexture())
	scene.fog = new THREE.Fog(FOG, 60, 135)

	const camera = new THREE.PerspectiveCamera(small ? 42 : 32, container.clientWidth / container.clientHeight, 0.5, 400)
	const target = new THREE.Vector3(small ? 0 : -6, 0, 0)

	/* ── Lights ───────────────────────────────────────────── */
	scene.add(new THREE.HemisphereLight(0x8fa6ff, 0x2a1d10, 0.75))
	const sun = new THREE.DirectionalLight(0xffb470, 2.1)
	sun.position.set(-45, 30, 26)
	sun.castShadow = !small
	sun.shadow.mapSize.set(2048, 2048)
	Object.assign(sun.shadow.camera, { left: -60, right: 60, top: 60, bottom: -60, near: 1, far: 160 })
	sun.shadow.bias = -0.0004
	sun.shadow.normalBias = 0.03
	scene.add(sun)
	const rim = new THREE.DirectionalLight(0x6f86ff, 0.45)
	rim.position.set(40, 18, -30)
	scene.add(rim)

	/* ── Shared geometry / materials ──────────────────────── */
	const box = track(new THREE.BoxGeometry(1, 1, 1))
	const std = (color, extra = {}) => track(new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.05, ...extra }))
	const glow = (color, mult = 1) => {
		const m = track(new THREE.MeshBasicMaterial({ color, toneMapped: true }))
		m.color.multiplyScalar(mult)
		return m
	}

	/* ── Ground, roads, boulevard ─────────────────────────── */
	const ground = new THREE.Mesh(track(new THREE.PlaneGeometry(320, 320)), std(0x26341f, { roughness: 1 }))
	ground.rotation.x = -Math.PI / 2
	ground.receiveShadow = true
	scene.add(ground)

	const roadMat = std(0x161b27, { roughness: 0.9 })
	const STREETS = [-30, -20, -10, 0, 10, 20, 30]
	const roads = new THREE.InstancedMesh(box, roadMat, STREETS.length + 1)
	const m4 = new THREE.Matrix4()
	const q = new THREE.Quaternion()
	const v = new THREE.Vector3()
	const s = new THREE.Vector3()
	STREETS.forEach((z, i) => {
		roads.setMatrixAt(i, m4.compose(v.set(0, 0.01, z), q.identity(), s.set(84, 0.02, 2.6)))
	})
	roads.setMatrixAt(STREETS.length, m4.compose(v.set(0, 0.012, 0), q.identity(), s.set(7, 0.02, 92)))
	roads.receiveShadow = true
	scene.add(roads)

	// dashed lane markings
	const dashes = []
	STREETS.forEach((z) => {
		for (let x = -40; x <= 40; x += 2.4) if (Math.abs(x) > 4) dashes.push([x, z, 0])
	})
	for (let z = -44; z <= 44; z += 2.4) {
		dashes.push([-2.1, z, 1])
		dashes.push([2.1, z, 1])
	}
	const dashMesh = new THREE.InstancedMesh(box, glow(0x8f8262, 0.6), dashes.length)
	dashes.forEach(([x, z, rot], i) => {
		q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot ? Math.PI / 2 : 0)
		dashMesh.setMatrixAt(i, m4.compose(v.set(x, 0.03, z), q, s.set(1, 0.01, 0.08)))
	})
	scene.add(dashMesh)

	// boulevard median
	const median = new THREE.Mesh(box, std(0x2f4a2b))
	median.position.set(0, 0.08, 0)
	median.scale.set(1.4, 0.16, 92)
	median.receiveShadow = true
	scene.add(median)

	/* ── Park with pond ───────────────────────────────────── */
	const park = new THREE.Mesh(track(new THREE.CircleGeometry(10.5, 64)), std(0x33502f))
	park.rotation.x = -Math.PI / 2
	park.position.y = 0.05
	park.receiveShadow = true
	scene.add(park)
	const path = new THREE.Mesh(track(new THREE.RingGeometry(5.6, 6.4, 64)), std(0xcbb48a))
	path.rotation.x = -Math.PI / 2
	path.position.y = 0.07
	scene.add(path)
	const pond = new THREE.Mesh(
		track(new THREE.CircleGeometry(4.4, 64)),
		std(0x1f4a73, { roughness: 0.12, metalness: 0.75, emissive: 0x0b2440, emissiveIntensity: 0.6 })
	)
	pond.rotation.x = -Math.PI / 2
	pond.position.y = 0.08
	scene.add(pond)
	const fountain = new THREE.Mesh(track(new THREE.CylinderGeometry(0.25, 0.4, 1.2, 16)), glow(0xdff3ff, 1.6))
	fountain.position.set(0, 0.6, 0)
	scene.add(fountain)

	/* ── Houses (instanced) ───────────────────────────────── */
	const palette = [0xefe6d6, 0xe4d6bd, 0xf4f2ee, 0xd8c3a0]
	const accent = [0x3a3d45, 0x8f8a84, 0x5a4636, 0xefe6d6]
	const houses = []
	STREETS.forEach((zs) => {
		for (const side of [-1, 1]) {
			for (let x = -38; x <= 38; x += 4) {
				if (Math.abs(x) < 5) continue
				const z = zs + side * 3.1
				if (Math.hypot(x, z) < 12.5) continue
				if (Math.abs(z) > 36) continue
				houses.push({
					x: x + (rand() - 0.5) * 0.3,
					z,
					rot: side < 0 ? 0 : Math.PI,
					baseColor: palette[Math.floor(rand() * palette.length)],
					upperColor: rand() < 0.35 ? accent[Math.floor(rand() * accent.length)] : palette[Math.floor(rand() * palette.length)],
					upperW: 1.9 + rand() * 1.1,
					upperOff: (rand() - 0.5) * 0.9,
					pent: rand() < 0.22,
					led: rand() < 0.55,
					lit: [rand() < 0.82, rand() < 0.75, rand() < 0.6],
					delay: 0,
				})
			}
		}
	})
	const maxDist = Math.max(...houses.map((h) => Math.hypot(h.x, h.z)))
	houses.forEach((h) => (h.delay = (Math.hypot(h.x, h.z) / maxDist) * 1.6 + rand() * 0.25))

	const N = houses.length
	const parts = {
		base: new THREE.InstancedMesh(box, std(0xffffff), N),
		upper: new THREE.InstancedMesh(box, std(0xffffff), N),
		slab: new THREE.InstancedMesh(box, std(0x2b2f38, { roughness: 0.6 }), N),
		pent: new THREE.InstancedMesh(box, std(0xf1ede6), N),
		wall: new THREE.InstancedMesh(box, std(0xd9cdb6), N),
		gate: new THREE.InstancedMesh(box, std(0x1e2129, { metalness: 0.6, roughness: 0.4 }), N),
		win: new THREE.InstancedMesh(box, glow(0xffffff, 1), N * 3),
		led: new THREE.InstancedMesh(box, glow(0xffc46b, 3.2), N),
	}
	Object.values(parts).forEach((p) => {
		p.castShadow = p !== parts.win && p !== parts.led
		p.receiveShadow = true
		p.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
		scene.add(p)
	})
	const winLit = new THREE.Color(0xffc987).multiplyScalar(2.6)
	const winDim = new THREE.Color(0x1b2333)
	const col = new THREE.Color()
	houses.forEach((h, i) => {
		parts.base.setColorAt(i, col.setHex(h.baseColor))
		parts.upper.setColorAt(i, col.setHex(h.upperColor))
		for (let k = 0; k < 3; k++) parts.win.setColorAt(i * 3 + k, h.lit[k] ? winLit : winDim)
	})

	// local part transforms (front of house faces +z)
	const local = (x, y, z, w, hgt, d) => new THREE.Matrix4().compose(new THREE.Vector3(x, y + hgt / 2, z), new THREE.Quaternion(), new THREE.Vector3(w, hgt, d))
	const hidden = new THREE.Matrix4().makeScale(0, 0, 0)
	const houseM = new THREE.Matrix4()
	const tmp = new THREE.Matrix4()
	const yAxis = new THREE.Vector3(0, 1, 0)

	houses.forEach((h) => {
		h.l = {
			base: local(0, 0, 0, 3, 2.3, 3.1),
			upper: local(h.upperOff, 2.3, -0.15, h.upperW, 2.0, 2.7),
			slab: local(h.upperOff * 0.6, 4.3, 0.05, Math.min(3.5, h.upperW + 0.7), 0.16, 3.3),
			pent: h.pent ? local(-h.upperOff, 4.46, -0.5, 1.4, 1.3, 1.6) : null,
			wall: local(0, 0, 1.95, 3.0, 0.7, 0.14),
			gate: local(0.75, 0, 1.97, 1.2, 0.85, 0.1),
			win: [
				local(-0.6, 0.7, 1.56, 1.1, 0.95, 0.04),
				local(h.upperOff, 2.75, 1.21, Math.max(0.9, h.upperW - 0.7), 1.1, 0.04),
				local(0.85, 0.7, 1.56, 0.5, 1.4, 0.04),
			],
			led: h.led ? local(h.upperOff + h.upperW / 2 + 0.03, 2.3, 1.0, 0.06, 2.0, 0.06) : null,
		}
	})

	const placeHouses = (t) => {
		houses.forEach((h, i) => {
			const p = reducedMotion ? 1 : clamp01((t - h.delay) / 1.1)
			const sy = Math.max(0.0001, easeOutBack(p))
			q.setFromAxisAngle(yAxis, h.rot)
			houseM.compose(v.set(h.x, 0, h.z), q, s.set(1, sy, 1))
			const set = (mesh, idx, l) => mesh.setMatrixAt(idx, l ? tmp.multiplyMatrices(houseM, l) : hidden)
			set(parts.base, i, h.l.base)
			set(parts.upper, i, h.l.upper)
			set(parts.slab, i, h.l.slab)
			set(parts.pent, i, h.l.pent)
			set(parts.wall, i, h.l.wall)
			set(parts.gate, i, h.l.gate)
			h.l.win.forEach((l, k) => set(parts.win, i * 3 + k, l))
			set(parts.led, i, h.l.led)
		})
		Object.values(parts).forEach((p) => (p.instanceMatrix.needsUpdate = true))
	}

	/* ── Mosque (landmark) ────────────────────────────────── */
	const mosque = new THREE.Group()
	const white = std(0xf3efe6)
	const gold = std(0xcba664, { metalness: 0.8, roughness: 0.3, emissive: 0x5a3f14, emissiveIntensity: 0.4 })
	const mBase = new THREE.Mesh(box, white)
	mBase.scale.set(9, 3.2, 7)
	mBase.position.y = 1.6
	const dome = new THREE.Mesh(track(new THREE.SphereGeometry(2.6, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2)), white)
	dome.position.y = 3.2
	dome.scale.y = 1.25
	const drum = new THREE.Mesh(track(new THREE.CylinderGeometry(2.7, 2.7, 0.6, 40)), white)
	drum.position.y = 3.5
	const finial = new THREE.Mesh(track(new THREE.ConeGeometry(0.18, 1.4, 12)), gold)
	finial.position.y = 7
	mosque.add(mBase, drum, dome, finial)
	for (const x of [-5.4, 5.4]) {
		const shaft = new THREE.Mesh(track(new THREE.CylinderGeometry(0.32, 0.42, 10, 16)), white)
		shaft.position.set(x, 5, 2.4)
		const balcony = new THREE.Mesh(track(new THREE.CylinderGeometry(0.62, 0.62, 0.25, 16)), white)
		balcony.position.set(x, 7.6, 2.4)
		const cap = new THREE.Mesh(track(new THREE.ConeGeometry(0.42, 1.6, 16)), gold)
		cap.position.set(x, 10.8, 2.4)
		const ring = new THREE.Mesh(box, glow(0xffd28a, 2.4))
		ring.scale.set(0.9, 0.08, 0.9)
		ring.position.set(x, 7.8, 2.4)
		mosque.add(shaft, balcony, cap, ring)
	}
	const archGlow = new THREE.Mesh(box, glow(0xffcf86, 2.2))
	archGlow.scale.set(2, 1.8, 0.05)
	archGlow.position.set(0, 0.9, 3.53)
	mosque.add(archGlow)
	mosque.traverse((o) => o.isMesh && ((o.castShadow = true), (o.receiveShadow = true)))
	mosque.position.set(0, 0, -42)
	scene.add(mosque)

	/* ── Gated entrance ───────────────────────────────────── */
	const gate = new THREE.Group()
	const stone = std(0xe8dcc4)
	for (const x of [-4.6, 4.6]) {
		const pillar = new THREE.Mesh(box, stone)
		pillar.scale.set(1.4, 5.6, 1.4)
		pillar.position.set(x, 2.8, 0)
		const lamp = new THREE.Mesh(track(new THREE.SphereGeometry(0.28, 16, 12)), glow(0xffd28a, 3))
		lamp.position.set(x, 5.9, 0)
		gate.add(pillar, lamp)
	}
	const lintel = new THREE.Mesh(box, stone)
	lintel.scale.set(11, 1, 1.5)
	lintel.position.y = 6
	const sign = new THREE.Mesh(box, glow(0xf2c46b, 3.4))
	sign.scale.set(6.5, 0.22, 0.05)
	sign.position.set(0, 6, 0.78)
	gate.add(lintel, sign)
	gate.traverse((o) => o.isMesh && (o.castShadow = true))
	gate.position.set(0, 0, 40)
	scene.add(gate)

	/* ── Trees ────────────────────────────────────────────── */
	const treePts = []
	for (let z = -36; z <= 36; z += 3) if (Math.abs(z) > 11) treePts.push([0, z, 1])
	for (let i = 0; i < 22; i++) {
		const a = (i / 22) * Math.PI * 2
		treePts.push([Math.cos(a) * 8.2, Math.sin(a) * 8.2, 1.1])
	}
	STREETS.forEach((zs) => {
		for (let x = -38; x <= 38; x += 6.5) if (Math.abs(x) > 6 && rand() < 0.7) treePts.push([x + 1.5, zs + 1.6 * (rand() < 0.5 ? -1 : 1), 0.8])
	})
	for (let i = 0; i < 60; i++) {
		const a = rand() * Math.PI * 2
		const r = 46 + rand() * 30
		treePts.push([Math.cos(a) * r, Math.sin(a) * r, 1.2 + rand()])
	}
	const foliageGeo = track(new THREE.IcosahedronGeometry(0.75, 0))
	const trunkGeo = track(new THREE.CylinderGeometry(0.08, 0.12, 1, 6))
	const foliage = new THREE.InstancedMesh(foliageGeo, std(0xffffff, { flatShading: true }), treePts.length)
	const trunks = new THREE.InstancedMesh(trunkGeo, std(0x4a3626), treePts.length)
	foliage.castShadow = trunks.castShadow = true
	const greens = [0x2f5d3a, 0x3d6b3f, 0x29513a, 0x4a7a43]
	treePts.forEach((_, i) => foliage.setColorAt(i, col.setHex(greens[i % greens.length])))
	const placeTrees = (t) => {
		treePts.forEach(([x, z, sc], i) => {
			const p = reducedMotion ? 1 : clamp01((t - 1.2 - (i % 30) * 0.03) / 0.7)
			const k = Math.max(0.0001, easeOutBack(p)) * sc
			foliage.setMatrixAt(i, m4.compose(v.set(x, 1.45 * k, z), q.identity(), s.set(k, k * 1.35, k)))
			trunks.setMatrixAt(i, m4.compose(v.set(x, 0.5 * k, z), q.identity(), s.set(k, k, k)))
		})
		foliage.instanceMatrix.needsUpdate = trunks.instanceMatrix.needsUpdate = true
	}
	scene.add(foliage, trunks)

	/* ── Street lamps ─────────────────────────────────────── */
	const lampPts = []
	for (let z = -36; z <= 36; z += 6) if (Math.abs(z) > 11) lampPts.push([-3.8, z], [3.8, z])
	const poles = new THREE.InstancedMesh(box, std(0x2a2d35), lampPts.length)
	const bulbs = new THREE.InstancedMesh(track(new THREE.SphereGeometry(0.16, 10, 8)), glow(0xffd28a, 3.5), lampPts.length)
	lampPts.forEach(([x, z], i) => {
		poles.setMatrixAt(i, m4.compose(v.set(x, 1.3, z), q.identity(), s.set(0.08, 2.6, 0.08)))
		bulbs.setMatrixAt(i, m4.compose(v.set(x, 2.65, z), q.identity(), s.set(1, 1, 1)))
	})
	scene.add(poles, bulbs)

	/* ── Cars ─────────────────────────────────────────────── */
	const cars = Array.from({ length: small ? 10 : 18 }, (_, i) => {
		const vertical = i % 5 === 0
		return {
			vertical,
			lane: vertical ? (i % 2 ? 1.1 : -1.1) : STREETS[i % STREETS.length] + (i % 2 ? 0.6 : -0.6),
			dir: i % 2 ? 1 : -1,
			pos: rand() * 80 - 40,
			speed: 3 + rand() * 3,
		}
	})
	const carBody = new THREE.InstancedMesh(box, std(0xffffff, { metalness: 0.5, roughness: 0.35 }), cars.length)
	const carLight = new THREE.InstancedMesh(box, glow(0xfff1cf, 3.2), cars.length)
	const carTail = new THREE.InstancedMesh(box, glow(0xff3b30, 2.4), cars.length)
	const carCols = [0xf5f5f5, 0x1c1f26, 0x8a1c1c, 0x2b4c7e, 0xb8b8b8]
	cars.forEach((_, i) => carBody.setColorAt(i, col.setHex(carCols[i % carCols.length])))
	carBody.castShadow = true
	scene.add(carBody, carLight, carTail)
	const placeCars = (dt) => {
		cars.forEach((c, i) => {
			c.pos += c.dir * c.speed * dt
			if (c.pos > 44) c.pos = -44
			if (c.pos < -44) c.pos = 44
			const rot = c.vertical ? (c.dir > 0 ? 0 : Math.PI) : c.dir > 0 ? Math.PI / 2 : -Math.PI / 2
			q.setFromAxisAngle(yAxis, rot)
			const x = c.vertical ? c.lane : c.pos
			const z = c.vertical ? c.pos : c.lane
			houseM.compose(v.set(x, 0, z), q, s.set(1, 1, 1))
			carBody.setMatrixAt(i, tmp.multiplyMatrices(houseM, local(0, 0.12, 0, 0.5, 0.38, 1.05)))
			carLight.setMatrixAt(i, tmp.multiplyMatrices(houseM, local(0, 0.22, 0.54, 0.42, 0.08, 0.04)))
			carTail.setMatrixAt(i, tmp.multiplyMatrices(houseM, local(0, 0.24, -0.54, 0.42, 0.06, 0.04)))
		})
		carBody.instanceMatrix.needsUpdate = carLight.instanceMatrix.needsUpdate = carTail.instanceMatrix.needsUpdate = true
	}

	/* ── Gold particles ───────────────────────────────────── */
	const PCOUNT = small ? 220 : 480
	const pGeo = track(new THREE.BufferGeometry())
	const pPos = new Float32Array(PCOUNT * 3)
	for (let i = 0; i < PCOUNT; i++) {
		pPos[i * 3] = (rand() - 0.5) * 90
		pPos[i * 3 + 1] = 3 + rand() * 20
		pPos[i * 3 + 2] = (rand() - 0.5) * 90
	}
	pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3))
	const pMat = track(
		new THREE.PointsMaterial({
			color: new THREE.Color(0xf3d08f).multiplyScalar(2),
			size: small ? 0.22 : 0.18,
			transparent: true,
			opacity: 0.85,
			depthWrite: false,
			blending: THREE.AdditiveBlending,
		})
	)
	const particles = new THREE.Points(pGeo, pMat)
	scene.add(particles)

	/* ── Post-processing (bloom on emissive lights) ───────── */
	let composer = null
	let bloom = null
	if (!small) {
		composer = new EffectComposer(renderer)
		composer.addPass(new RenderPass(scene, camera))
		bloom = new UnrealBloomPass(new THREE.Vector2(container.clientWidth, container.clientHeight), 0.85, 0.55, 1.05)
		composer.addPass(bloom)
		composer.addPass(new OutputPass())
	}

	/* ── Interaction: drag to orbit + pointer parallax ────── */
	const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
	let angle = -0.55
	let velocity = 0
	let dragging = false
	let lastX = 0
	let lastInteract = -10
	const onPointerDown = (e) => {
		dragging = true
		lastX = e.clientX
		velocity = 0
		canvas.style.cursor = "grabbing"
	}
	const onPointerMove = (e) => {
		const r = container.getBoundingClientRect()
		pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2
		pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2
		if (!dragging) return
		const dx = e.clientX - lastX
		lastX = e.clientX
		velocity = -dx * 0.0045
		angle += velocity
		lastInteract = clock.elapsedTime
	}
	const onPointerUp = () => {
		dragging = false
		canvas.style.cursor = "grab"
	}
	canvas.style.cursor = "grab"
	canvas.addEventListener("pointerdown", onPointerDown)
	window.addEventListener("pointermove", onPointerMove, { passive: true })
	window.addEventListener("pointerup", onPointerUp)

	/* ── Loop ─────────────────────────────────────────────── */
	const clock = new THREE.Clock()
	let running = true
	let visible = true
	let raf = 0
	let readyFired = false
	const INTRO = 3.4

	const frame = () => {
		const dt = Math.min(clock.getDelta(), 0.05)
		const t = clock.elapsedTime

		if (t < INTRO + 1.2 || reducedMotion) {
			placeHouses(t)
			placeTrees(t)
			const w = reducedMotion ? 1 : clamp01((t - 1.6) / 1.2)
			parts.win.material.color.setScalar(w)
			parts.led.material.color.setRGB(3.2 * w, 2.4 * w, 1.3 * w)
		}

		if (!reducedMotion) {
			if (!dragging) {
				velocity *= 0.94
				angle += velocity
				if (t - lastInteract > 2.5) angle += dt * 0.035
			}
			placeCars(dt)
			particles.rotation.y = t * 0.015
			particles.position.y = Math.sin(t * 0.4) * 0.6
		}

		pointer.x += (pointer.tx - pointer.x) * 0.04
		pointer.y += (pointer.ty - pointer.y) * 0.04

		const intro = reducedMotion ? 1 : easeOutCubic(clamp01(t / INTRO))
		const scrollK = Math.min(window.scrollY / Math.max(1, container.clientHeight), 1)
		const radius = THREE.MathUtils.lerp(30, small ? 72 : 60, intro) - scrollK * 8
		const height = THREE.MathUtils.lerp(48, small ? 40 : 28, intro) + pointer.y * -2.5 + scrollK * 6
		const a = angle + pointer.x * 0.12
		camera.position.set(target.x + Math.sin(a) * radius, height, target.z + Math.cos(a) * radius)
		camera.lookAt(target)

		if (composer) composer.render()
		else renderer.render(scene, camera)

		if (!readyFired) {
			readyFired = true
			onReady?.()
		}
	}

	const loop = () => {
		raf = requestAnimationFrame(loop)
		if (running && visible) frame()
	}

	if (reducedMotion) {
		// Static, fully built scene: render once (and again on resize).
		frame()
	} else {
		loop()
	}

	/* ── Resize / visibility ──────────────────────────────── */
	const resize = () => {
		const w = container.clientWidth
		const h = container.clientHeight
		if (!w || !h) return
		renderer.setSize(w, h, false)
		composer?.setSize(w, h)
		bloom?.setSize(w, h)
		camera.aspect = w / h
		camera.updateProjectionMatrix()
		if (reducedMotion) frame()
	}
	const ro = new ResizeObserver(resize)
	ro.observe(container)
	const io = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting
		if (visible) clock.getDelta()
	})
	io.observe(container)
	const onVis = () => {
		running = !document.hidden
		if (running) clock.getDelta()
	}
	document.addEventListener("visibilitychange", onVis)

	return {
		dispose() {
			cancelAnimationFrame(raf)
			ro.disconnect()
			io.disconnect()
			document.removeEventListener("visibilitychange", onVis)
			canvas.removeEventListener("pointerdown", onPointerDown)
			window.removeEventListener("pointermove", onPointerMove)
			window.removeEventListener("pointerup", onPointerUp)
			scene.traverse((o) => {
				if (o.isInstancedMesh) o.dispose()
			})
			disposables.forEach((d) => d.dispose?.())
			composer?.dispose?.()
			renderer.dispose()
			renderer.forceContextLoss()
			canvas.remove()
		},
	}
}
