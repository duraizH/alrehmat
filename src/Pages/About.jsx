import Aboutbanners from "../Components/Aboutbanners/Aboutbanners"
import { Helmet } from "react-helmet"

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us | Al-Rehmat Developers - Our Story &amp; Mission</title>
        <meta name="description" content="Learn about Al-Rehmat Developers (Al Rehmat Developers), Pakistan's trusted real estate company. Discover our history, mission, and premium projects like Meriton and Al-Rehmat Residencia." />
        <link rel="canonical" href="https://alrehmatdevelopers.com/about" />
        <meta property="og:title" content="About Us | Al-Rehmat Developers" />
        <meta property="og:description" content="Learn about Al-Rehmat Developers, Pakistan's trusted real estate company. Discover our history, mission, and premium projects." />
        <meta property="og:url" content="https://alrehmatdevelopers.com/about" />
        <meta property="og:image" content="https://alrehmatdevelopers.com/og-image.jpg" />
        <meta name="twitter:title" content="About Us | Al-Rehmat Developers" />
        <meta name="twitter:description" content="Learn about Al-Rehmat Developers, Pakistan's trusted real estate company." />
        <meta name="twitter:image" content="https://alrehmatdevelopers.com/og-image.jpg" />
      </Helmet>
      <Aboutbanners/>
    </>
  )
}
export default About;