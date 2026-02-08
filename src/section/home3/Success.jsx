import React from "react";
import CounterUp from "../../lib/CounterUp";
import successBg from "../../assets/images/home-3/success-bg.jpg";
import successShape from "../../assets/images/home-3/success-shape.png";
import subTitleShape from "../../assets/images/main-home/sub-title-shape2.svg";
import awardImg from "../../assets/images/home-3/award.png";
import vecIcon from "../../assets/images/home-3/vec-icon.png";

const counters = [
  { value: 25 },
  { value: 300 },
  { value: 67 },
  { value: 65 },
  { value: 87 },
];

const SuccessSection = () => {
  return (
    <section
      className="success-section-3 section-padding bg-cover"
      style={{ backgroundImage: `url(${successBg})` }}>
      <div className="suceess-shape">
        <img src={successShape} alt="Success Shape" />
      </div>
      <div className="auto-container">
        <div className="row g-4 justify-content-between">
          <div className="col-xl-5 col-lg-6">
            <div className="sec-title mb-0">
              <span className="sub-title theme-color-black">
                <img src={subTitleShape} alt="shape" />
                Nexella Success
              </span>
              <h2 className="theme-color-black text-reveal-anim">
                Expert-Led Strategies <br />
                Online Success
              </h2>
            </div>
            <div
              className="success-counter-items wow fadeInUp"
              data-wow-delay=".3s">
              <div className="success-counter">
                <div className="count-box">
                  <span className="count-text">
                    <CounterUp end={counters[0].value} />
                  </span>
                  <span className="plus">Year</span>
                </div>
                <p>
                  We have won 40+ awards <br />
                  believe in quality.
                </p>
              </div>
              <div className="award-image">
                <img src={awardImg} alt="Award" />
              </div>
            </div>
          </div>
          <div
            className="col-xl-5 col-lg-6 wow fadeInUp"
            data-wow-delay=".5s">
            <div className="success-box-items-3">
              <div className="circle-icon d-none d-sm-block">
                <div className="icon">
                  <img src={vecIcon} alt="Vector Icon" />
                </div>
              </div>
              <div className="row g-4">
                <div className="col-md-6 col-sm-6">
                  <div className="success-box-counter">
                    <h3 className="count-box">
                      <span className="count-text">
                        <CounterUp end={counters[1].value} />
                      </span>
                      +
                    </h3>
                    <p>Projects Completed</p>
                  </div>
                </div>
                <div className="col-md-6 col-sm-6">
                  <div className="success-box-counter">
                    <h3 className="count-box">
                      <span className="count-text">
                        <CounterUp end={counters[2].value} />
                      </span>
                      %
                    </h3>
                    <p>Client success rate</p>
                  </div>
                </div>
                <div className="col-md-6 col-sm-6">
                  <div className="success-box-counter">
                    <h3 className="count-box">
                      <span className="count-text">
                        <CounterUp end={counters[3].value} />
                      </span>
                      +
                    </h3>
                    <p>Expert Members</p>
                  </div>
                </div>
                <div className="col-md-6 col-sm-6">
                  <div className="success-box-counter">
                    <h3 className="count-box">
                      <span className="count-text">
                        <CounterUp end={counters[4].value} />
                      </span>
                      %
                    </h3>
                    <p>Trusted clients 28k</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessSection;
