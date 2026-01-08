import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import AgenceSection2 from "../components/Agence/AgenceSection2";
import AgenceSection3 from "../components/Agence/AgenceSection3";
import AgenceSection4 from "../components/Agence/AgenceSection4";
import AgenceSection5 from "../components/Agence/AgenceSection5";
import AgenceSection6 from "../components/Agence/AgenceSection6";

const Agence = () => {
  gsap.registerPlugin(ScrollTrigger);
  const imgDivRef = useRef(null);
  const imgRef = useRef(null);

  const imgArray = [
    "../../public/its me.png",
    "../../public/img5.jpg",
    "../../public/img2.jpg",
    "../../public/img3.jpg",
    "../../public/img4.jpg",
    "../../public/img1.jpg",
    "../../public/img6.jpg",
    "../../public/img7.jpg",
    "../../public/img8.jpg",
  ];

  const BottomTextarr = [
    {
      data1: "Directeur principal",
      data2: "Carl Godbout",
    },
    {
      data1: "Conceptrice-rédactrice",
      data2: "Camille Brière",
    },
    {
      data1: "Conseillère principale",
      data2: "téphanie Brunelle",
    },
    {
      data1: "VPP et directeur général",
      data2: "Pierre-Luc Paiement",
    },
    {
      data1: "Directrice artistique",
      data2: "Mélanie Laviolette",
    },
    {
      data1: "Directrice de la stratégie",
      data2: "Michèle Riendeau",
    },
    {
      data1: "Directrice conseil",
      data2: "Meggie Lavoie",
    },
    {
      data1: "Stratège",
      data2: "Béatrice Roussin",
    },
    {
      data1: "Conseillère",
      data2: "Lou Gravel-Jean",
    },
    {
      data1: "Planificateur stratégique principal",
      data2: "Olivier Roeyaerts",
    },
    {
      data1: "Conseillère",
      data2: "Hélène Conti",
    },
    {
      data1: "Conseillère principale",
      data2: "Véronique Demers",
    },
    {
      data1: "Opérations et développement des affaires",
      data2: "Maëlle Jacot-Descombes",
    },
    {
      data1: "Directrice principale",
      data2: "Isabelle Beauchemin",
    },
    {
      data1: "Directeur artistique",
      data2: "Olivier Duclos",
    },
    {
      data1: "Directeur de création adjoint",
      data2: "Joël Letarte",
    },
    {
      data1: "Directrice de création",
      data2: "Chantal Gobeil",
    },
    {
      data1: "Directeur de création adjoint",
      data2: "Sébastien Roy",
    },
  ];

  useGSAP(function () {
    gsap.to(imgDivRef.current, {
      scrollTrigger: {
        trigger: imgDivRef.current,
        start: "top 22.6%",
        end: "top -150%",
        scrub: true,
        pin: true,
        onUpdate: function (elem) {
          let imgIndex;
          if (elem.progress < 1) {
            imgIndex = Math.floor(elem.progress * imgArray.length);
          } else {
            imgIndex = imgArray.length - 1;
          }
          imgRef.current.src = imgArray[imgIndex];
        },
      },
    });
  });

  return (
    <div>
      <div className="section1 cursor-default">
        <div
          ref={imgDivRef}
          className="absolute overflow-hidden h-[20vw] rounded-4xl w-[15vw] top-[11vw] left-[30vw] ">
          <img
            ref={imgRef}
            className="h-full w-full object-cover"
            src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7"
            alt=""
          />
        </div>
        <div className=" relative font-[font2]">
          <div className="mt-[55vh]">
            <h1 className="text-[20vw] text-center uppercase text-[#111] leading-[17vw]">
              Soixan7e Douze
            </h1>
          </div>
          <div className="pl-[40%] mt-20">
            <p className="text-6xl ">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              Notre curiosité nourrit notre créativité. On reste humbles et on
              dit non aux gros egos, même le vôtre. Une marque est vivante. Elle
              a des valeurs, une personnalité, une histoire. Si on oublie ça, on
              peut faire de bons chiffres à court terme, mais on la tue à long
              terme. C'est pour ça qu'on s'engage à donner de la perspective,
              pour bâtir des marques influentes.
            </p>
          </div>
        </div>
      </div>

      <div className="section2 h-screen">
        <AgenceSection2 />
      </div>

      <div className=" absolute top-[310%] bg-black h-90 mt-50 -mb-48 w-full rounded-2xl"></div>

      <div className="section3  h-screen w-full  ">
        <AgenceSection3 />
      </div>

      <div className="section4 pt-50  bg-black text-white h-[200vh] w-full ">
        <div>
          {BottomTextarr.map(function (el) {
            return <AgenceSection4 data1={el.data1} data2={el.data2} />;
          })}
        </div>
      </div>

      <div className="section5 overflow-hidden  relative -mt-20 rounded-t-[60px] bg-black text-white h-screen w-full ">
        <AgenceSection5 />
      </div>

      <div className="section6  h-[70vh] w-full bg-black text-white">
        <AgenceSection6 />
      </div>
    </div>
  );
};

export default Agence;
