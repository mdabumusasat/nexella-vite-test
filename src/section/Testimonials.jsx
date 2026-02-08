import React from "react";
import author1 from "../assets/images/home-2/autor1.png";
import author2 from "../assets/images/home-2/autor2.png";
import author3 from "../assets/images/home-2/autor3.png";
import googleImg from "../assets/images/home-2/google.png";
import arrowImg from "../assets/images/home-2/arrow.png";

const testimonials = [
  {
    name: "David X. Lunar",
    role: "Social Marketer",
    authorImg: author1,
  },
  {
    name: "Donnette Castillon",
    role: "UI/UX Designer",
    authorImg: author2,
  },
  {
    name: "Anjelina Watson",
    role: "Web Developer",
    authorImg: author3,
  },
  {
    name: "Anjelina Watson",
    role: "Web Developer",
    authorImg: author3,
  },
  {
    name: "David X. Lunar",
    role: "Social Marketer",
    authorImg: author1,
  },
  {
    name: "Donnette Castillon",
    role: "UI/UX Designer",
    authorImg: author2,
  },
];

const TestimonialSectionThree = () => {
  return (
    <section className="testimonial-section-three section-padding">
      <div className="container p-0">
        <div className="row">
          {testimonials.map((item, index) => (
            <div key={index} className="col-xl-4 col-lg-6 mb-20">
              <div className="testimonial-single_box-three">
                <div className="testi-inner">
                  <figure className="testimonial-author">
                    <img src={item.authorImg} alt={item.name} />
                  </figure>
                  <figure className="testi_ads">
                    <img src={googleImg} alt="Google" />
                  </figure>
                  <figure className="testi_aroow">
                    <img src={arrowImg} alt="Arrow" />
                  </figure>
                  <div className="testi_content">
                    <p>
                      While undeniably compellings The reason considered the
                      leading Of author world. Transparency To Our ability
                      generate substantial
                    </p>
                    <div className="testi-bio">
                      <h4 className="title">{item.name}</h4>
                      <p>{item.role}</p>
                    </div>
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

export default TestimonialSectionThree;
