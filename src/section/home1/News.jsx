import React from "react";
import { Link } from "react-router-dom";
import subTitleShape from "../../assets/images/main-home/sub-title-shape.svg";
import blog1 from "../../assets/images/main-home/blog1.jpg";
import blog2 from "../../assets/images/main-home/blog2.jpg";
import blog3 from "../../assets/images/main-home/blog3.jpg";
import newsSp1 from "../../assets/images/main-home/news-sp.png";
import newsSp2 from "../../assets/images/main-home/animat-shape.png";

export default function NewsSection() {
  const newsPosts = [
    {
      img: blog1,
      date: "JANUARY 29, 2026",
      title: "Digital Marketing Trends Every Business",
      link: "/page-blog-details",
      delay: ".3s",
    },
    {
      img: blog2,
      date: "JANUARY 29, 2026",
      title: "How Digital Agencies Ignite Business Growth",
      link: "/page-blog-details",
      delay: ".5s",
    },
    {
      img: blog3,
      date: "JANUARY 29, 2026",
      title: "How AI Boosts Efficiency in Digital Agencies",
      link: "/page-blog-details",
      delay: ".7s",
    },
  ];

  return (
      <section className="news-section section-padding pb-90">
        <div className="auto-container">
          <div className="row align-items-center justify-content-center">
            <div className="col-lg-6">
              <div className="sec-title text-center">
                <span className="sub-title">
                  <img src={subTitleShape} alt="shape" />
                  Latest Blog
                </span>
                <h2 className="hero_title text-reveal-anim">
                  Read Our Recent Blog Post <br />
                  Form Update news
                </h2>
              </div>
            </div>
          </div>
          <div className="row">
            {newsPosts.map((post, index) => (
              <div
                key={index}
                className="news-block col-lg-4 col-md-6 col-sm-12 wow fadeInUp"
                data-wow-delay={post.delay}>
                <div className="blog-single-box">
                  <div className="image-box">
                    <figure className="image">
                      <Link to={post.link}>
                        <img src={post.img} alt="blog" />
                      </Link>
                    </figure>
                  </div>
                  <div className="content-box">
                    <span className="date">{post.date}</span>
                    <h4 className="title">
                      <Link to={post.link}>{post.title}</Link>
                    </h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="news-sp1 bounce-animate4">
          <img src={newsSp1} alt="shape" />
        </div>
        <div className="news-sp2 bounce-animate3">
          <img src={newsSp2} alt="shape" />
        </div>
      </section>
  );
}
