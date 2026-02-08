import React from "react";
import { Link } from "react-router-dom";
import rightShape1 from "../../assets/images/home-3/work/right-shape1.png";
import shape1 from "../../assets/images/home-3/work/shape1.png";
import shape2 from "../../assets/images/home-3/work/shape2.png";
import shape3 from "../../assets/images/home-3/work/shape-3.png";
import circle from "../../assets/images/home-3/work/circle.png";
import work1 from "../../assets/images/home-3/work/work-1.jpg";
import work2 from "../../assets/images/home-3/work/work-2.jpg";
import work3 from "../../assets/images/home-3/work/work-3.jpg";

export default function WorkSection() {
  return (
    <section className="work-section section-padding">
        <div className="right-shape1">
            <img src={rightShape1} alt="Shape" />
        </div>
        <div className="auto-container">
            <div className="row">
                <div className="col-lg-12 wow fadeInUp">
                    <div className="inner-column">
                        <div className="sec-title text-center">
                            <h2 className="work-title hero_title tv_hero_title hero_title_1">
                            WORKS
                            </h2>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row service-pin">
                <div className="col-lg-12 col-md-12 col-sm-12">
                    <div className="work-box-items-3 service-panel">
                    <div className="work-content">
                        <div className="top-title">
                        <span>01</span>
                        <p>JANUARY 2026</p>
                        </div>
                        <div className="content">
                        <h2 className="title">
                            <Link to="/page-services">
                            Conduct audience research
                            </Link>
                        </h2>
                        <p>
                            Nexella adopts client-centric approach main business&apos;s
                            pro and challenge latest digital agency design.
                        </p>
                        <Link
                            to="/page-services"
                            className="header-btn-main btn-theme border-style-btn">
                            <span className="header-theme-btn">Get a quote</span>
                            <span className="header-btn-arrow-right">
                            <i className="fa-regular fa-arrow-right"></i>
                            </span>
                        </Link>
                        </div>
                    </div>
                    <div className="thumb">
                        <img src={work1} alt="Work" />
                    </div>
                    </div>
                    <div className="work-box-items-3 service-panel">
                        <div className="shape-1 bounce-animate2 d-none d-xxl-block">
                            <img src={shape1} alt="Shape" />
                        </div>
                        <div className="work-content">
                            <div className="top-title">
                            <span>02</span>
                            <p>JANUARY 2026</p>
                            </div>
                            <div className="content">
                            <h2 className="title">
                                <Link to="/page-services">
                                Set up social media profiles
                                </Link>
                            </h2>
                            <p>
                                Nexella adopts client-centric approach main business&apos;s
                                pro and challenge latest digital agency design.
                            </p>
                            <Link
                                to="/page-services"
                                className="header-btn-main btn-theme border-style-btn">
                                <span className="header-theme-btn">Get a quote</span>
                                <span className="header-btn-arrow-right">
                                <i className="fa-regular fa-arrow-right"></i>
                                </span>
                            </Link>
                            </div>
                        </div>
                        <div className="thumb">
                            <img src={work2} alt="Work" />
                        </div>
                    </div>
                    <div className="work-box-items-3 mb-0 service-panel">
                        <div className="shape-1 bounce-animate2 d-none d-xxl-block">
                            <img src={shape2} alt="Shape" />
                        </div>
                        <div className="work-content">
                            <div className="top-title">
                            <span>03</span>
                            <p>JANUARY 2026</p>
                            </div>
                            <div className="content">
                            <h2 className="title">
                                <Link to="/page-services">
                                Branded hashtag challenge
                                </Link>
                            </h2>
                            <p>
                                Nexella adopts client-centric approach main business&apos;s
                                pro and challenge latest digital agency design.
                            </p>
                            <Link
                                to="/page-services"
                                className="header-btn-main btn-theme border-style-btn">
                                <span className="header-theme-btn">Get a quote</span>
                                <span className="header-btn-arrow-right">
                                <i className="fa-regular fa-arrow-right"></i>
                                </span>
                            </Link>
                            </div>
                        </div>
                        <div className="thumb">
                            <img src={work3} alt="Work" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="work-shapes">
            <img src={circle} alt="Circle" />
        </div>
        <div className="shape-3 d-none d-xxl-block">
            <img src={shape3} alt="Shape" />
        </div>
        <div className="work-bg-blur2 d-none d-xxl-block"></div>
    </section>
  );
}
