import logo from "../../assets/logos.png"

/** Route-level loading fallback (only seen on client-side navigation to a not-yet-loaded page). */
const Loader = () => (
	<div role="status" aria-label="Loading" className="flex min-h-[60vh] w-full items-center justify-center bg-white">
		<img src={logo} alt="" width="1385" height="269" className="w-48 animate-pulse sm:w-64" />
	</div>
)

export default Loader
