import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import ServicesImg1 from "../../assets/images/home-2/service-img1.jpg";
import ServicesImg2 from "../../assets/images/home-2/service-img2.jpg";
import ServicesImg3 from "../../assets/images/home-2/service-img3.jpg";
import ServicesIconImg1 from "../../assets/images/home-2/service-icon1.png";
import ServicesIconImg2 from "../../assets/images/home-2/service-icon2.png";
import ServicesIconImg3 from "../../assets/images/home-2/service-icon3.png";
import ServicesBGImg from "../../assets/images/home-2/service-bg.png";
import ServicesShapeImg from "../../assets/images/main-home/sub-title-shape.svg";
import ServicesShapeImg2 from "../../assets/images/home-2/skill-rotate.png";

const services = [
  {
    id: "001.",
    title: "Social Media",
    highlight: "Marketing",
    icon: ServicesIconImg1,
    image: ServicesImg1,
  },
  {
    id: "002.",
    title: "Branding And",
    highlight: "Identity",
    icon: ServicesIconImg2,
    image: ServicesImg2,
  },
  {
    id: "003.",
    title: "Product Design",
    highlight: "Solutions",
    icon: ServicesIconImg3,
    image: ServicesImg3,
  },
    {
    id: "004.",
    title: "Social Media",
    highlight: "Marketing",
    icon: ServicesIconImg1,
    image: ServicesImg1,
  },
  {
    id: "005.",
    title: "Branding And",
    highlight: "Identity",
    icon: ServicesIconImg2,
    image: ServicesImg2,
  },
];

const ServicesSectionTwo = () => {
  return (
    <section
      className="services-section-two section-padding"
      style={{ backgroundImage: `url(${ServicesBGImg})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center center",
      }}>
      <div className="auto-container">
        <div className="row pb-60 align-items-end wow fadeInUp">
          <div className="section-title-column col-lg-7 col-md-12">
            <div className="sec-title">
              <span className="sub-title">
                <img
                  src={ServicesShapeImg}
                  alt="shape"/>
                Creative Services
              </span>
              <h2 className="hero_title text-reveal-anim">
                Complete Freelance <br />
                Services for You
              </h2>
            </div>
          </div>
          <div className="col-lg-5">
            <p className="sec-descrption">
              Nexella is a dynamic best digital marketing agency dedicated to
              empowering businesses through innovative online presence modern
              technology we have used
            </p>
          </div>
        </div>
        <Swiper
          modules={[Pagination, Autoplay]}
          slidesPerView={3}
          spaceBetween={30}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          breakpoints={{
            554: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          }}
          className="service-slider-2">
          {services.map((service) => (
            <SwiperSlide key={service.id}>
              <div className="service_single_item-2">
                <div className="service-single-inner">
                  <div className="service_icon">
                    <img
                      src={service.icon}
                      alt={service.title}
                    />
                  </div>
                  <div className="service_content">
                    <h4 className="title">
                      <Link to="/page-service-details">
                        {service.title} <br />
                        <span>{service.highlight}</span>
                      </Link>
                    </h4>
                  </div>
                  <figure className="service-img">
                    <img
                      src={service.image}
                      alt={service.title}
                    />
                  </figure>
                  <h6 className="service-no">{service.id}</h6>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="swiper-dot-2 text-center pt-5">
          <div className="dot"></div>
        </div>
      </div>
      <div className="shape rotate">
        <img
          src={ServicesShapeImg2}
          alt="shape"
        />
      </div>
      <div className="buler-bg"></div>
    </section>
  );
};

export default ServicesSectionTwo;

