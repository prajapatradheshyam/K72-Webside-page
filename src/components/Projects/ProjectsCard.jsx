import React from "react";

const ProjectsCard = (props) => {
  return (
    <>
      <div
        id="chaild1"
        className=" hover:rounded-[50px]  transition-all overflow-hidden relative w-1/2 h-full  ">
        <img className=" h-full w-full object-cover" src={props.img1} alt="" />
        <div className="absolute group flex items-center  justify-center h-full top-0 left-0 w-full hover:bg-black/15">
          <h2 className=" opacity-0 group-hover:opacity-100 transition-all font-[font2] text-[3.5rem]  uppercase border-2 pl-2 pr-2 pt-2 text-[#ffffff] rounded-[50px] leading-11">
            Voir le project
          </h2>
        </div>
      </div>
      <div
        id="chaild2"
        className=" hover:rounded-[50px]  transition-all overflow-hidden relative w-1/2 h-full  ">
        <img className=" h-full w-full object-cover" src={props.img2} alt="" />
        <div className="absolute group flex items-center  justify-center h-full top-0 left-0 w-full hover:bg-black/15">
          <h2 className=" opacity-0 group-hover:opacity-100 transition-all font-[font2] text-[3.5rem]  uppercase border-2 pl-2 pr-2 pt-2 text-[#ffffff] rounded-[50px] leading-11 ">
            Voir le project
          </h2>
        </div>
      </div>
    </>
  );
};

export default ProjectsCard;
