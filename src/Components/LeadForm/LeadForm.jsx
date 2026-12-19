import { lazy, Suspense, useEffect, useId, useRef, useState } from "react"
import PropTypes from "prop-types"
import { useLocation } from "react-router-dom"
import { trackEvent } from "../../analytics"

const Confetti = lazy(() => import("react-confetti"))

const EMAILJS = {
	service: "service_lyphnfb",
	template: "template_k62rwr6",
	publicKey: "J_USET3TKmretVKY3",
}

function useWindowSize() {
	const [size, setSize] = useState({ width: 0, height: 0 })
	useEffect(() => {
		const update = () => setSize({ width: window.innerWidth, height: window.innerHeight })
		update()
		window.addEventListener("resize", update)
		return () => window.removeEventListener("resize", update)
	}, [])
	return size
}

const initial = { fname: "", lname: "", email: "", phone: "", interest: "", comments: "" }

// Abuse limits. The EmailJS public key is visible to anyone by design, so the real
// protection is server-side: restrict allowed origins + enable reCAPTCHA / rate limits
// in the EmailJS dashboard. These client checks stop casual bots and accidental resends.
const LIMITS = { fname: 60, lname: 60, email: 120, phone: 25, comments: 2000 }
const MIN_FILL_MS = 3000
const COOLDOWN_MS = 60_000
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+\d][\d\s-]{6,20}$/
// eslint-disable-next-line no-control-regex -- intentionally strips control characters from user input
const clean = (v, max) => String(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max)

/**
 * Lead / enquiry form shared by the home page, contact page and project pages.
 * Sends via EmailJS. Extra fields (phone, interest, page) are appended to the
 * message so the existing EmailJS template keeps working unchanged.
 */
