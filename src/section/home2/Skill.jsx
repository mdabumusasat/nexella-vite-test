import React from "react";
import { Link } from "react-router-dom";
import ProgressBar2 from "../../lib/ProgressBar2";
import CounterUp from "../../lib/CounterUp";
import skillBg from "../../assets/images/home-2/skill-bg.jpg";
import skillImg1 from "../../assets/images/home-2/skill-img.jpg";
import skillImg2 from "../../assets/images/home-2/skill-img2.jpg";
import skillDots from "../../assets/images/home-2/dots.png";
import skillCheck from "../../assets/images/home-2/check.png";
import skillRotate from "../../assets/images/home-2/skill-rotate.png";
import subTitleShape from "../../assets/images/main-home/sub-title-shape.svg";
import aboutSp from "../../assets/images/main-home/about-sp.png";

const counters = [
  { value: 6398 },
];

const SkillSectionTwo = () => {
  return (
    <section
      className="skill-section section-padding bg-cover"
      style={{ backgroundImage: `url(${skillBg})` }}>
      <div className="outer-box">
        <div className="row">
          <div className="image-column col-xl-6 col-lg-12 col-md-12 col-sm-12">
            <div className="skill-img wow fadeInUp" data-wow-delay=".3s">
              <figure>
                <img className="images-one" src={skillImg1} alt="Skill Image 1" />
              </figure>
              <figure className="skill-img2">
                <img className="images-two" src={skillImg2} alt="Skill Image 2" />
              </figure>
              <figure className="skill-dot bounce-animate2">
                <img src={skillDots} alt="Dots" />
              </figure>
              <div className="skill-icon-box">
                <div className="skill-coun-icon">
                  <figure>
                    <img src={skillCheck} alt="Check Icon" />
                  </figure>
                </div>
                <div className="skill-count">
                  <div className="count-box">
                    <span className="count-text">
                      <CounterUp end={counters[0].value} />
                    </span>
                    <span className="plus">+</span>
                  </div>
                  <h6 className="counter-title">Projects Completed</h6>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-6 col-lg-12 col-md-12 col-sm-12 wow fadeInUp">
            <div className="inner-column">
              <div className="sec-title mt-10">
                <span className="sub-title">
                  <img src={subTitleShape} alt="Sub Title Shape" /> Skills & Abilities
                </span>
                <h2 className="hero_title text-reveal-anim">
                  Freelance solutions designed <br />
                  to boost your visibility and <br />
                  engagement growth
                </h2>
                <p className="wow fadeInUp" data-wow-delay=".3s">
                  Nexella is a dynamic digital marketing agency dedicated to empowering businesses through innovative online presence and modern technology.
                </p>
              </div>
                <div className="skills wow fadeInUp" data-wow-delay=".5s">
                  <ProgressBar2
                    title="Marketing Solution"
                    targetPercentage={85}
                  />
                  <ProgressBar2
                    title="Development"
                    targetPercentage={90}
                  />
                </div>
              <Link className="theme-btn-main wow fadeInUp" data-wow-delay=".7s" to="/page-about">
                <span className="theme-btn-arrow-left theme-bg theme-color-white">
                  <i className="fa-solid fa-arrow-left"></i>
                </span>
                <span className="theme-btn theme-bg theme-color-white">Explore More</span>
                <span className="theme-btn-arrow-right theme-bg theme-color-white">
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <figure className="skill-rotate rotate">
        <img src={skillRotate} alt="Rotate Shape" />
      </figure>
      <figure className="skill-sp2 bounce-animate">
        <img src={aboutSp} alt="Decorative Shape" />
      </figure>
    </section>
  );
};

export default SkillSectionTwo;
