import React from "react";
import HeroSection from "../components/HeroSection";
import Stats from "../components/Stats";
import Categories from "../components/Categories";
import GeneralReportCTA from "../components/GeneralReportCTA";

const Home = () => {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <Stats />
      <Categories />
      <GeneralReportCTA />
    </div>
  );
};

export default Home;
