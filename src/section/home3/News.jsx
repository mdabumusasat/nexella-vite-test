import React from "react";
import { Link } from "react-router-dom";
import shape1 from "../../assets/images/home-3/news-shape1.png";
import shape2 from "../../assets/images/home-3/news-shape2.png";
import subTitleShape from "../../assets/images/main-home/sub-title-shape.svg";
import blog1 from "../../assets/images/main-home/blog1.png";
import blog2 from "../../assets/images/main-home/blog2.png";
import blog3 from "../../assets/images/main-home/blog3.png";

export default function NewsSectionThree() {
  const blogs = [
    {
      image: blog1,
      date: "FEBRUARY 05, 2026",
      title: "Social Media Marketing Trends Every Business",
      link: "/page-blog-details",
      delay: ".3s",
    },
    {
      image: blog2,
      date: "FEBRUARY 05, 2026",
      title: "How Social Medias Ignite Business Growth",
      link: "/page-blog-details",
      delay: ".5s",
    },
    {
      image: blog3,
      date: "FEBRUARY 05, 2026",
      title: "How AI Boosts Efficiency in Social Media",
      link: "/page-blog-details",
      delay: ".7s",
    },
  ];

  return (
    <section className="news-section-3 section-padding theme-color-bg">
      <div className="shape-1 d-none d-xxl-block">
        <img src={shape1} alt="Shape" />
      </div>
      <div className="shape-2 d-none d-xxl-block">
        <img src={shape2} alt="Shape" />
      </div>
      <div className="auto-container">
        <div className="row align-items-center">
          <div className="col-lg-12">
            <div className="sec-title text-center">
              <span className="sub-title">
                <img src={subTitleShape} alt="Shape" />
                Latest Blog
              </span>
              <h2 className="hero_title text-reveal-anim">
                Read Our Recent Blog Post <br />
                Form Update news
              </h2>
            </div>
          </div>
        </div>
        <div className="row g-4">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className="news-block mb-0 col-lg-4 col-md-6 col-sm-12 wow fadeInUp"
              data-wow-delay={blog.delay}>
              <div className="blog-single-box">
                <div className="image-box">
                  <figure className="image">
                    <Link to={blog.link}>
                      <img src={blog.image} alt="Blog" />
                    </Link>
                  </figure>
                </div>
                <div className="content-box">
                  <span className="date">{blog.date}</span>
                  <h4 className="title">
                    <Link to={blog.link}>{blog.title}</Link>
                  </h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
