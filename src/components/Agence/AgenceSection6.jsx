import React from "react";

const AgenceSection6 = () => {
  return (
    <div className=" h-full w-full flex flex-col justify-between">
      <div className="uppercase flex justify-between p-5">
        <div className="uppercase font-[font2] text-[5vw] flex gap-3 ">
          <h4 className="border-2 rounded-[46px] hover:text-[#d3fd50] transition-all  leading-14 px-5 pt-4">
            fb
          </h4>
          <h4 className="border-2 rounded-[46px] hover:text-[#d3fd50] transition-all  leading-14 px-5 pt-4">
            ig
          </h4>
          <h4 className="border-2 rounded-[46px] hover:text-[#d3fd50] transition-all leading-14 px-5 pt-4">
            in
          </h4>
          <h4 className="border-2 rounded-[46px] hover:text-[#d3fd50] transition-all  leading-14 px-5 pt-4">
            be
          </h4>
        </div>
        <div>
          <h4 className="font-[font2] text-[5vw] hover:text-[#d3fd50] transition-all  border-2 rounded-[50px] leading-14 px-12 pt-5">
            contact
          </h4>
        </div>
      </div>
      <div className=" font-[font1] pb-4 uppercase items-center flex justify-between">
        <div className="flex gap-10  items-center px-5">
          <h6 className="text-2xl ">MONTREAL_12:00:00</h6>
          <h6 className="text-[1vw] hover:text-[#d3fd50] ">
            Politique de confidentialité
          </h6>
          <h6 className="text-[1vw] hover:text-[#d3fd50] ">
            Avis de confidentialité
          </h6>
          <h6 className="text-[1vw] hover:text-[#d3fd50] ">Rapport éthique</h6>
          <h6 className="text-[1vw] hover:text-[#d3fd50] ">
            options de consentement
          </h6>
        </div>
        <button className="text-[1.5vw] hover:text-[#d3fd50]  uppercase px-2">
          retour en haut
        </button>
      </div>
    </div>
  );
};

export default AgenceSection6;
