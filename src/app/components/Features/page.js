import React from "react";
import "./features.css";
import Image from "next/image";
import arrow from "../../assets/Images/arrow.svg";
import pageImg from "../../assets/Images/page.svg";

const Page = () => {
  const cards = [
    {
      title: "AI Tools",
      desc: "AI-generated post content based on topic or prompt Hashtag suggestions Best time to post recommendations Image caption suggestions",
    },
    {
      title: "Multi-Platform Posting",
      desc: "Post once and publish to multiple platforms Select specific platforms for each post Customize platform-specific content (e.g., hashtags, captions)",
    },
    {
      title: "Post Scheduling",
      desc: "Visual calendar to schedule and manage posts Set specific date and time for each post Support for different time zones Draft saving and editing Auto-rescheduling for failed posts",
    },
    {
      title: "Analytics and Reporting",
      desc: "View post performance per platform Metrics include engagement, reach, impressions, clicks Exportable reports and charts",
    },
  ];

  return (
    <div className="features">
      <div className="frame-43">
        <div className="frame-42">
          <div className="frame-41">
            <div className="frame-40">
              <div className="frame-29">
                <p>Features</p>
              </div>
            </div>
            <h1>Meedyo is your all-in-one solution</h1>
            <p>
              effortlessly plan, post, and analyze your social media platform.
              From scheduling posts to <br /> deep-diving into analytics, we
              give you the tools to enhance your workflow, boost your <br />{" "}
              engagement and grow your brand.
            </p>
          </div>

          {/* 🔹 Infinite Scroll Slider */}
          <div className="cards-slider-wrapper">
            <div className="cards-slider">
              {[...cards, ...cards].map((card, index) => (
                <div key={index} className="card1-maincontainer">
                  <div className="frame32">
                    <div className="frame-30">
                      <div className="frame31">
                        <div className="frame-28">
                          <h3>{card.title}</h3>
                          <p>{card.desc}</p>
                        </div>
                        {/* btn */}
                        <div className="main-container-btn">
                          <p>Learn More</p>
                          <Image
                            src={arrow}
                            className="arrow-img"
                            alt="arrow"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="main-card-home-img">
                    <Image src={pageImg} alt="page-img" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* 🔹 Infinite Scroll End */}
        </div>
      </div>
    </div>
  );
};

export default Page;
