import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

function Projects() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,   
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
  };

  return (
    <section className="page projects">
      <h2>Projects</h2>
      <Slider {...settings}>
        <div className="project-card">
          <img src="/Camera(prj).png" alt="Smart Camera" />
          <h3>Smart Camera</h3>
          <p>A Smart camera which helps to keep a track.</p>
        </div>
        <div className="project-card">
          <img src="/Foodplace(prj).png" alt="Foodplaces App" />
          <h3>Foodplaces App</h3>
          <p>A app which shows the user restaurants nearby</p>
        </div>
        <div className="project-card">
          <img src="/NFT(prj).png" alt="NFT Mining" />
          <h3>NFT mining website</h3>
          <p>A website where you can mint NFTs</p>
        </div>
      </Slider>
    </section>
  );
}

export default Projects;

