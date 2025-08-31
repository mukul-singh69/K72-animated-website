import React from "react";
import VideoComponent from "./VideoComponent";

const HomeHeroTxt = () => {
  return (
    <div className="font-[font1] uppercase pt-5 ">
      <div className="text-[9.5vw] text-center leading-[8vw] ">
        The spark for
      </div>
      <div className=" flex items-center justify-center text-[9.5vw] text-center leading-[8vw] ">
        all 
        <div className="h-[7vw] w-[15vw] rounded-[40%] overflow-hidden -mt-4 ">
          <VideoComponent/>
        </div>
         things
      </div>
      <div className="text-[9.5vw] text-center leading-[8vw] ">creative</div>
    </div>
  );
};

export default HomeHeroTxt;
