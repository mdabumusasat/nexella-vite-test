import React, { useState } from "react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import pricingBg from "../../assets/images/home-4/pricing-bg.jpg";
import pricingShape from "../../assets/images/home-4/pricing-shape.png";
import subTitleShape from "../../assets/images/main-home/sub-title-shape.svg";

/* =========================
   Pricing Card
========================= */
function PricingCard({ badge, title, price, period, text, features, delay }) {
  return (
    <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay={delay}>
      <div className="pricing-main-bx">
        <div className="pricing-single-bx">
          <div className="inner-box">
            <h3 className="popular">{badge}</h3>
            <h4 className="title">{title}</h4>
            <div className="price-box">
              <h4 className="price">{price}</h4>
              <span className="validaty">{period}</span>
            </div>
            <p className="pricing-text">{text}</p>
            <div className="feature">
              <h4 className="feature-title">Features</h4>
              <ul>
                {features.map((item, i) => (
                  <li key={i}>
                    <i className="fas fa-check-circle"></i> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="pricing-btn mt-40">
              <Link to="/page-pricing">
                Get Started Now <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

PricingCard.propTypes = {
  badge: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  price: PropTypes.string.isRequired,
  period: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  features: PropTypes.arrayOf(PropTypes.string).isRequired,
  delay: PropTypes.string,
};

/* =========================
   Pricing Section 4
========================= */
export default function PricingSectionFour() {
  const [activeTab, setActiveTab] = useState("monthly");
  const monthlyPlans = [
    {
      badge: "Popular",
      title: "Basic Plan",
      price: "$49",
      period: "Per Month",
      text: "Growing your business select our Basic plans what you need",
      features: [
        "24/7 system monitoring & alerting",
        "Email & Ticket support",
        "Managed Antivirus & Anti-Malware",
        "Automated updates for OS",
        "Basic file-level backup & recovery",
      ],
    },
    {
      badge: "Popular",
      title: "Premium Plan",
      price: "$99",
      period: "Per Month",
      text: "Growing your business select our Basic plans what you need",
      delay: "300ms",
      features: [
        "24/7/365 Dedicated Phone Support",
        "Information & Event Management",
        "Full management of servers",
        "Bi-annual deep planning sessions",
        "Custom Monthly Retainer",
      ],
    },
    {
      badge: "Standard Plan",
      title: "Premium Plan",
      price: "$69",
      period: "Per Month",
      text: "Growing your business select our Basic plans what you need",
      delay: "500ms",
      features: [
        "Chat & Email support",
        "Endpoint Detection & Response",
        "Disaster Recovery Orchestration",
        "Basic SEO Optimization",
        "Assistance for standards",
      ],
    },
  ];
  const yearlyPlans = [
    {
      badge: "Popular",
      title: "Basic Plan",
      price: "$490",
      period: "Per Year",
      text: "Growing your business select our Basic plans what you need",
      features: [
        "Installation Free Software",
        "Essential Free Supports",
        "Solving Troubleshooting",
        "100 GB Free Hosting",
      ],
    },
    {
      badge: "Popular",
      title: "Premium Plan",
      price: "$990",
      period: "Per Year",
      text: "Growing your business select our Basic plans what you need",
      features: [
        "Installation Free Software",
        "Essential Free Supports",
        "Solving Troubleshooting",
        "100 GB Free Hosting",
      ],
    },
    {
      badge: "Standard Plan",
      title: "Premium Plan",
      price: "$690",
      period: "Per Year",
      text: "Growing your business select our Basic plans what you need",
      features: [
        "Installation Free Software",
        "Essential Free Supports",
        "Solving Troubleshooting",
        "100 GB Free Hosting",
      ],
    },
  ];
  return (
    <section
      className="pricing-section-4 fix section-padding bg-cover"
      style={{ backgroundImage: `url(${pricingBg})` }}>
      <div className="pricing-shape">
        <img src={pricingShape} alt="" />
      </div>
      <div className="auto-container">
        <div className="sec-title text-center mb-0">
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <span className="sub-title">
                <img src={subTitleShape} alt="" /> Pricing Plans
              </span>
              <h2 className="hero_title text-reveal-anim">
                Start Small or Go Big – We’ve <br /> Got You Covered
              </h2>
            </div>
          </div>
        </div>
        <div className="d-flex justify-content-center mt-3 mt-md-0">
          <div className="pricing-two__tab wow fadeInUp" data-wow-delay=".4s">
            <nav>
              <div className="nav nav-tabs">
                <button
                  className={`nav-link ${activeTab === "monthly" ? "active" : ""}`}
                  onClick={() => setActiveTab("monthly")}>
                  Monthly
                </button>
                <button
                  className={`nav-link ${activeTab === "yearly" ? "active" : ""}`}
                  onClick={() => setActiveTab("yearly")}>
                  Yearly
                </button>
              </div>
            </nav>
          </div>
        </div>
        <div className="pricing__tab-content">
          <div className="row">
            {(activeTab === "monthly" ? monthlyPlans : yearlyPlans).map(
              (plan, i) => (
                <PricingCard key={i} {...plan} />
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
