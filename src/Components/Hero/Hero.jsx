import React from "react";
import "./Hero.css";
import dark_arrow from "../../assets/dark-arrow.png";
import { Element } from "react-scroll";

const Hero = () => {
  return (
    <Element name="hero" className="hero container" id="hero">
      <div className="hero-text">
        <h1>ज्ञानयोग</h1>
        <p>"IT Training Class in Wagholi, Pune"</p>
        <button className="btn">
          Explore More <img src={dark_arrow} alt="arrow" />
        </button>
      </div>
    </Element>
  );
};

export default Hero;

