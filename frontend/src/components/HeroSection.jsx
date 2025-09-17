import React, { useEffect, useRef } from "react";
import Typed from "typed.js";
import heroImg from "../assets/images/heroMan.png";
import bannerImg from "../assets/images/home-banner.jpeg";

const HeroSection = () => {
  const el = useRef(null);
  const typedInstance = useRef(null);

  useEffect(() => {
    typedInstance.current = new Typed(el.current, {
      strings: ["Make Your", "Community Better"],
      typeSpeed: 60,
      backSpeed: 40,
      backDelay: 1500,
      loop: true,
    });

    return () => {
      typedInstance.current.destroy();
    };
  }, []);

  return (
    <section
      className="relative bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${bannerImg})` }}
    >
      <div className="bg-black/60 w-full h-full absolute top-0 left-0"></div>

      <div className="relative container mx-auto px-6 lg:px-20 py-20 flex flex-col lg:flex-row items-center">
        {/* Left content */}
        <div className="lg:w-1/2 space-y-6 z-10">
          <h1 className="text-4xl lg:text-5xl font-extrabold leading-snug">
            <span ref={el}></span>
          </h1>
          <p className="text-lg max-w-lg">
            Report civic issues, track progress, and work together with your
            local government to create positive change in your neighborhood.
          </p>

          <div className="flex space-x-4 mt-6">
            <button className="bg-white text-black px-5 py-2 rounded font-semibold hover:bg-gray-200">
              Report an Issue
            </button>
            <button className="bg-transparent border border-white px-5 py-2 rounded font-semibold hover:bg-white hover:text-black">
              Learn More
            </button>
          </div>
        </div>

        {/* Girl image absolutely bottom center (no animation) */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
          <img
            src={heroImg}
            alt="Report Civic Issue"
            className="w-[520px] lg:w-[600px] object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
