import React from "react";

const Cards = () => {
  return (
    <div className="font-neue-montreal w-full min-h-screen bg-zinc-100 flex flex-col lg:flex-row items-center gap-5 px-6 sm:px-10 lg:px-32 py-10">
      {/* Left Card */}
      <div className="cardcontainer h-[40vh] sm:h-[45vh] lg:h-[50vh] w-full lg:w-1/2">
        <div className="card relative w-full h-full bg-[#004D43] rounded-2xl flex items-center justify-center">
          <img
            className="w-20 sm:w-24 lg:w-32"
            src="http://ochi.design/wp-content/uploads/2022/04/logo001.svg"
            alt="Logo"
          />
          <button className="absolute left-5 sm:left-8 lg:left-10 bottom-5 sm:bottom-8 lg:bottom-10 text-[#CDEA68] px-3 sm:px-4 lg:px-5 py-1 sm:py-2 lg:py-1 border-2 rounded-full font-semibold text-sm sm:text-base lg:text-xl">
            ©2019-2025
          </button>
        </div>
      </div>

      {/* Right Cards */}
      <div className="cardcontainer flex flex-col sm:flex-row gap-5 w-full lg:w-1/2 h-[40vh] sm:h-[45vh] lg:h-[50vh]">
        {/* Card 2 */}
        <div className="card relative w-full sm:w-1/2 h-1/2 sm:h-full bg-[#212121] rounded-2xl flex items-center justify-center">
          <img
            className="w-20 sm:w-24 lg:w-32"
            src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg"
            alt="Logo"
          />
          <button className="absolute uppercase left-3 sm:left-5 lg:left-10 bottom-3 sm:bottom-5 lg:bottom-10 text-[#ccc8c8] px-2 sm:px-3 lg:px-3 py-1 sm:py-1 lg:py-1 leading-none tracking-tighter border-2 rounded-full font-semibold text-xs sm:text-sm lg:text-xl">
            Rating 5.0 on clutch
          </button>
        </div>

        {/* Card 3 */}
        <div className="card relative w-full sm:w-1/2 h-1/2 sm:h-full bg-[#212121] rounded-2xl flex items-center justify-center">
          <img
            className="w-20 sm:w-24 lg:w-32"
            src="https://ochi.design/wp-content/uploads/2022/04/logo003.png"
            alt="Logo"
          />
          <button className="absolute uppercase left-3 sm:left-5 lg:left-10 bottom-3 sm:bottom-5 lg:bottom-10 text-[#ccc8c8] px-2 sm:px-3 lg:px-3 py-1 sm:py-1 lg:py-1 leading-none tracking-tighter border-2 rounded-full font-semibold text-xs sm:text-sm lg:text-xl">
            Business Bootcamp Alumini
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cards;
