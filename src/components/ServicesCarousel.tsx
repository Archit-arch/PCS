import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import chemical from "@/assets/chemical.png";
import heroImage from "@/assets/hero-solar.jpg";
import subImage from "@/assets/submersible-sewage.jpg";
import centrifugalImage from "@/assets/centrifugal-pump.jpg";
import solarImage from "@/assets/solar-support.png";
import slurryImage from "@/assets/Slurry-pump.jpg";

import "swiper/css";
import "swiper/css/pagination";

type ServiceSlide = {
  title: string;
  description: string;
  image: string;
};

const serviceSlides: ServiceSlide[] = [
  {
    title: "Rooftop Solar Design & Engineering",
    description:
      "Optimized solar plant design with complete site analysis and load calculation.",
    image: heroImage,
  },
  {
    title: "Solar Power Installation Support",
    description:
      "End-to-end EPC coordination and technical execution support.",
    image: solarImage,
  },
  {
    title: "Chemical Process Pump",
    description:
      "Chemical pump solutions for industrial applications.",
    image: chemical,
  },
  {
    title: "Submersible Pump Solutions",
    description:
      "Sewage, slurry, and dewatering pump solutions for industrial applications.",
    image: slurryImage,
  },
  {
    title: "Centrifugal Pump Systems",
    description:
      "High-performance centrifugal pumps for chemical and process industries.",
    image: centrifugalImage,
  },
];

const ServicesCarousel = () => {
  return (
    <div className="relative mt-5">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="rounded-3xl overflow-hidden"
      >
        {serviceSlides.map((slide, index) => (
          <SwiperSlide key={index}>
            {/* <div className="relative h-[420px] md:h-[480px] w-full"> */}
            <div className="relative h-[520px] md:h-[620px] w-full">

              
              {/* Background Image */}
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/55"></div>

              {/* Text Content */}
              <div className="relative z-10 h-full flex items-center">
                <div className="max-w-4xl px-8 md:px-14">
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    {slide.title}
                  </h3>
                  <p className="text-white/90 text-lg max-w-2xl">
                    {slide.description}
                  </p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ServicesCarousel;
