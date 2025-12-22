import { motion } from "framer-motion";
import React from "react";
import { FaArrowUpLong } from "react-icons/fa6";
import Screenshot from "../assets/Images/Screenshot.png";

const LandingPage = () => {
  return (
    <div
      data-scroll
      data-scroll-section
      data-scroll-speed="-.3"
      className="w-full h-screen pt-1 bg-zinc-900"
    >
      {/* Heading Section */}
      <div className="textstructure mt-32 sm:mt-40 lg:mt-52 px-6 sm:px-10 lg:px-20">
        {["We Create", "Eye Opening", "Presentation"].map((item, index) => {
          return (
            <div className="masker" key={index}>
              <div className="w-fit flex items-center">
                {index === 1 && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "8vw" }}
                    transition={{ ease: [0.76, 0, 0.24, 1], duration: 1 }}
                    className="mr-[1vw] w-[14vw] sm:w-[10vw] lg:w-[8vw] rounded-md h-[10vw] sm:h-[7vw] lg:h-[5.7vw] -top-[1.2vw] relative overflow-hidden"
                  >
                    <img
                      src={Screenshot}
                      alt="Screenshot"
                      className="w-full h-full object-cover rounded-md"
                    />
                  </motion.div>
                )}
                <h1 className="font-['Founders_Grotesk_X-Condensed'] flex items-center uppercase text-[12vw] sm:text-[10vw] lg:text-[9vw] leading-[10vw] sm:leading-[8vw] lg:leading-[7vw] font-bold">
                  {item}
                </h1>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Bar */}
      <div className="border-t-[1px] bg-zinc-900 mt-16 sm:mt-20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 py-5 px-6 sm:px-10 lg:px-20">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
          {[
            "Presentation and storytelling agency",
            "For innovation teams and global brands",
          ].map((item, index) => (
            <p
              key={index}
              className="font-neue-montreal text-base sm:text-lg lg:text-xl font-light leading-none"
            >
              {item}
            </p>
          ))}
        </div>

        <div className="start flex items-center gap-5">
          <div className="font-neue-montreal px-5 py-2 border-[1px] border-zinc-400 font-light rounded-full text-sm sm:text-md uppercase">
            Start The Project
          </div>
          <div className="w-10 h-10 flex items-center justify-center border-[1px] border-zinc-400 rounded-full">
            <span className="rotate-[45deg]">
              <FaArrowUpLong />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
