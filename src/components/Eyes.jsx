import React, { useEffect, useState } from "react";
import BgImg from "../assets/Images/Bg.jpg";

const Eyes = () => {
  const [rotate, setRotate] = useState(0);

  useEffect(() => {
    window.addEventListener("mousemove", (e) => {
      let mouseX = e.clientX;
      let mouseY = e.clientY;

      let deltaX = mouseX - window.innerWidth / 2;
      let deltaY = mouseY - window.innerHeight / 2;

      var angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
      setRotate(angle - 180);
    });
  });

  return (
    <div className="eyes w-full h-screen overflow-hidden">
      <div
        data-scroll
        data-scroll-speed="-.7"
        className="relative w-full h-full bg-cover bg-center"
        style={{ backgroundImage: `url(${BgImg})` }}
      >
        <div className="absolute flex gap-6 sm:gap-8 lg:gap-10 top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%]">
          {/* Eye 1 */}
          <div className="flex items-center justify-center w-[28vw] h-[28vw] sm:w-[22vw] sm:h-[22vw] lg:w-[15vw] lg:h-[15vw] rounded-full bg-zinc-100">
            <div className="relative flex items-center justify-center w-2/3 h-2/3 rounded-full bg-zinc-900">
              <div
                style={{
                  transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
                }}
                className="line absolute top-1/2 left-1/2 w-full h-6 sm:h-8 lg:h-10"
              >
                <div className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 rounded-full bg-zinc-100"></div>
              </div>
            </div>
          </div>

          {/* Eye 2 */}
          <div className="flex items-center justify-center w-[28vw] h-[28vw] sm:w-[22vw] sm:h-[22vw] lg:w-[15vw] lg:h-[15vw] rounded-full bg-zinc-100">
            <div className="relative flex items-center justify-center w-2/3 h-2/3 rounded-full bg-zinc-900">
              <div
                style={{
                  transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
                }}
                className="line absolute top-1/2 left-1/2 w-full h-6 sm:h-8 lg:h-10"
              >
                <div className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 rounded-full bg-zinc-100"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Eyes;
