// eslint-disable-next-line no-unused-vars
import { useEffect } from "react";
import Hero from '../Components/Hero/Hero';
import Work from '../Components/Work/Work';
import CTA from '../Components/CTA/CTA';
import ProjectsCarousal from '../Components/ProjectsCarousal/ProjectsCarousal';
import { Helmet } from 'react-helmet';

const Home = () => {
    //  useEffect(() => {
    //    ReactGA.pageview(window.location.pathname + window.location.search);
    //  }, []);
  return (
    <>
      <Helmet>
        <title>Al-Rehmat Developers | Premium Real Estate &amp; Construction in Pakistan</title>
        <meta name="description" content="Al-Rehmat Developers (Al Rehmat Developers) — Pakistan's trusted real estate & construction company. Premium residential & commercial projects including Meriton and Al-Rehmat Residencia. Book your plot today!" />
        <link rel="canonical" href="https://alrehmatdevelopers.com/" />
        <meta property="og:title" content="Al-Rehmat Developers | Premium Real Estate & Construction in Pakistan" />
        <meta property="og:description" content="Al-Rehmat Developers — Pakistan's trusted real estate & construction company. Premium residential & commercial projects including Meriton and Al-Rehmat Residencia." />
        <meta property="og:url" content="https://alrehmatdevelopers.com/" />
        <meta property="og:image" content="https://alrehmatdevelopers.com/og-image.jpg" />
        <meta name="twitter:title" content="Al-Rehmat Developers | Premium Real Estate & Construction" />
        <meta name="twitter:description" content="Al-Rehmat Developers — Pakistan's trusted real estate & construction. Premium projects including Meriton and Al-Rehmat Residencia." />
        <meta name="twitter:image" content="https://alrehmatdevelopers.com/og-image.jpg" />
      </Helmet>
      <Hero />
      <Work />
      <ProjectsCarousal />
      <CTA />
    </>
  );
}

export default Home;
