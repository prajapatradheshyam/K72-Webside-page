import React from "react";
import ProjectsCard from "../components/Projects/ProjectsCard";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import ProjectBottom from "../components/Projects/ProjectBottom";

const Projects = () => {
  const ProjectCardArr = [
    {
      img1: "../../public/m-img1.jpg",
      img2: "../../public/m-img2.jpg",
    },
    {
      img1: "../../public/p-img-1.jpg",
      img2: "../../public/p-img-2.jpg",
    },
    {
      img1: "../../public/p-img-3.jpg",
      img2: "../../public/p-img-4.png",
    },
    {
      img1: "../../public/p-img-5.jpg",
      img2: "../../public/p-img-6.jpg",
    },
    {
      img1: "../../public/p-img-7.jpg",
      img2: "../../public/p-img-8.jpg",
    },
    {
      img1: "../../public/p-img-9.jpg",
      img2: "../../public/p-img-10.jpg",
    },
    {
      img1: "../../public/p-img-11.jpg",
      img2: "../../public/p-img-12.jpg",
    },
  ];

  gsap.registerPlugin(ScrollTrigger);

  useGSAP(function () {
    gsap.from(".hero", {
      height: 0,
      stagger: {
        amount: 0.5,
      },
      scrollTrigger: {
        trigger: ".main",
        start: "top 200%",
        end: "top -600%",
        scrub: true,
      },
    });
  });

  return (
    <div>
      <div className="p-2 ">
        <div className=" pt-[45vh]">
          <h2 className="font-[font2] text-[11.5vw] uppercase">Projects</h2>
        </div>
        <div className="main -mt-18">
          {ProjectCardArr.map(function (el, idx) {
            return (
              <div key={idx} className="hero w-full gap-3 flex h-[60vh] mb-3  ">
                <ProjectsCard img1={el.img1} img2={el.img2} />;
              </div>
            );
          })}
          ;
        </div>
      </div>
      <div className=" h-[70vh] w-full -mt-10 -mr-5 bg-black text-white">
        <ProjectBottom />
      </div>
    </div>
  );
};

export default Projects;
