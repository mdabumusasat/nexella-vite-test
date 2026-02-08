import React, { useState } from "react";

const Faqs = () => {

  const [activeIndex, setActiveIndex] = useState(null);
  const [activeIndex2, setActiveIndex2] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const toggleAccordion2 = (index) => {
    setActiveIndex2(activeIndex2 === index ? null : index);
  };

  const faqs = [
    {
      question: "How much do your services cost?",
      answer:
        "Nexella is a dynamic best digital marketing dedicated in to empowerin businesses through innovative presence modern technology we have used"
    },
    {
      question: "Why is digital marketing important?",
      answer:
        "Nexella is a dynamic best digital marketing dedicated in to empowerin businesses through innovative presence modern technology we have used"
    },
    {
      question: "Do you offer free consultations?",
      answer:
       "Nexella is a dynamic best digital marketing dedicated in to empowerin businesses through innovative presence modern technology we have used"
    },
    {
      question: "Can I do digital marketing myself?",
      answer:
        "Nexella is a dynamic best digital marketing dedicated in to empowerin businesses through innovative presence modern technology we have used"
    },
  ];

  const faqs2 = [...faqs];

  return (
    <section className="faqs-section pt-120 pb-120">
      <div className="container">
        <div className="row">
          <div className="faq-column col-lg-6">
            <div className="inner-column">
              <ul className="accordion-box style-two wow fadeInLeft">
                {faqs.map((faq, index) => (
                  <li
                    key={index}
                    className={`accordion block ${
                      activeIndex === index ? "active-block" : ""
                    }`}>
                    <div
                      className={`acc-btn ${
                        activeIndex === index ? "active" : ""
                      }`}
                      onClick={() => toggleAccordion(index)}>
                      {faq.question}
                      <div className="icon far fa-angle-down"></div>
                    </div>
                    <div
                      className={`acc-content ${
                        activeIndex === index ? "current" : ""
                      }`}>
                      <div className="content">
                        <div className="text">{faq.answer}</div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="faq-column col-lg-6">
            <div className="inner-column">
              <ul className="accordion-box style-two wow fadeInLeft">
                {faqs2.map((faq, index) => (
                  <li
                    key={index}
                    className={`accordion block pl-30 pr-30 ${
                      activeIndex2 === index ? "active-block" : ""
                    }`}>
                    <div
                      className={`acc-btn ${
                        activeIndex2 === index ? "active" : ""
                      }`}
                      onClick={() => toggleAccordion2(index)}>
                      {faq.question}
                      <div className="icon far fa-angle-down"></div>
                    </div>
                    <div
                      className={`acc-content ${
                        activeIndex2 === index ? "current" : ""
                      }`}>
                      <div className="content">
                        <div className="text">{faq.answer}</div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faqs;
