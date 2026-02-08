import React from "react";
import { Link } from "react-router-dom";
import footerBg from "../../assets/images/home-1/footer-bg.jpg";
import brandLogo from "../../assets/images/main-home/brand-logo.png";
import whiteLogo from "../../assets/images/logo/white-logo.png";

const Footer = () => {
  return (
    <footer
      className="main-footer bg-cover"
      style={{ backgroundImage: `url(${footerBg})` }}>
      <div className="widgets-section">
        <div className="auto-container">
          <div className="row">
            <div className="footer-upper col-lg-12 wow fadeInUp">
              <h2 className="footer-title text-reveal-anim">
                LET’S — DISCUSS <br /> NEW PROJECT
              </h2>
              <div className="footer-icon">
                <img src={brandLogo} alt="Brand Logo" />
              </div>
            </div>
          </div>
          <div className="row">
            <div className="footer-column col-xl-3 col-lg-3 col-md-6 col-sm-12 wow fadeInUp">
              <div className="footer-widget about-widget">
                <div className="logo">
                  <Link to="/">
                    <img src={whiteLogo} alt="Logo" />
                  </Link>
                </div>
                <p className="footer-des">
                  Nexella is a dynamic creative digital marketing dedicated to
                  empowering businesses through
                </p>
                <ul className="social-icon-two">
                  <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                  <li><Link to="#"><i className="fab fa-facebook"></i></Link></li>
                  <li><Link to="#"><i className="fab fa-pinterest"></i></Link></li>
                  <li><Link to="#"><i className="fab fa-instagram"></i></Link></li>
                </ul>
              </div>
            </div>

            {/* Company */}
            <div className="footer-column col-xl-3 col-lg-3 col-md-6 col-sm-6 wow fadeInUp" data-wow-delay="300ms">
              <div className="footer-widget">
                <h5 className="widget-title">Company</h5>
                <ul className="user-links">
                  <li><Link to="/">Home <i className="fa-solid fa-arrow-right"></i></Link></li>
                  <li><Link to="/page-about">About <i className="fa-solid fa-arrow-right"></i></Link></li>
                  <li><Link to="/page-team">Our Team <i className="fa-solid fa-arrow-right"></i></Link></li>
                  <li><Link to="/page-contact">Contact Us <i className="fa-solid fa-arrow-right"></i></Link></li>
                </ul>
              </div>
            </div>

            {/* Useful Links */}
            <div className="footer-column col-xl-3 col-lg-3 col-md-6 col-sm-6 wow fadeInUp" data-wow-delay="600ms">
              <div className="footer-widget">
                <h5 className="widget-title">Useful Links</h5>
                <ul className="user-links">
                  <li><Link to="/">Pricing Plans <i className="fa-solid fa-arrow-right"></i></Link></li>
                  <li><Link to="/page-services">Our Service <i className="fa-solid fa-arrow-right"></i></Link></li>
                  <li><Link to="/page-testimonial">Testimonials <i className="fa-solid fa-arrow-right"></i></Link></li>
                  <li><Link to="/news-grid">Latest Blog <i className="fa-solid fa-arrow-right"></i></Link></li>
                </ul>
              </div>
            </div>

            {/* Contact */}
            <div className="footer-column col-xl-3 col-lg-3 col-md-6 col-sm-12 wow fadeInUp" data-wow-delay="800ms">
              <div className="footer-widget contact-widget">
                <h5 className="widget-title">Contact Us</h5>
                <div className="widget-content">
                  <div className="address">
                    <p>Our Address</p>
                    <Link to="#">
                      130/B alexon market street
                      <span className="d-block"> Sandigo - USA</span>
                    </Link>
                  </div>
                  <div className="address">
                    <p>Send E-Mail</p>
                    <Link to="#">info.theme@gmail.com</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="auto-container">
          <div className="inner-container">
            <div className="copyright-text">
              © Nexella 2026 . All rights reserved by <span>Kodesolution</span>
            </div>
            <div className="footer-links-wrapper">
              <Link to="#">Privacy and Policy</Link>
              <Link to="#">Sitemap</Link>
              <Link to="#">FAQ’s</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
