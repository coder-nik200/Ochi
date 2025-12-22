import { motion } from "framer-motion";
import React from "react";

const Marquee = () => {
  return (
    <div
      data-scroll
      data-scroll-section
      data-scroll-speed=".1"
      className="w-full py-12 sm:py-16 lg:py-20 rounded-tl-3xl rounded-tr-3xl bg-[#004D43]"
    >
      <div className="text border-t-2 border-b-2 border-zinc-300 flex overflow-hidden whitespace-nowrap">
        <motion.h1
          initial={{ x: "0" }}
          animate={{ x: "-100%" }}
          transition={{ repeat: Infinity, ease: "linear", duration: 10 }}
          className="text-[40vw] sm:text-[30vw] lg:text-[24vw] leading-none font-['Founders_Grotesk_X-Condensed'] uppercase pt-6 sm:pt-8 lg:pt-10 -mb-[12vw] sm:-mb-[9vw] lg:-mb-[7vw] font-semibold pr-12 sm:pr-16 lg:pr-20"
        >
          We are ochi
        </motion.h1>

        <motion.h1
          initial={{ x: "0" }}
          animate={{ x: "-100%" }}
          transition={{ repeat: Infinity, ease: "linear", duration: 10 }}
          className="text-[40vw] sm:text-[30vw] lg:text-[24vw] leading-none font-['Founders_Grotesk_X-Condensed'] uppercase pt-6 sm:pt-8 lg:pt-10 -mb-[12vw] sm:-mb-[9vw] lg:-mb-[7vw] font-semibold pr-12 sm:pr-16 lg:pr-20"
        >
          We are ochi
        </motion.h1>

        <motion.h1
          initial={{ x: "0" }}
          animate={{ x: "-100%" }}
          transition={{ repeat: Infinity, ease: "linear", duration: 10 }}
          className="text-[40vw] sm:text-[30vw] lg:text-[24vw] leading-none font-['Founders_Grotesk_X-Condensed'] uppercase pt-6 sm:pt-8 lg:pt-10 -mb-[12vw] sm:-mb-[9vw] lg:-mb-[7vw] font-semibold pr-12 sm:pr-16 lg:pr-20"
        >
          We are ochi
        </motion.h1>
      </div>
    </div>
  );
};

export default Marquee;
