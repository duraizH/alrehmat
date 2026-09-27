import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Al-Rehmat Developers</title>
        <meta name="description" content="The page you are looking for could not be found. Return to Al-Rehmat Developers homepage to explore our premium real estate projects." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <section className="flex flex-col items-center justify-center min-h-[60vh] px-4 sm:px-6 py-16 text-center">
        <h1 className="text-6xl sm:text-8xl font-bold text-[#CBA664] mb-4">404</h1>
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-700 mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-500 max-w-md mb-8 text-base sm:text-lg">
          Sorry, the page you are looking for doesn&apos;t exist or has been moved.
          Let us help you find your way back.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/"
            className="inline-block rounded bg-[#CBA664] px-8 py-3 text-sm font-medium uppercase text-white shadow-md transition duration-150 ease-in-out hover:bg-[#b08d55] focus:outline-none focus:ring-2 focus:ring-[#CBA664] focus:ring-offset-2"
          >
            Go Home
          </Link>
          <Link
            to="/projects"
            className="inline-block rounded border-2 border-[#CBA664] px-8 py-3 text-sm font-medium uppercase text-[#CBA664] transition duration-150 ease-in-out hover:bg-[#CBA664] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#CBA664] focus:ring-offset-2"
          >
            View Projects
          </Link>
        </div>
      </section>
    </>
  );
};

export default NotFound;
