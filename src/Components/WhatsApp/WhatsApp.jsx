import { WhatsAppWidget } from "react-whatsapp-widget"
import "react-whatsapp-widget/dist/index.css"
import { company } from "../../Data/site.js"

/** Floating WhatsApp chat widget — loaded lazily after the page is interactive. */
const WhatsApp = () => (
	<div style={{ position: "relative", zIndex: 60 }}>
		<WhatsAppWidget
			inputPlaceHolder="Type your message"
			companyName="Al-Rehmat Developers"
			replyTimeText="Typically replies within an hour"
			message={
				"Assalam-o-Alaikum! Welcome to Al-Rehmat Developers.\nAsk us about Al-Rehmat Residencia plots or Meriton apartments in Lahore."
			}
			phoneNumber={`+${company.whatsapp.number}`}
		/>
	</div>
)

export default WhatsApp
