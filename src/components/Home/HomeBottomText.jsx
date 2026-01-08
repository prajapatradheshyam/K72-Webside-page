import React from "react";
import { Link } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className=" text-whites font-[font1] flex items-center lg:mb-0 mb-3 justify-center gap-5 w-full">
      <div className=" box lg:text-[5vw] lg:leading-none leading-4  pl-6 uppercase border-5  border-white px-14 py-3 rounded-full  ">
        <Link id="name" to="./projects">
          Projects
        </Link>
      </div>
      <div className=" box lg:text-[5vw] lg:leading-none leading-4   uppercase border-5   border-white px-14 py-3  rounded-full ">
        <Link id="name" to="./agence">
          Agence
        </Link>
      </div>
    </div>
  );
};

export default HomeBottomText;
