import ContactForm from '../Components/ContactForm/ContactForm'
import { Helmet } from 'react-helmet'

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us | Al-Rehmat Developers - Get in Touch</title>
        <meta name="description" content="Contact Al-Rehmat Developers (Al Rehmat Developers) for real estate inquiries, project bookings, plot details, and construction services in Pakistan. Call +923010000762." />
        <link rel="canonical" href="https://alrehmatdevelopers.com/contact" />
        <meta property="og:title" content="Contact Us | Al-Rehmat Developers" />
        <meta property="og:description" content="Contact Al-Rehmat Developers for real estate inquiries, project bookings, and construction services in Pakistan." />
        <meta property="og:url" content="https://alrehmatdevelopers.com/contact" />
        <meta property="og:image" content="https://alrehmatdevelopers.com/og-image.jpg" />
        <meta name="twitter:title" content="Contact Us | Al-Rehmat Developers" />
        <meta name="twitter:description" content="Get in touch with Al-Rehmat Developers for real estate inquiries and project bookings." />
        <meta name="twitter:image" content="https://alrehmatdevelopers.com/og-image.jpg" />
      </Helmet>
      <ContactForm/>
    </>
  )
}
export default Contact;