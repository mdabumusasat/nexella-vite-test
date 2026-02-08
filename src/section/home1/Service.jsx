import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import serviceBg from "../../assets/images/main-home/service-bg.png";
import serviceSp from "../../assets/images/main-home/service-sp.png";
import serviceImg from "../../assets/images/main-home/service-img.png";
import subTitleShape from "../../assets/images/main-home/sub-title-shape.svg";
import heroIcon from "../../assets/images/main-home/hero-icon.svg";
import serviceIcon1 from "../../assets/images/main-home/service-icon1.png";
import serviceIcon2 from "../../assets/images/main-home/service-icon2.png";
import serviceIcon3 from "../../assets/images/main-home/service-icon3.png";
const services = [
  { icon: serviceIcon1, title: "Market Growth Optimization" },
  { icon: serviceIcon2, title: "Online Reputation Management" },
  { icon: serviceIcon3, title: "Growth & Development Consulting" },
  { icon: serviceIcon2, title: "Online Reputation Management" },
];

const ServicesSection = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [swiperReady, setSwiperReady] = useState(false);

  useEffect(() => {
    setSwiperReady(true);
  }, []);

  return (
    <section
      className="services-section"
      style={{
        backgroundImage: `url(${serviceBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
      }}>
      <div className="service-sp-right bounce-animate4">
        <img src={serviceSp} alt="shape" />
      </div>
      <div className="container pt-0 pb-0">
        <div className="sec-title mb-0 mx-0 wow fadeInUp">
          <div className="row g-0 align-items-center">
            <div className="col-xl-4 col-lg-4 col-md-12 mt-0">
              <div className="service_img">
                <img className="w-100" src={serviceImg} alt="Service" />
              </div>
            </div>
            <div className="section-title-column col-lg-6 col-md-12 mt-0">
              <div className="sec-title">
                <span className="sub-title">
                  <img src={subTitleShape} alt="shape" />
                  Creative Services
                </span>
                <h2 className="hero_title text-reveal-anim">
                  We deliver versatile end to <br />
                  end digital services
                </h2>
              </div>
            </div>
            <div className="col-lg-2 mt-0">
              <div className="array-button d-flex align-items-center justify-content-end">
                <button ref={prevRef} className="array-prev">
                  <i className="fa-regular fa-arrow-left"></i>
                </button>
                <button ref={nextRef} className="array-next">
                  <i className="fa-regular fa-arrow-right"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="row g-0 align-items-center">
          <div className="col-xl-4 col-lg-4 col-md-12 mt-0 wow fadeInUp">
            <div className="icon-single-box">
              <div className="icon">
                <img src={heroIcon} alt="icon" />
              </div>
              <p>
                Nexella is a dynamic best digital marketing agency dedicated to
                empowering businesses through innovative online solutions.
              </p>
              <Link
                to="/page-services"
                className="theme-btn-main border-style-btn">
                <span className="theme-btn-arrow-left theme-bg theme-color-white">
                  <i className="fa-solid fa-arrow-left"></i>
                </span>
                <span className="theme-btn theme-bg theme-color-white">
                  Explore all Services
                </span>
                <span className="theme-btn-arrow-right theme-bg theme-color-white">
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
              </Link>
            </div>
          </div>
          <div className="service-column col-xl-8 col-lg-8 col-md-12 mt-0 wow fadeInUp">
            <div className="inner-column">
              {swiperReady && (
                <Swiper
                  modules={[Navigation]}
                  loop
                  slidesPerView={3}
                  navigation={{
                    prevEl: prevRef.current,
                    nextEl: nextRef.current,
                  }}
                  breakpoints={{
                    0: { slidesPerView: 1 },
                    768: { slidesPerView: 2 },
                    1200: { slidesPerView: 3 },
                  }}>
                  {services.map((item, index) => (
                    <SwiperSlide key={index}>
                      <div className="service_single_item">
                        <div className="service_icon">
                          <img src={item.icon} alt="icon" />
                        </div>
                        <div className="service_content">
                          <h4 className="title">
                            <Link to="/page-service-details">
                              {item.title}
                            </Link>
                          </h4>
                          <p>
                            Nexella adopts a client-centric approach focused on
                            unique business goals.
                          </p>
                          <div className="service-btn">
                            <Link to="/page-service-details">
                              Explore More{" "}
                              <i className="fa-solid fa-arrow-right"></i>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="service-bg-blur"></div>
    </section>
  );
};

export default ServicesSection;
