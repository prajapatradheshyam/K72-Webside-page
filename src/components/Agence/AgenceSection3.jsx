import React from "react";

const AgenceSection3 = () => {
  return (
    <div className=" bg-[#000000] h-[105vh] pt-[25vh] w-full text-9xl overflow-x-hidden uppercase cursor-pointer  ">
      <div
        id="yoyo-Right"
        className=" flex w-full justify-between gap-[68.8vw] font-[font1] text-[#d3fd50]  ">
        <h3>HÉLÈNE</h3>
        <h3>HÉLÈNE</h3>
      </div>
      <div className=" h-[48.5vw] absolute top-[356%] left-[36%] rounded-2xl">
        <img
          className=" h-full w-[36.5vw] object-cover rounded-2xl"
          src="../../../public/img5.jpg"
          alt=""
        />
      </div>
      <div
        id="yoyo-Left"
        className="flex w-full justify-between  gap-[49.5vw] mt-[20vh] text-[#d3fd50] font-[font1] ">
        <h3>
          CONTI<span className="ml-15 text-5xl">Conseillère</span>
        </h3>
        <h3>
          CONTI<span className="ml-15 text-5xl">Conseillère</span>
        </h3>
      </div>

      <div id="scrrol-to-move" className="relative bottom-[45%] h-[90vh] ">
        <div
          id="yoyo-Right"
          className=" flex w-full relative top-[90%] justify-between gap-[68.8vw] font-[font1] text-[#d3fd50]  ">
          <h3>HÉLÈNE</h3>
          <h3>HÉLÈNE</h3>
        </div>
        <div
          id="yoyo-Left"
          className="flex w-full justify-between relative top-[90%] gap-[49.5vw] mt-[20vh] text-[#d3fd50] font-[font1] ">
          <h3>
            CONTI<span className="ml-15 text-5xl">Conseillère</span>
          </h3>
          <h3>
            CONTI<span className="ml-15 text-5xl">Conseillère</span>
          </h3>
        </div>

        <div className=" h-[49.5vw]  ml-[35.7vw]  rounded-2xl">
          <img
            className=" h-full w-[36.5vw]  object-cover rounded-2xl"
            src="../../../public/its me.png"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default AgenceSection3;
