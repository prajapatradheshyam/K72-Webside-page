import React from "react";
import video from "./video";

const HomeHeroText = () => {
  return (
    <div className="font-[font1] text-white  lg:mt-3 mt-80   text-center">
      <div className="lg:text-[9vw] text-5xl  justify-center flex items-center uppercase leading-[8.5vw]">
        L'étincelle
      </div>
      <div className="lg:text-[9vw] text-[43px] uppercase lg:leading-[8.5vw] leading-12  justify-center flex items-center">
        qui
        <div className="lg:h-[7vw] h-9 w-20 lg:w-[16.5vw] rounded-full overflow-hidden lg:-mt-5 -mt-2">
          {video()}
        </div>
        génère
      </div>
      <div className="lg:text-[9vw] text-[43px] uppercase lg:leading-[8.5vw] leading-8 justify-center flex items-center">
        la créativité
      </div>
    </div>
  );
};

export default HomeHeroText;
