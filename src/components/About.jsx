import React from "react";
import Photo from "../assets/Images/Photo.jpg";

const About = () => {
  return (
    <div className="w-full p-6 sm:p-10 lg:p-20 bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl text-black">
      {/* Top Text */}
      <h1 className="font-neue-montreal text-[8vw] sm:text-[5vw] lg:text-[4vw] leading-[9vw] sm:leading-[6vw] lg:leading-[4.5vw] tracking-tight">
        We craft category-defining presentations, brand identities, and digital
        experiences that drive funding, sales, and market leadership.
      </h1>

      {/* Content Section */}
      <div className="w-full flex flex-col lg:flex-row gap-8 border-t-[1px] pt-10 mt-14 lg:mt-20 border-[#a1b562]">
        {/* Left */}
        <div className="w-full lg:w-1/2">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-neue-montreal">
            How we can help:
          </h1>

          <button className="font-neue-montreal flex gap-6 items-center uppercase px-8 sm:px-10 py-4 sm:py-6 bg-zinc-900 mt-8 sm:mt-10 rounded-full text-white">
            Read More
            <div className="w-2 h-2 bg-zinc-100 rounded-full"></div>
          </button>
        </div>

        {/* Right Image */}
        <div className="w-full lg:w-1/2 h-[40vh] sm:h-[50vh] lg:h-[70vh] bg-[#a1b562] rounded-3xl">
          <img
            src={Photo}
            alt="Photo"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
