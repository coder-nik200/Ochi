import React from "react";

const Cards = () => {
  return (
    <div className="font-neue-montreal w-full h-screen bg-zinc-100 flex items-center gap-5 px-32">
      <div className="cardcontainer h-[50vh] w-1/2">
        <div className="card relative w-full h-full bg-[#004D43] rounded-2xl flex items-center justify-center">
          <img
            className="w-32"
            src="http://ochi.design/wp-content/uploads/2022/04/logo001.svg"
            alt="Logo"
          />
          <button className="absolute left-10 bottom-10 text-[#CDEA68] px-5 py-1 border-2 rounded-full font-semibold text-xl">
            ©2019-2025
          </button>
        </div>
      </div>
      <div className="cardcontainer flex gap-5 w-1/2 h-[50vh]">
        <div className="card relative w-1/2 h-full bg-[#212121] rounded-2xl flex items-center justify-center">
          <img
            className="w-32"
            src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg"
            alt="Logo"
          />
          <button className="absolute uppercase left-10 bottom-10 text-[#ccc8c8] px-3 py-1 leading-none tracking-tighter border-2 rounded-full font-semibold text-xl">
            Rating 5.0 on clutch
          </button>
        </div>
        <div className="card relative w-1/2 h-full bg-[#212121] rounded-2xl flex items-center justify-center">
          <img
            className="w-32"
            src="https://ochi.design/wp-content/uploads/2022/04/logo003.png"
            alt="Logo"
          />
          <button className="absolute uppercase left-10 bottom-10 text-[#ccc8c8] px-3 py-1 leading-none tracking-tighter border-2 rounded-full font-semibold text-xl">
            Business Bootcamp Alumini
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cards;
