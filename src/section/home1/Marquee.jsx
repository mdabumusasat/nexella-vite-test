import React from "react";
import MarqueeImg1 from "../../assets/images/main-home/marque-shap.png";

const marqueeItems = ["DESIGNING", "INNOVATION"];
const MarqueeSection = () => {
  return (
    <div className="marquee-section">
      <div className="marquee">
        <div className="marquee-group">
          {Array.from({ length: 6 }).map((_, index) => (
            <div className="text" key={`marquee-1-${index}`}>
              <img
                className="rotate"
                src={MarqueeImg1}
                alt="shape"
              />
              <h2 className="title">{marqueeItems[index % 2]}</h2>
            </div>
          ))}
        </div>
        <div className="marquee-group" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, index) => (
            <div className="text" key={`marquee-2-${index}`}>
              <img
                className="rotate"
                src={MarqueeImg1}
                alt="shape"
              />
              <h2 className="title">{marqueeItems[index % 2]}</h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarqueeSection;
