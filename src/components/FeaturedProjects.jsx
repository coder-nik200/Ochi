import { motion, useAnimation } from "framer-motion";
import React from "react";
import Science from "../assets/Images/Salience_Website.png";
import Med from "../assets/Images/Med_Website.png";
import Fyde from "../assets/Images/Fyde_Front.png";
import Vise from "../assets/Images/Vise_Front.png";

const FeaturedProjects = () => {
  const cards = [
    useAnimation(),
    useAnimation(),
    useAnimation(),
    useAnimation(),
  ];

  const handleHover = (index) => {
    cards[index].start({ y: "0" });
  };

  const handleHoverEnd = (index) => {
    cards[index].start({ y: "100%" });
  };

  return (
    <div className="w-full py-14 sm:py-16 lg:py-20">
      {/* Heading */}
      <div className="w-full px-6 sm:px-10 lg:px-20 border-b-[1px] border-zinc-700 pb-12 lg:pb-20">
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-neue-montreal tracking-tight">
          Featured projects
        </h1>
      </div>

      {/* Labels Row 1 */}
      <div className="w-full h-auto pt-10 px-6 sm:px-10 lg:px-20 flex flex-col sm:flex-row gap-8 sm:gap-20 lg:gap-[850px] items-start sm:items-center">
        {["Salience Labs", "Medallia Experience"].map((item, index) => (
          <div key={index} className="flex items-center gap-2 relative">
            <span className="w-3 h-3 rounded-full bg-white"></span>
            <h1 className="px-5 text-[14px] sm:text-[16px] lg:text-[20px] font-neue-montreal font-light uppercase leading-none">
              {item}
            </h1>
          </div>
        ))}
      </div>

      {/* Cards Row 1 */}
      <div className="px-6 sm:px-10 lg:px-20 font-neue-montreal">
        <div className="cards w-full flex flex-col lg:flex-row gap-8 lg:gap-10 mt-10">
          {/* Card 1 */}
          <motion.div
            onHoverStart={() => handleHover(0)}
            onHoverEnd={() => handleHoverEnd(0)}
            className="cardcontainer relative w-full lg:w-1/2 h-[40vh] sm:h-[55vh] lg:h-[75vh]"
          >
            <h1 className="absolute flex text-[#CDEA68] overflow-hidden left-1/2 lg:left-full -translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] leading-none tracking-tight gap-1 text-[12vw] sm:text-[10vw] lg:text-[150px] font-semibold">
              {"Salience Labs".split("").map((item, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%" }}
                  animate={cards[0]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>
            <div className="card w-full h-full rounded-xl overflow-hidden">
              <img
                src={Science}
                alt="labs"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            onHoverStart={() => handleHover(1)}
            onHoverEnd={() => handleHoverEnd(1)}
            className="cardcontainer relative w-full lg:w-1/2 h-[40vh] sm:h-[55vh] lg:h-[75vh]"
          >
            <h1 className="absolute flex text-[#CDEA68] overflow-hidden right-1/2 lg:right-full translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] leading-none tracking-tight gap-1 text-[12vw] sm:text-[10vw] lg:text-[150px] font-semibold">
              {"Medallia Experience".split("").map((item, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%" }}
                  animate={cards[1]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>
            <div className="card w-full h-full rounded-xl overflow-hidden">
              <img
                src={Med}
                alt="experience"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Labels Row 2 */}
        <div className="w-full h-auto pt-14 flex flex-col sm:flex-row gap-8 sm:gap-20 lg:gap-[850px] items-start sm:items-center">
          {["Fyde", "Vise"].map((item, index) => (
            <div key={index} className="flex items-center gap-2 relative">
              <span className="w-3 h-3 rounded-full bg-white"></span>
              <h1 className="px-5 text-[14px] sm:text-[16px] lg:text-[20px] font-neue-montreal font-light uppercase leading-none">
                {item}
              </h1>
            </div>
          ))}
        </div>

        {/* Cards Row 2 */}
        <div className="cards w-full flex flex-col lg:flex-row gap-8 lg:gap-10 mt-10">
          {/* Card 3 */}
          <motion.div
            onHoverStart={() => handleHover(2)}
            onHoverEnd={() => handleHoverEnd(2)}
            className="cardcontainer relative w-full lg:w-1/2 h-[40vh] sm:h-[55vh] lg:h-[75vh]"
          >
            <h1 className="absolute flex text-[#CDEA68] overflow-hidden left-1/2 lg:left-full -translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] leading-none tracking-tight gap-1 text-[12vw] sm:text-[10vw] lg:text-[150px] font-semibold">
              {"Fyde".split("").map((item, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%" }}
                  animate={cards[2]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>
            <div className="card w-full h-full rounded-xl overflow-hidden">
              <img
                src={Fyde}
                alt="Fyde"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Card 4 */}
          <motion.div
            onHoverStart={() => handleHover(3)}
            onHoverEnd={() => handleHoverEnd(3)}
            className="cardcontainer relative w-full lg:w-1/2 h-[40vh] sm:h-[55vh] lg:h-[75vh]"
          >
            <h1 className="absolute flex text-[#CDEA68] overflow-hidden right-1/2 lg:right-full translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] leading-none tracking-tight gap-1 text-[12vw] sm:text-[10vw] lg:text-[150px] font-semibold">
              {"Vise".split("").map((item, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%" }}
                  animate={cards[3]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>
            <div className="card w-full h-full rounded-xl overflow-hidden">
              <img
                src={Vise}
                alt="Vise"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProjects;
