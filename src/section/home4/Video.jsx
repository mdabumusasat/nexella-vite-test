import React, { useState } from "react";
import ModalVideo from "react-modal-video";
import VideoImage1 from "../../assets/images/home-4/vec-cup.png";
import VideoImage2 from "../../assets/images/home-4/vec-left-shape.png";
import VideoImage3 from "../../assets/images/home-4/vec-right-shape.png";
import VideoImage4 from "../../assets/images/home-4/cta-video.jpg";

export default function CtaVideoSection() {
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      <section className="cta-video-section bg-black">
        <div className="vec-cup-shape d-none d-xl-block">
          <img
            src={VideoImage1}
            alt="cup shape"
            className="rotate"
          />
        </div>
        <div className="auto-container">
          <div className="cta-video-thumb wow fadeInUp" data-wow-delay=".3s">
            <div className="vec-left-shape d-none d-xl-block">
              <img
                src={VideoImage2}
                alt="left shape"
              />
            </div>
            <div className="vec-right-shape d-none d-xl-block">
              <img
                src={VideoImage3}
                alt="right shape"
              />
            </div>
            <img
              src={VideoImage4}
              alt="CTA Video"
              className="img-fluid"/>
            <button
              className="video-btn playbtnanim"
              onClick={() => setOpen(true)}
              aria-label="Play Video">
              <i className="fa-sharp fa-solid fa-play"></i>
            </button>
            <h2 className="title">Most trusted IT Company in your town</h2>
          </div>
        </div>
      </section>
      <ModalVideo
        channel="youtube"
        autoplay
        isOpen={isOpen}
        videoId="Fvae8nxzVz4"
        onClose={() => setOpen(false)}
      />
    </>
  );
}
