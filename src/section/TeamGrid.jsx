import React from "react";
import { Link } from "react-router-dom";
import teamBg from "../assets/images/main-home/team-bg01.jpg";
import team01 from "../assets/images/main-home/team01.png";
import team02 from "../assets/images/main-home/team02.png";
import team03 from "../assets/images/main-home/team03.png";

const teamData = [
  {
    name: "John D. Alexon",
    role: "Web Developer",
    img: team01,
    delay: ".3s",
  },
  {
    name: "Anjelina Watson",
    role: "Digital Marketer",
    img: team02,
    delay: ".5s",
  },
  {
    name: "David T. Larner",
    role: "SEO Specialist",
    img: team03,
    delay: ".7s",
  },
  {
    name: "David T. Larner",
    role: "SEO Specialist",
    img: team03,
    delay: ".7s",
  },
  {
    name: "John D. Alexon",
    role: "Web Developer",
    img: team01,
    delay: ".3s",
  },
  {
    name: "Anjelina Watson",
    role: "Digital Marketer",
    img: team02,
    delay: ".5s",
  },
];

const TeamSection = () => {
  return (
    <section className="team-section pb-90">
      <div className="auto-container">
        <div className="row">
          {teamData.map((item, index) => (
            <div
              key={index}
              className="col-lg-4 col-md-6 col-sm-6 wow fadeInUp"
              data-wow-delay={item.delay}>
              <div className="team-single-box mb-30">
                <div className="inner-box">
                  <div className="image-box">
                    <figure className="image1">
                      <img
                        src={teamBg}
                        alt="Team Background"
                        className="team-bg"
                      />
                    </figure>
                    <figure className="image2">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="team-img"
                      />
                    </figure>
                    <div className="social-links">
                      <a href="#"><i className="fab fa-facebook-f"></i></a>
                      <a href="#"><i className="fab fa-pinterest-p"></i></a>
                      <a href="#"><i className="fab fa-instagram"></i></a>
                    </div>
                    <span className="share-icon fa fa-share-alt"></span>
                  </div>
                  <div className="info-box">
                    <h4 className="name">
                      <Link to="/page-team-details">{item.name}</Link>
                    </h4>
                    <span className="designation">{item.role}</span>
                    <div className="nexella-hover-bx hover-bx"></div>
                    <div className="nexella-hover-bx hover-bx2"></div>
                    <div className="nexella-hover-bx hover-bx3"></div>
                    <div className="nexella-hover-bx hover-bx4"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
