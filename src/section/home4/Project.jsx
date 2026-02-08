import React from "react";
import { Link } from "react-router-dom";
import circleShape from "../../assets/images/home-4/circle.png";
import subTitleShape from "../../assets/images/main-home/sub-title-shape.svg";
import arrowIcon from "../../assets/images/home-4/project/arrow-project-1.svg";
import ProjectImage1 from "../../assets/images/home-4/project/project-01.jpg";
import ProjectImage2 from "../../assets/images/home-4/project/project-02.jpg";
import ProjectImage3 from "../../assets/images/home-4/project/project-03.jpg";
import ProjectImage4 from "../../assets/images/home-4/project/project-04.jpg";

const projects = [
  {
    id: 1,
    title: "Build a Custom Plugin",
    category: "DEVELOPMENT",
    image: ProjectImage1,
    delay: ".2s",
  },
  {
    id: 2,
    title: "Nexa - Branding Design",
    category: "DEVELOPMENT",
    image: ProjectImage2,
    delay: ".4s",
  },
  {
    id: 3,
    title: "Technology Process",
    category: "DEVELOPMENT",
    image: ProjectImage3,
    delay: ".6s",
  },
  {
    id: 4,
    title: "Nexa - Web application",
    category: "DEVELOPMENT",
    image: ProjectImage4,
    delay: ".8s",
  },
];

export default function ProjectSectionFour() {
  return (
    <section className="project-section-4 section-padding">
      <div className="arrow-shape d-none d-xl-block">
        <img src={circleShape} alt="Shape" className="rotate" />
      </div>
      <div className="auto-container">
        <div className="sec-title text-center wow fadeInUp">
            <span className="sub-title">
                <img src={subTitleShape} alt="Shape" />
                Nexella Projects
            </span>
            <h2 className="hero_title">Recent Projects</h2>
        </div>
        <div className="row g-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow fadeInUp"
              data-wow-delay={project.delay}>
                <div className="project-box-style-4">
                    <div className="images-box">
                    <div className="thumb">
                        <Link href="/page-project-details">
                        <img
                            src={project.image}
                            alt={project.title}
                            className="img-fluid"
                        />
                        </Link>
                    </div>
                    <div className="icon">
                        <Link href="/page-project-details">
                        <img src={arrowIcon} alt="arrow" />
                        </Link>
                    </div>
                    </div>
                    <div className="content">
                        <h4 className="title">
                            <Link href="/page-project-details">{project.title}</Link>
                        </h4>
                        <Link href="/page-project-details" className="post-box">
                            {project.category}
                        </Link>
                    </div>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
