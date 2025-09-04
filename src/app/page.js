import React from "react";
import HomeHeroSection from "../../src/app/components/Hero/page";
import Features from "../../src/app/components/Features/page";
import Manage from "./components/Manage/page";
import Trust from "./components/Trust/page";
import Review from "./components/Review/page";
import CTA from "./components/CTA/page";
import Footer from "./components/Footer/page";

const page = () => {
  return (
    <div>
      <HomeHeroSection />
      <Features />
      <Manage />
      <Trust />
      <Review />
      <CTA />
      <Footer />
    </div>
  );
};

export default page;
