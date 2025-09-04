"use client";
import Image from "next/image";
import "./slider.css";

import ruby from "../../assets/Images/ruby.svg";
import sha from "../../assets/Images/sha.svg";
import studio from "../../assets/Images/studio.svg";
import movers from "../../assets/Images/movers.svg";
import hadi from "../../assets/Images/hadi.svg";
import fog from "../../assets/Images/fog.svg";

const Slider = () => {
  const icons = [ruby, sha, studio, movers, hadi, fog];

  return (
    <div className="slider-container-main">
      <div className="slider-track">
        {/* First Set of Icons */}
        {icons.map((icon, index) => (
          <div className="icon-1-main-slider" key={index}>
            <Image src={icon} alt={`icon-${index}`} width={80} height={80} />
          </div>
        ))}
        {/* Duplicate Set for Infinite Scroll */}
        {icons.map((icon, index) => (
          <div className="icon-1-main-slider" key={`dup-${index}`}>
            <Image
              src={icon}
              alt={`icon-dup-${index}`}
              width={80}
              height={80}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Slider;
