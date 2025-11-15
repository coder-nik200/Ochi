import { motion, useAnimate, useAnimation } from "framer-motion";
import { Power4 } from "gsap";
import React, { useState } from "react";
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
    <div className="w-full py-20">
      <div className="w-full px-20 border-b-[1px] border-zinc-700 pb-20">
        <h1 className="text-7xl font-neue-montreal tracking-tight">
          Featured projects
        </h1>
      </div>
      <div className="w-full h-40 pt-10 px-20 flex gap-[850px] items-center">
        {["Salience Labs", "Medallia Experience"].map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="relative w-3 h-3 rounded-full bg-white"></span>
            <h1 className="absolute px-5 text-[20px] font-neue-montreal font-light uppercase leading-none">
              {item}
            </h1>
          </div>
        ))}
      </div>
      <div className="px-20 font-neue-montreal">
        <div className="cards w-full flex gap-10">
          <motion.div
            onHoverStart={() => handleHover(0)}
            onHoverEnd={() => handleHoverEnd(0)}
            className="cardcontainer relative w-1/2 h-[75vh]"
          >
            <h1 className="card absolute flex text-[#CDEA68] overflow-hidden left-full -translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] leading-none tracking-tight gap-1 text-[150px] font-semibold">
              {"Salience Labs".split("").map((item, index) => (
                <motion.span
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
                className="w-full h-full bg-cover"
                // src="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-663x551.png"
                src={Science}
                alt="labs"
              />
            </div>
          </motion.div>

          <motion.div
            onHoverStart={() => handleHover(1)}
            onHoverEnd={() => handleHoverEnd(1)}
            className="cardcontainer relative w-1/2 h-[75vh]"
          >
            <h1 className="absolute flex text-[#CDEA68] overflow-hidden right-full translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] leading-none tracking-tight gap-1 text-[150px] font-semibold">
              {"Medallia Experience".split("").map((item, index) => (
                <motion.span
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
                className="w-full h-full bg-cover"
                // src="https://ochi.design/wp-content/uploads/2025/08/Med_Website_0.png"
                src={Med}
                alt="experience"
              />
            </div>
          </motion.div>
        </div>

        <div className="w-full h-40 pt-10 px-20 flex gap-[850px] items-center">
          {["Fyde", "Vise"].map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="relative -mx-20 w-3 h-3 rounded-full bg-white"></span>
              <h1 className="absolute px-5 -mx-20 text-[20px] font-neue-montreal font-light uppercase leading-none">
                {item}
              </h1>
            </div>
          ))}
        </div>

        <div className="cards w-full flex gap-10">
          <motion.div
            onHoverStart={() => handleHover(2)}
            onHoverEnd={() => handleHoverEnd(2)}
            className="cardcontainer relative w-1/2 h-[75vh]"
          >
            <h1 className="absolute flex text-[#CDEA68] overflow-hidden left-full -translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] leading-none tracking-tight gap-1 text-[150px] font-semibold">
              {"Fyde".split("").map((item, index) => (
                <motion.span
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
                className="w-full h-full bg-cover"
                // src="https://ochi.design/wp-content/uploads/2025/02/Fyde_Front-1-663x551.png"
                src={Fyde}
                alt="Fyde"
              />
            </div>
          </motion.div>

          <motion.div
            onHoverStart={() => handleHover(3)}
            onHoverEnd={() => handleHoverEnd(3)}
            className="cardcontainer relative w-1/2 h-[75vh]"
          >
            <h1 className="absolute flex text-[#CDEA68] overflow-hidden right-full translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] leading-none tracking-tight gap-1 text-[150px] font-semibold">
              {"Vise".split("").map((item, index) => (
                <motion.span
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
                className="w-full h-full bg-cover"
                // src="https://ochi.design/wp-content/uploads/2025/02/Vise_Front-1-663x551.png"
                src={Vise}
                alt="Vise"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProjects;
