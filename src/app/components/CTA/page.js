import React from "react";
import "./CTA.css";
import codebg from "../../assets/Images/codebg.svg";

const Page = () => {
  return (
    <div className="cta-main-container">
      <div
        className="main-cta-content"
        style={{
          backgroundImage: `url(${codebg.src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="frame-88">
          <div className="frame-87">
            <h1>Try Meedyo for free.</h1>
            <p>
              With free trial, you get instant access to 3 social media
              platforms post scheduling, analytics, messaging, and social
              listening. Completely free.
            </p>
            <div className="frame-91">
              <div className="frame-91-btn-1">
                <p>Start Free</p>
              </div>
              <div className="frame-91-btn-2">
                <p>Pro Offers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
