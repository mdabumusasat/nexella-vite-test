import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import CounterUp from "../../lib/CounterUp";
import testimonialsAuthor1 from "../../assets/images/home-2/autor1.jpg";
import testimonialsAuthor2 from "../../assets/images/home-2/autor2.jpg";
import testimonialsAuthor3 from "../../assets/images/home-2/autor3.jpg";
import testimonials1 from "../../assets/images/main-home/sub-title-shape.svg";
import testimonials2 from "../../assets/images/home-2/google.png";
import testimonials3 from "../../assets/images/home-2/arrow.png";
import testimonials4 from "../../assets/images/main-home/autor-img.png";

const counters = [{ value: 6 }];
const testimonials = [
    {
        name: "David X. Lunar",
        role: "Social Marketer",
        img: testimonialsAuthor1,
    },
    {
        name: "Donnette Castillon",
        role: "UI/UX Designer",
        img: testimonialsAuthor2,
    },
    {
        name: "Anjelina Watson",
        role: "Web Developer",
        img: testimonialsAuthor3,
    },
    {
        name: "David X. Lunar",
        role: "Social Marketer",
        img: testimonialsAuthor1,
    },
    {
        name: "Donnette Castillon",
        role: "UI/UX Designer",
        img: testimonialsAuthor2,
    },
];

const TestimonialSectionThree = () => {
  return (
    <section className="testimonial-section-three section-padding">
        <div className="auto-container">
            <div className="row d-flex align-items-center justify-content-between">
                <div className="column-left col-lg-6 col-md-12 col-sm-12 wow fadeInUp" data-wow-delay="300ms">
                    <div className="sec-title">
                        <span className="sub-title"><img src={testimonials1} alt="Image"/>Testimonial</span>
                        <h2 className="hero_title text-reveal-anim">Real Stories from Happy <br/>Business Partners</h2>
                    </div>
                </div>
                <div className="column-right col-lg-5 col-md-12 col-sm-12 wow fadeInUp" data-wow-delay="300ms">
                    <div className="counter_box-testi">
                        <div className="count-box"><span className="count-text"><CounterUp end={counters[0].value} /></span>K<span className="plus">+</span><img className="counter-icn" src={testimonials4} alt="Image"/></div>
                        <h6 className="counter-title">Happy Customers</h6>
                    </div>
                </div>
            </div>
            <Swiper
            spaceBetween={30}
            slidesPerView={3}
            breakpoints={{
                0: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1200: { slidesPerView: 3 },
            }}>
            {testimonials.map((item, index) => (
                <SwiperSlide key={index}>
                    <div className="swiper-slide">
                        <div className="testimonial-single_box-three">
                            <div className="testi-inner">
                                <figure className="testimonial-author"><img src={item.img} alt={item.name} /></figure>
                                <figure className="testi_ads"><img src={testimonials2} alt="Image"/></figure>
                                <figure className="testi_aroow"><img src={testimonials3} alt="Image"/></figure>
                                <div className="testi_content">
                                <p>While undeniably compellings The reason considered the leading Of author world. Transparency To Our ability generate substantial</p>
                                <div className="testi-bio">
                                    <h4 className="title">{item.name}</h4>
                                    <p>{item.role}</p>
                                </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
            ))}
            </Swiper>
        </div>
    </section>
  );
};

export default TestimonialSectionThree;
