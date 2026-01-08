import React, { useContext, useRef } from "react";
import { NavbarContext } from "../../context/NavContext";

const Navbar = () => {
  const navGreenRef = useRef(null);
  const [navOpen, setnavOpen] = useContext(NavbarContext);

  return (
    <div className="z-4  flex fixed top-0 w-full items-start justify-between">
      <div>
        <img
          className=" lg:h-[3vw] lg:w-[7.5vw] h-11 w-24 cursor-pointer m-2.5 text-white"
          src="../../../public/K72_Logo.png"
          alt=""
        />
      </div>

      <div
        onClick={() => {
          setnavOpen(true);
        }}
        onMouseEnter={function () {
          navGreenRef.current.style.height = "100%";
          navGreenRef.current.style.color = "black";
        }}
        onMouseLeave={() => {
          navGreenRef.current.style.height = "0%";
          navGreenRef.current.style.color = "";
        }}
        className="lg:h-16 h-11 relative lg:w-[16vw] w-48 cursor-pointer bg-black ">
        <div
          ref={navGreenRef}
          className="bg-[#d3fd50] text-white flex items-end flex-col absolute transition-all lg:leading-2 leading-1 top-0 h-0 w-full lg:text-4xl text-2xl font-bold ">
          <h1 className="lg:mr-5 mr-5">____</h1>
          <h1 className="lg:mr-5 mr-5">__</h1>
        </div>
        <div className=" relative"></div>
      </div>
    </div>
  );
};

export default Navbar;
