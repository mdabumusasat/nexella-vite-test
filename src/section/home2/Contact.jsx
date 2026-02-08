import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import contactBg from "../../assets/images/home-2/contact-bg.png";
import subTitleShape from "../../assets/images/main-home/sub-title-shape.svg";
import contactShape from "../../assets/images/home-2/contact-shpes.png";

const ContactSectionTwo = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
  };
  return (
    <section
      className="contact-section-two section-padding bg-cover"
      style={{ backgroundImage: `url(${contactBg})` }}>
      <div className="auto-container">
        <div className="row">
          <div className="col-lg-6 col-md-12 col-sm-12">
            <div className="contact-forms-two wow fadeInRight">
              <h3 className="service-info__badge hero_title tv_hero_title hero_title_1">
                Free Consultation
              </h3>
              <p className="contact-des">
                We've been doing this for a while now and great news for deliver
                results that matter
              </p>
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="form-group col-lg-12">
                    <input
                      type="text"
                      name="name"
                      placeholder="Name *"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group col-lg-12">
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address *"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group col-lg-12">
                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject *"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group col-lg-12">
                    <textarea
                      name="message"
                      placeholder="Message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                  <div className="form-group col-lg-12">
                    <button className="theme-btn" type="submit">
                      <span className="btn-title">Submit Message</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div className="col-lg-6 col-md-12 col-sm-12 wow fadeInLeft">
            <div className="contact-right-warp">
              <div className="sec-title">
                <span className="sub-title">
                  <img src={subTitleShape} alt="Image" /> Contact Us
                </span>
                <h2 className="font-weight-400 text-reveal-anim">
                  Let’s Make Your Website <br />
                  Work Smarter — Contact for Marketing Help
                </h2>
              </div>
              <div className="contact-info">
                <p>nexella@gmail.com</p>
                <h3 className="call-title">
                  <Link href="#">+12 (4567) 8750</Link>
                </h3>
              </div>
              <button
                type="button"
                className="theme-btn-main wow fadeInUp mt-50 border-style-btn"
                data-wow-delay=".3s">
                <span className="theme-btn-arrow-left theme-bg theme-color-white">
                  <i className="fa-solid fa-arrow-left"></i>
                </span>
                <span className="theme-btn theme-bg theme-color-white">
                  Send Message
                </span>
                <span className="theme-btn-arrow-right theme-bg theme-color-white">
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="contact-shape bounce-animate">
        <img src={contactShape} alt="Image" />
      </div>
    </section>
  );
};

export default ContactSectionTwo;
