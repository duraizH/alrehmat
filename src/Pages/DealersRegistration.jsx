import { useEffect } from "react";
import ReactGA from "react-ga4";
import { Helmet } from "react-helmet";
import DealerContactForm from "../Components/DealerContactForm/DealerContactForm";
import DealersDetails from "../Components/DealersDetails/DealersDetails";

const DealersRegistration = () => {
    //  useEffect(() => {
    //    ReactGA.pageview(window.location.pathname + window.location.search);
    //  }, []);
  return (
    <>
      <Helmet>
        <title>Dealers Registration | Al-Rehmat Developers - Partner With Us</title>
        <meta
          name="description"
          content="Register as a dealer with Al-Rehmat Developers (Al Rehmat Developers) and partner with Pakistan's trusted real estate company. Sell premium properties like Meriton and Al-Rehmat Residencia."
        />
        <link rel="canonical" href="https://alrehmatdevelopers.com/registration" />
        <meta property="og:title" content="Dealers Registration | Al-Rehmat Developers" />
        <meta property="og:description" content="Register as a dealer with Al-Rehmat Developers and partner with Pakistan's trusted real estate company." />
        <meta property="og:url" content="https://alrehmatdevelopers.com/registration" />
        <meta property="og:image" content="https://alrehmatdevelopers.com/og-image.jpg" />
        <meta name="twitter:title" content="Dealers Registration | Al-Rehmat Developers" />
        <meta name="twitter:description" content="Partner with Al-Rehmat Developers — register as a dealer to sell premium real estate." />
        <meta name="twitter:image" content="https://alrehmatdevelopers.com/og-image.jpg" />
      </Helmet>
      <DealersDetails />
      {/* <DealerContactForm /> */}
    </>
  );
};
export default DealersRegistration;
