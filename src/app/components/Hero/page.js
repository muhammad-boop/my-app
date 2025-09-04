import "./hero.css";
import Navbar from "../../components/Navbar/page";
import herobg from "../../assets/Images/herobg.svg";
import tick from "../../assets/Images/tick.svg";
import Image from "next/image";
import Slider from "../../components/Slider/page";

const HomeHero = () => {
  return (
    <div className="home-hero">
      <header>
        <Navbar />
      </header>

      <div
        className="hero-container"
        style={{
          backgroundImage: `url(${herobg})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right center",
          backgroundSize: "auto 945.156px",
        }}
      >
        <div className="hero-text">
          <h1>All your socials, one powerful hub</h1>
          <p>Connect, post, and engage everywhere</p>

          <div className="hero-features">
            <div className="feature-item">
              <Image src={tick} alt="tick" className="tick" />
              <p>Manage all social platforms</p>
            </div>
            <div className="feature-item">
              <Image src={tick} alt="tick" className="tick" />
              <p>Track growth at one place</p>
            </div>
            <div className="feature-item">
              <Image src={tick} alt="tick" className="tick" />
              <p>Reply to every comment</p>
            </div>
            <div className="feature-item">
              <Image src={tick} alt="tick" className="tick" />
              <p>Easy-to-use dashboard</p>
            </div>
          </div>

          <div className="hero-btn">
            <span>Try Free</span>
          </div>
        </div>
      </div>
      {/* Slider */}
      <Slider />
    </div>
  );
};

export default HomeHero;
