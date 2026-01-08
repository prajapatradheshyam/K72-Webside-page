import React, { useRef } from "react";

const AgenceSection4 = (props) => {
  const mama = useRef(null);
  return (
    <div
      onMouseEnter={function () {
        mama.current.style.height = "100%";
      }}
      onMouseLeave={() => {
        mama.current.style.height = "0%";
      }}
      className=" relative  border-t-[0.3px] border-b-[0.001px] cursor-pointer ">
      <div className="font-[font2] text-center justify-between flex pl-3 pr-3  pt-3 text-[2vw]">
        <p className="text-2xl">{props.data1}</p>
        <p className="uppercase">{props.data2}</p>
      </div>
      <div
        ref={mama}
        className=" h-0 w-full  overflow-hidden transition-all z-1 bg-[#d3fd50]  text-black absolute top-0 flex">
        <div className="w-full font-[font2] text-center  justify-between pl-3 pr-3  flex  pt-3 text-[2vw]">
          <p className=" text-2xl">{props.data1}</p>
          <p className=" uppercase ">{props.data2}</p>
        </div>
      </div>
    </div>
  );
};

export default AgenceSection4;
