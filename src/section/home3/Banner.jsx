import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import ModalVideo from "react-modal-video";
import heroBg from "../../assets/images/home-3/hero-bg.jpg";
import emailLine from "../../assets/images/main-home/line.png";
import heroShape from "../../assets/images/home-3/hero-shape.png";
import arrowIcon from "../../assets/images/home-3/arrow.svg";
import heroImage from "../../assets/images/home-3/hero-image.jpg";
import client1 from "../../assets/images/home-3/client-1.jpg";
import client2 from "../../assets/images/home-3/client-2.jpg";
import client3 from "../../assets/images/home-3/client-3.jpg";
import marketingIcon from "../../assets/images/home-2/vector-icon.svg";

const HeroSectionThree = () => {
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      <section
        className="hero-section hero-3 bg-cover"
        style={{
          backgroundImage: `url(${heroBg})`,
        }}>
        <div className="email-line">
          <img src={emailLine} alt="line shape" />
        </div>
        <div className="hero-shape">
          <img src={heroShape} alt="hero shape" />
        </div>
        <div className="email-link">
          <Link to="#">example@gmail.com</Link>
        </div>
        <div className="auto-container">
          <div className="row g-4">
            <div className="col-xl-9 mt-0">
              <div className="hero-content">
                <h1 className="title hero_title tv_hero_title hero_title_1">
                  Social <span className="text-1">Media</span> <br />
                  <span className="arrow-icon">
                    <img src={arrowIcon} alt="arrow" />
                  </span>
                  Marketing
                </h1>
                <p className="wow fadeInUp" data-wow-delay=".3s">
                  We don't just build websites or launch campaigns <br />
                  — we build relationships and drive success. Let's create
                  something great together.
                </p>
                <div
                  className="hero-button-items wow fadeInUp"
                  data-wow-delay=".5s">
                  <Link to="/page-about" className="theme-btn-main">
                    <span className="theme-btn-arrow-left theme-bg theme-color-white">
                      <i className="fa-solid fa-arrow-left"></i>
                    </span>
                    <span className="theme-btn theme-bg theme-color-white">
                      Discover More
                    </span>
                    <span className="theme-btn-arrow-right theme-bg theme-color-white">
                      <i className="fa-solid fa-arrow-right"></i>
                    </span>
                  </Link>
                  <div className="client-item">
                    <div className="client-image">
                      <img src={client1} alt="client" className="icon-1" />
                      <img src={client2} alt="client" className="icon-2" />
                      <img src={client3} alt="client" className="icon-3" />
                      <div className="count-box">
                        <span
                          className="count-text"
                          data-speed="3000"
                          data-stop="6"
                        ></span>
                        K<span className="plus">+</span>
                      </div>
                    </div>
                    <h6 className="happy-title">
                      <span>200 +</span>
                      Happy Customer's
                    </h6>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-3 wow fadeInUp" data-wow-delay=".3s">
              <div className="hero-image">
                <img src={heroImage} alt="hero" />
                <button
                  className="video-btn playbtnanim"
                  onClick={() => setOpen(true)}
                  type="button">
                  <i className="fa-sharp fa-solid fa-play"></i>
                </button>
                <div className="hero-marketing-box bounce-animate">
                  <div className="marketing-icon">
                    <img src={marketingIcon} alt="icon" />
                  </div>
                  <h6 className="marketing-title">
                    Social Media Marketing
                  </h6>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Video Modal */}
      <ModalVideo
        channel="youtube"
        autoplay
        isOpen={isOpen}
        videoId="Fvae8nxzVz4"
        onClose={() => setOpen(false)}
      />
    </>
  );
};

export default HeroSectionThree;
