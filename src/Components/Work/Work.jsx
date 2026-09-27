
import useEmblaCarousel from "embla-carousel-react";

import "./Work.css";
import Autoplay from "embla-carousel-autoplay";
import {
  Typography,
  Button,
} from "@material-tailwind/react";
import { UsersIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";
import work1 from "../../assets/work/d1.jpg"
import work2 from "../../assets/work/d2.jpg";
import work3 from "../../assets/work/d3.jpg";
import work4 from "../../assets/work/d4.jpg";
import work5 from "../../assets/work/d5.jpg";
import w1 from "../../assets/main-project-slides/w1.webp"
import w2 from "../../assets/main-project-slides/w2.webp"
import w3 from "../../assets/main-project-slides/w3.webp"
import w4 from "../../assets/main-project-slides/w4.webp"
import w5 from "../../assets/main-project-slides/w5.webp"
import w6 from "../../assets/main-project-slides/w6.webp"
import w7 from "../../assets/main-project-slides/w7.webp"
import w8 from "../../assets/main-project-slides/w8.webp"
const autoplayOptions = {
  delay: 4000,
  rootNode: (emblaRoot) => emblaRoot.parentElement,
};


const Work = () => {
   const [emblaRef] = useEmblaCarousel({ loop: true }, [
     Autoplay(autoplayOptions),
   ]);
  return (
    <div className="work-container grid grid-cols-1 lg:grid-cols-2 gap-6 mt-20 md:mt-24 xl:max-w-[1200px] lg:max-w-[1000px] md:max-w-[700px] w-full mx-auto px-4 sm:px-6">
      <div className="work-text-container lg:col-span-1">
        <div className="mx-auto mt-4 w-full px-2 sm:px-4 lg:px-12">
          <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-white p-3 text-center shadow-lg">
            <UsersIcon className="h-6 w-6  text-[#CBA664] " />
          </div>
          <Typography
            variant="h3"
            className="mb-3 font-bold  text-[#CBA664] font-arvo"
            color="blue-gray"
          >
            Working with us is a pleasure
          </Typography>
          <Typography className="mb-8 text-sm sm:text-base lg:text-base font-normal font-arvo text-blue-gray-500">
            Al Rehmat Developers is more than a construction company; we are the
            architects of possibilities. With a legacy of excellence in the
            construction industry, we have established ourselves as visionaries
            who transform concepts into tangible, awe-inspiring structures.
            Whether you're an investor seeking lucrative opportunities, a
            realtor looking for strategic partnerships, or a client envisioning
            your dream project, Al Rehmat Developers is your trusted partner in
            realizing aspirations.
            <br />
            <br />
            For Investors: Al Rehmat Developers offers a platform for strategic
            investment in transformative projects. Join us in shaping the future
            of real estate development, where your investments not only yield
            substantial returns but contribute to the creation of iconic
            landmarks.
          </Typography>
          <Link
            to="/about"
            title="Learn more about Al-Rehmat Developers"
          >
            <Button variant="outlined">read more</Button>
          </Link>
        </div>
      </div>
      <div className="carousal-container lg:col-span-1 md:justify-center md:mt-12 px-2 sm:px-4">
        <div className="embla" ref={emblaRef}>
          <div className="embla__container">
             <div className="embla__slide">
              <img
                style={{ height: "100%", width: "100%", objectFit: "fill" }}
                src={w1}
                alt="Al-Rehmat Developers construction site progress"
                loading="lazy"
                decoding="async"
               width="800" height="600" />
            </div>
              <div className="embla__slide">
              <img
                style={{ height: "100%", width: "100%", objectFit: "fill" }}
                src={w2}
                alt="Al-Rehmat Developers residential project aerial view"
                loading="lazy"
                decoding="async"
               width="800" height="600" />
            </div>
               <div className="embla__slide">
              <img
                style={{ height: "100%", width: "100%", objectFit: "fill" }}
                src={w3}
                alt="Al-Rehmat Developers luxury apartment interiors"
                loading="lazy"
                decoding="async"
               width="800" height="600" />
            </div>
               <div className="embla__slide">
              <img
                style={{ height: "100%", width: "100%", objectFit: "fill" }}
                src={w4}
                alt="Al-Rehmat Developers community amenities"
                loading="lazy"
                decoding="async"
               width="800" height="600" />
            </div>
               <div className="embla__slide">
              <img
                style={{ height: "100%", width: "100%", objectFit: "fill" }}
                src={w5}
                alt="Al-Rehmat Developers project landscaping"
                loading="lazy"
                decoding="async"
               width="800" height="600" />
            </div>
               <div className="embla__slide">
              <img
                style={{ height: "100%", width: "100%", objectFit: "fill" }}
                src={w6}
                alt="Al-Rehmat Developers building exterior design"
                loading="lazy"
                decoding="async"
               width="800" height="600" />
            </div>
               <div className="embla__slide">
              <img
                style={{ height: "100%", width: "100%", objectFit: "fill" }}
                src={w7}
                alt="Al-Rehmat Developers premium plot development"
                loading="lazy"
                decoding="async"
               width="800" height="600" />
            </div>
               <div className="embla__slide">
              <img
                style={{ height: "100%", width: "100%", objectFit: "fill" }}
                src={w8}
                alt="Al-Rehmat Developers completed project showcase"
                loading="lazy"
                decoding="async"
               width="800" height="600" />
            </div>
            <div className="embla__slide">
              <img
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
                src={work1}
                alt="Al-Rehmat team on-site project inspection"
                loading="lazy"
                decoding="async"
               width="800" height="600" />
            </div>
              <div className="embla__slide">
              <img
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
                src={work1}
                alt="Al-Rehmat construction quality assurance"
                loading="lazy"
                decoding="async"
               width="800" height="600" />
            </div>
            <div className="embla__slide">
              <img
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
                src={work2}
                alt="Al-Rehmat Developers foundation laying ceremony"
                loading="lazy"
                decoding="async"
               width="800" height="600" />
            </div>
            <div className="embla__slide">
              <img
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
                src={work3}
                alt="Al-Rehmat Developers structural engineering work"
                loading="lazy"
                decoding="async"
               width="800" height="600" />
            </div>
            <div className="embla__slide">
              <img
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
                src={work4}
                alt="Al-Rehmat Developers project milestone celebration"
                loading="lazy"
                decoding="async"
               width="800" height="600" />
            </div>
            <div className="embla__slide">
              <img
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
                src={work5}
                alt="Al-Rehmat Developers client meeting and consultation"
                loading="lazy"
                decoding="async"
               width="800" height="600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Work;
