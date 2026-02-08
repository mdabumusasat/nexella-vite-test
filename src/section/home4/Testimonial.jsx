import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import TestimonialsImage1 from "../../assets/images/home-4/client-1.png";
import TestimonialsImage2 from "../../assets/images/home-4/client-2.png";
import TestimonialsBGImage from "../../assets/images/home-4/testimonial-bg.jpg";
import TestimonialsImage3 from "../../assets/images/home-4/vec-video-shape.png";
import TestimonialsImage4 from "../../assets/images/main-home/sub-title-shape.svg";
import TestimonialsImage5 from "../../assets/images/home-4/quote-icon.svg";


const testimonials = [
  {
    id: 1,
    name: "N. Dowson",
    role: "HR Manager",
    image: TestimonialsImage1,
    text: `At Nexella, we don't just run campaigns—we build digital relationships that grow brands and deliver measurable impact, making clients unforgettable online.`,
  },
  {
    id: 2,
    name: "Devid Mellar",
    role: "HR Manager",
    image: TestimonialsImage2,
    text: `At Nexella, we don't just run campaigns—we build digital relationships that grow brands and deliver measurable impact, making clients unforgettable online.`,
  },
  {
    id: 3,
    name: "N. Dowson",
    role: "HR Manager",
    image: TestimonialsImage1,
    text: `At Nexella, we don't just run campaigns—we build digital relationships that grow brands and deliver measurable impact, making clients unforgettable online.`,
  },
];

export default function TestimonialSliderFour() {
  return (
    <section
      className="testimonial-section-4 fix section-padding bg-cover"
      style={{ backgroundImage: `url(${TestimonialsBGImage})`}}>
      <div className="vec-bg d-none d-xl-block"></div>
      <div className="vec-bg-2 d-none d-xl-block"></div>
      <div className="vec-video-shape d-none d-xl-block">
        <img
          src={TestimonialsImage3}
          alt="video shape"/>
      </div>
      <div className="auto-container">
        <div className="sec-title">
          <div className="row g-4 align-items-center justify-content-between">
            <div className="col-lg-6 col-md-12">
              <span className="sub-title">
                <img
                  src={TestimonialsImage4}
                  alt="Shape"
                />
                Client Feedback
              </span>
              <h2 className="hero_title text-reveal-anim">
                Results-Driven Marketing <br /> Client Feedback
              </h2>
            </div>
            <div className="col-lg-5 col-md-12 wow fadeInUp" data-wow-delay=".3s">
              Nexella is a dynamic digital marketing agency dedicated to empowering businesses through innovative online presence.
            </div>
          </div>
        </div>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={2}
          loop={true}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
          }}
          className="testimonial-box-slider-4">
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <div className="testimonial-box-style-4">
                <div className="quote-icon">
                  <img
                    src={TestimonialsImage5}
                    alt="quote"
                  />
                  <div className="star">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="fa-solid fa-star"></i>
                    ))}
                  </div>
                </div>
                <p>{t.text}</p>
                <div className="info-item">
                  <div className="info-thumb">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="rounded-full"
                    />
                  </div>
                  <h4 className="title">
                    {t.name} <span>— {t.role}</span>
                  </h4>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