const LeadForm = ({ defaultInterest = "", dark = false, submitLabel = "Send enquiry" }) => {
	const uid = useId()
	const { pathname } = useLocation()
	const { width, height } = useWindowSize()
	const [values, setValues] = useState({ ...initial, interest: defaultInterest })
	const [status, setStatus] = useState("idle") // idle | sending | sent | error | invalid | wait
	const startedAt = useRef(0)
	const lastSent = useRef(0)
	const honeypot = useRef(null)

	useEffect(() => {
		startedAt.current = Date.now()
	}, [])

	const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))

	const onSubmit = async (e) => {
		e.preventDefault()
		// Bots: filled the hidden field or submitted inhumanly fast → pretend success, send nothing.
		if (honeypot.current?.value || Date.now() - startedAt.current < MIN_FILL_MS) {
			setStatus("sent")
			return
		}
		if (Date.now() - lastSent.current < COOLDOWN_MS) {
			setStatus("wait")
			return
		}
		const v = Object.fromEntries(Object.entries(values).map(([k, val]) => [k, clean(val, LIMITS[k] || 200)]))
		if (!v.fname || !v.lname || !EMAIL_RE.test(v.email) || !v.comments || (v.phone && !PHONE_RE.test(v.phone))) {
			setStatus("invalid")
			return
		}
		setStatus("sending")
		try {
			const { default: emailjs } = await import("@emailjs/browser")
			const extra = [
				v.phone && `Phone / WhatsApp: ${v.phone}`,
				v.interest && `Interested in: ${v.interest}`,
				`Page: ${pathname}`,
			]
				.filter(Boolean)
				.join("\n")
			await emailjs.send(
				EMAILJS.service,
				EMAILJS.template,
				{
					fname: v.fname,
					lname: v.lname,
					email: v.email,
					phone: v.phone,
					interest: v.interest,
					comments: `${v.comments}\n\n${extra}`,
				},
				{ publicKey: EMAILJS.publicKey }
			)
			lastSent.current = Date.now()
			setStatus("sent")
			setValues({ ...initial, interest: defaultInterest })
			trackEvent("generate_lead", { form_location: pathname, interest: v.interest || "general" })
			setTimeout(() => setStatus("idle"), 8000)
		} catch (err) {
			console.error("Enquiry failed:", err)
			setStatus("error")
		}
	}

	const label = `block text-sm font-medium mb-1.5 ${dark ? "text-white/85" : "text-ink"}`
	const id = (n) => `${uid}-${n}`

	return (
		<>
			{status === "sent" && width > 0 && (
				<Suspense fallback={null}>
					<Confetti width={width} height={height} recycle={false} numberOfPieces={350} colors={["#CBA664", "#E9D3A6", "#0B1530", "#ffffff"]} />
				</Suspense>
			)}
			<form onSubmit={onSubmit} className="relative grid gap-4">
				{/* Honeypot: invisible to people, tempting to bots */}
				<div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
					<label htmlFor={id("website")}>Leave this field empty</label>
					<input ref={honeypot} id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
				</div>
				<div className="grid gap-4 sm:grid-cols-2">
					<div>
						<label htmlFor={id("fname")} className={label}>
							First name
						</label>
						<input id={id("fname")} name="fname" className="field" autoComplete="given-name" maxLength={LIMITS.fname} required value={values.fname} onChange={onChange} />
					</div>
					<div>
						<label htmlFor={id("lname")} className={label}>
							Last name
						</label>
						<input id={id("lname")} name="lname" className="field" autoComplete="family-name" maxLength={LIMITS.lname} required value={values.lname} onChange={onChange} />
					</div>
				</div>
				<div className="grid gap-4 sm:grid-cols-2">
					<div>
						<label htmlFor={id("email")} className={label}>
							Email
						</label>
						<input id={id("email")} name="email" type="email" className="field" autoComplete="email" maxLength={LIMITS.email} required value={values.email} onChange={onChange} />
					</div>
					<div>
						<label htmlFor={id("phone")} className={label}>
							Phone / WhatsApp
						</label>
						<input
							id={id("phone")}
							name="phone"
							type="tel"
							inputMode="tel"
							className="field"
							autoComplete="tel"
							maxLength={LIMITS.phone}
							pattern="[+0-9][0-9\s\-]{6,20}"
							placeholder="03xx xxxxxxx"
							value={values.phone}
							onChange={onChange}
						/>
					</div>
				</div>
				<div>
					<label htmlFor={id("interest")} className={label}>
						I&apos;m interested in
					</label>
					<select id={id("interest")} name="interest" className="field" value={values.interest} onChange={onChange}>
						<option value="">General enquiry</option>
						<option>Al-Rehmat Residencia — plots on instalments</option>
						<option>Al-Rehmat Residencia — 3D house design / construction</option>
						<option>Meriton Apartments — apartment</option>
						<option>Meriton Apartments — shop / office</option>
						<option>Dealer / investor partnership</option>
					</select>
				</div>
				<div>
					<label htmlFor={id("comments")} className={label}>
						Message
					</label>
					<textarea id={id("comments")} name="comments" rows={4} className="field" maxLength={LIMITS.comments} required value={values.comments} onChange={onChange} />
				</div>
				<div className="flex flex-wrap items-center gap-4">
					<button type="submit" className="btn-gold disabled:opacity-60" disabled={status === "sending"}>
						{status === "sending" ? "Sending…" : submitLabel}
					</button>
					<p role="status" aria-live="polite" className={`text-sm ${dark ? "text-white/80" : "text-gray-600"}`}>
						{status === "sent" && "Thank you! Our team will contact you shortly."}
						{status === "invalid" && <span className="text-red-600">Please check your name, email, phone and message.</span>}
						{status === "wait" && <span className="text-amber-700">You just sent a message — please wait a minute before sending another.</span>}
						{status === "error" && (
							<span className="text-red-600">Sorry, your message could not be sent. Please call or WhatsApp us instead.</span>
						)}
					</p>
				</div>
			</form>
		</>
	)
}

LeadForm.propTypes = {
	defaultInterest: PropTypes.string,
	dark: PropTypes.bool,
	submitLabel: PropTypes.string,
}

export default LeadForm
