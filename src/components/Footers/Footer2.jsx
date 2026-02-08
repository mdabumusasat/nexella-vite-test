import React from "react";
import { Link } from "react-router-dom";
import FooterLogo from '../../assets/images/logo/white-logo.png';
import FooterBgLogo from '../../assets/images/home-1/footer-bg.jpg';

const Footer = () => {
  return (
    <footer
      className="main-footer home-2"
      style={{ backgroundImage: `url(${FooterBgLogo})`}}>
      <div className="widgets-section style_two">
        <div className="other-box">
          <div className="marquee-three pb-130">
            <div className="marquee-group">
              <div className="text">LET’S CONECT</div>
              <div className="text">LET’S CONECT</div>
              <div className="text">LET’S CONECT</div>
              <div className="text">LET’S CONECT</div>
            </div>
            <div className="marquee-group">
              <div className="text">LET’S CONECT</div>
              <div className="text">LET’S CONECT</div>
              <div className="text">LET’S CONECT</div>
              <div className="text">LET’S CONECT</div>
            </div>
          </div>
        </div>
        <div className="auto-container">
          <div className="row">
            <div className="footer-column col-xl-6 col-lg-6 col-md-12 col-sm-12 wow fadeInUp">
              <div className="footer-widget about-widget">
                <div className="logo">
                  <Link to="/">
                    <img
                      src={FooterLogo}
                      alt="logo"
                    />
                  </Link>
                </div>
                <h5 className="footer-main-title">
                  Helping Marketing Sales and Growing Business
                </h5>
                <ul className="social-icon-two">
                  <li>
                    <Link to="#">
                      <i className="fab fa-twitter"></i>
                    </Link>
                  </li>
                  <li>
                    <Link to="#">
                      <i className="fab fa-facebook"></i>
                    </Link>
                  </li>
                  <li>
                    <Link to="#">
                      <i className="fab fa-pinterest"></i>
                    </Link>
                  </li>
                  <li>
                    <Link to="#">
                      <i className="fab fa-instagram"></i>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div
              className="footer-column col-xl-3 col-lg-3 col-md-6 col-sm-12 wow fadeInUp"
              data-wow-delay="300ms">
              <div className="footer-widget">
                <h5 className="widget-title">Company</h5>
                <ul className="user-links">
                  <li>
                    <Link to="/">
                      Home <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                  </li>
                  <li>
                    <Link to="/page-about">
                      About <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                  </li>
                  <li>
                    <Link to="/page-team">
                      Our Team <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                  </li>
                  <li>
                    <Link to="/page-contact">
                      Contact Us <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div
              className="footer-column col-xl-3 col-lg-3 col-md-6 col-sm-12 wow fadeInUp"
              data-wow-delay="800ms">
              <div className="footer-widget contact-widget">
                <h5 className="widget-title">Contact Us</h5>
                <div className="widget-content">
                  <div className="address">
                    <p>Our Address</p>
                    <Link to="#">
                      130/B alexon market street <br />
                      Sandigo - USA
                    </Link>
                  </div>
                  <div className="address">
                    <p>Send E-Mail</p>
                    <Link to="#">
                      info.theme@gmail.com
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="auto-container">
          <div className="inner-container justify-content-center">
            <div className="copyright-text">
              © Nexella 2026 . All rights reserved by{" "}
              <Link to="#">Thememascot</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
