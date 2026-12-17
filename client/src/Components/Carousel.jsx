import React, { useState } from "react";
import "./Carousel.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import w1 from "../assets/crowsel/banner-1-cricket-wide.webp";
import m1 from "../assets/crowsel/banner-1-cricket-mobile.webp";
import w2 from "../assets/crowsel/banner-2-football-wide.webp";
import m2 from "../assets/crowsel/banner-2-football-mobile.webp";
import w3 from "../assets/crowsel/banner-3-badminton-wide.webp";
import m3 from "../assets/crowsel/banner-3-badminton-mobile.webp";
import w4 from "../assets/crowsel/banner-4-indoor-wide.webp";
import m4 from "../assets/crowsel/banner-4-indoor-mobile.webp";
import w5 from "../assets/crowsel/banner-5-volleyball-wide.webp";
import m5 from "../assets/crowsel/banner-5-volleyball-mobile.webp";

const slides = [
  { wide: w1, mobile: m1, alt: "Cricket essentials: bats and balls", to: "/category/bat" },
  { wide: w2, mobile: m2, alt: "Football: play like a champion", to: "/category/football" },
  { wide: w3, mobile: m3, alt: "Badminton rackets and shuttles", to: "/category/badminton" },
  { wide: w4, mobile: m4, alt: "Indoor game night: carrom and chess", to: "/category/carromboard" },
  { wide: w5, mobile: m5, alt: "Volleyballs for the whole team", to: "/category/volly" },
];

function Carousel() {
  // No autoplay on phones (users need time to read and tap)
  const [autoplay] = useState(() =>
    window.matchMedia("(max-width: 600px)").matches
      ? false
      : { delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true }
  );

  return (
    <section className="crousle" aria-label="Featured sports">
      <Swiper
        modules={[Navigation, Autoplay, Pagination]}
        slidesPerView={1}
        spaceBetween={0}
        loop={true}
        navigation={true}
        pagination={{ clickable: true }}
        autoplay={autoplay}
      >
        {slides.map((s, i) => (
          <SwiperSlide key={s.to}>
            <a href={s.to} className="slide-link" aria-label={s.alt}>
              <picture>
                <source media="(max-width: 600px)" srcSet={s.mobile} width="900" height="400" />
                <img
                  src={s.wide}
                  width="1600"
                  height="400"
                  alt={s.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchpriority={i === 0 ? "high" : "auto"}
                />
              </picture>
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default Carousel;
