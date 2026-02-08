import React from "react";
import { Link } from "react-router-dom";
import project01 from "../assets/images/home-4/project/project-01.jpg";
import project02 from "../assets/images/home-4/project/project-02.jpg";
import project03 from "../assets/images/home-4/project/project-03.jpg";
import project04 from "../assets/images/home-4/project/project-04.jpg";
import arrowIcon from "../assets/images/home-4/project/arrow-project-1.svg";

const projects = [
  {
    title: "Build a Custom Plugin",
    category: "DEVELOPMENT",
    image: project01,
    delay: ".2s",
  },
  {
    title: "Nexa - Branding Design",
    category: "DEVELOPMENT",
    image: project02,
    delay: ".4s",
  },
  {
    title: "Technology Process",
    category: "DEVELOPMENT",
    image: project03,
    delay: ".6s",
  },
  {
    title: "Nexa - Web application",
    category: "DEVELOPMENT",
    image: project04,
    delay: ".8s",
  },
  {
    title: "Nexa - Web application",
    category: "DEVELOPMENT",
    image: project04,
    delay: ".8s",
  },
  {
    title: "Build a Custom Plugin",
    category: "DEVELOPMENT",
    image: project01,
    delay: ".2s",
  },
  {
    title: "Nexa - Branding Design",
    category: "DEVELOPMENT",
    image: project02,
    delay: ".4s",
  },
  {
    title: "Technology Process",
    category: "DEVELOPMENT",
    image: project03,
    delay: ".6s",
  },
];

const ProjectSectionFour = () => {
  return (
    <section className="project-section-4 section-padding">
      <div className="auto-container">
        <div className="row g-4">
          {projects.map((project, index) => (
            <div
              key={index}
              className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow fadeInUp"
              data-wow-delay={project.delay}>
              <div className="project-box-style-4">
                <div className="images-box">
                  <div className="thumb">
                    <Link to="/page-project-details">
                      <img src={project.image} alt={project.title} />
                    </Link>
                  </div>
                  <div className="icon">
                    <Link to="/page-project-details">
                      <img src={arrowIcon} alt="arrow" />
                    </Link>
                  </div>
                </div>
                <div className="content">
                  <h4 className="title">
                    <Link to="/page-project-details">
                      {project.title}
                    </Link>
                  </h4>
                  <Link
                    to="/page-project-details"
                    className="post-box">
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
};

export default ProjectSectionFour;
