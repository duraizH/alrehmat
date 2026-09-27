import { useEffect } from "react";
import ReactGA from "react-ga4";
import { Helmet } from "react-helmet";
import { Suspense } from "react";
import MeritonAmeneties from "../Components/MeritonAmeneties/MeritonAmeneties";
import MeritonFloorPlan from "../Components/MeritonFloorPlan/MeritonFloorPlan";
import MeritonFormula from "../Components/MeritonFormula/MeritonFormula";
import { MeritonInterior } from "../Components/MeritonInterior/MeritonInterior";
import MeritonOverView from "../Components/MeritonOverView/MeritonOverView";

import Loader from "../Components/Loader/Loader";

const Meriton = () => {
    //  useEffect(() => {
    //    ReactGA.pageview(window.location.pathname + window.location.search);
    //  }, []);
  return (
    <>
      <Helmet>
        <title>Meriton by Al-Rehmat Developers | Luxury Real Estate Project in Pakistan</title>
        <meta name="description" content="Discover Meriton by Al-Rehmat Developers (Al Rehmat Developers) — a premier luxury real estate project in Pakistan. Premium floor plans, world-class amenities, and exceptional ROI. Book now!" />
        <link rel="canonical" href="https://alrehmatdevelopers.com/projects/meriton" />
        <meta property="og:title" content="Meriton | Al-Rehmat Developers" />
        <meta property="og:description" content="Discover Meriton — a premier luxury real estate project by Al-Rehmat Developers. Premium floor plans, amenities, and exceptional ROI." />
        <meta property="og:url" content="https://alrehmatdevelopers.com/projects/meriton" />
        <meta property="og:image" content="https://alrehmatdevelopers.com/og-image.jpg" />
        <meta name="twitter:title" content="Meriton | Al-Rehmat Developers" />
        <meta name="twitter:description" content="Discover Meriton — luxury real estate project by Al-Rehmat Developers with premium amenities." />
        <meta name="twitter:image" content="https://alrehmatdevelopers.com/og-image.jpg" />
      </Helmet>
      <Suspense fallback={<Loader />}>
        <MeritonOverView />
        <MeritonAmeneties />
        <MeritonFormula />
        <MeritonFloorPlan />
        <MeritonInterior />
      </Suspense>
    </>
  );
};

export default Meriton;
