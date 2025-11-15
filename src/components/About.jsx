import React from "react";
import Photo from "../assets/Images/Photo.jpg";

const About = () => {
  return (
    <div className="w-full p-20 bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl text-black">
      <h1 className="font-neue-montreal text-[4vw] leading-[4.5vw] tracking-tight">
        We craft category-defining presentations, brand identities, and digital
        experiences that drive funding, sales, and market leadership.
      </h1>

      <div className="w-full flex gap-5 border-t-[1px] pt-10 mt-20 border-[#a1b562]">
        <div className="w-1/2">
          <h1 className="text-7xl font-neue-montreal">How we can help:</h1>
          <button className="font-neue-montreal flex gap-10 items-center uppercase px-10 py-6 bg-zinc-900 mt-10 rounded-full text-white">
            Read More
            <div className="w-2 h-2 bg-zinc-100 rounded-full"></div>
          </button>
        </div>

        <div className="w-1/2 h-[70vh] bg-[#a1b562] rounded-3xl">
          <img src={Photo} alt="Photo" className="w-full h-full rounded-lg" />
        </div>
      </div>
    </div>
  );
};

export default About;
