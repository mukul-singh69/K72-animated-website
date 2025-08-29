import React from "react";
import { Link } from "react-router-dom";
import Agence from "../../pages/Agence";

const HomeBottomTxt = () => {
  return (
    <div className="font-[font2] flex items-center justify-center gap-5 uppercase bottom-0">
      <Link className="text-[6.7vw] leading-[6vw] border-3 border-white  hover:border-[#D3FD50] hover:text-[#D3FD50] delay-200 px-10 pt-3 rounded-full" to='./Projects'>
        Work
      </Link>
      <Link className="text-[6.7vw] leading-[6vw] border-3 border-white hover:border-[#D3FD50] hover:text-[#D3FD50] delay-200 px-10 pt-3 rounded-full" to='./Agence'>
        Agency
      </Link>
    </div>
  );
};

export default HomeBottomTxt;
