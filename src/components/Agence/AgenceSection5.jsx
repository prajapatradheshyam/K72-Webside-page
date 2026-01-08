import React from "react";

const AgenceSection5 = () => {
  return (
    <div>
      <div className="zoom h-full w-full cursor-pointer  ">
        <div className="h-full w-full">
          <img
            className=" absolute overflow-hidden w-full"
            src="../../../public/imgAgence.jpg"
            alt=""
          />
          <div className="relative  rounded-t-[50px] overflow-hidden">
            <div className="h-full pr-10 pl-10 rounded-t-[50px] w-full flex items-center justify-center ">
              <div className=" h-full w-full flex flex-col items-center gap-10 ">
                <div className=" pt-5 text-2xl font-[font2]">
                  <h3 id="underline" className="uppercase transition-all">
                    voir tous les project
                  </h3>
                </div>
                <div className=" mt-44 text-4xl font-[font2] ">
                  <h2>Opto-Réseau</h2>
                </div>
                <div className=" text-8xl font-[font1]">
                  <h1 id="underline2" className="">
                    On vous voit comme personne
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgenceSection5;
