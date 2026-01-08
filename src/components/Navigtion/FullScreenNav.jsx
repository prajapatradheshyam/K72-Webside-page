import React, { useContext, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { NavbarContext } from "../../context/NavContext";
import { Link } from "react-router-dom";

const FullScreenNav = () => {
  const menuMoveXRef = useRef(null);
  const menuMove1XRef = useRef(null);
  const menuMove2XRef = useRef(null);
  const menuMove3XRef = useRef(null);
  const fullNavLinkRef = useRef(null);
  const fullScreenRef = useRef(null);

  const [navOpen, setnavOpen] = useContext(NavbarContext);

  function Animation() {
    const tl = gsap.timeline();
    tl.to("#fullscreennav", {
      display: "block",
    });
    tl.to(".stairr", {
      delay: 0.2,
      height: "100%",
      stagger: {
        amount: -0.2,
      },
    });
    tl.to("#link", {
      opacity: 1,
      rotateX: 0,
      stagger: {
        amount: 0.3,
      },
    });
  }

  function AnimationReverse() {
    const tl = gsap.timeline();
    tl.to("#link", {
      opacity: 0,
      rotateX: 90,
      stagger: {
        amount: 0.3,
      },
    });

    tl.to(".stairr", {
      height: 0,
      stagger: {
        amount: -0.2,
      },
    });

    tl.to("#fullscreennav", {
      display: "none",
      delay: 1,
    });
  }

  useGSAP(
    function () {
      if (navOpen) {
        Animation();
      } else {
        AnimationReverse();
      }
    },
    [navOpen]
  );

  return (
    <div
      ref={fullScreenRef}
      id="fullscreennav"
      className=" h-screen  w-full z-50  text-white overflow-hidden absolute ">
      <div className="h-screen  w-full fixed ">
        <div className="h-full w-full flex ">
          <div className="stairr h-full w-1/6 bg-black"></div>
          <div className="stairr h-full w-1/6 bg-black"></div>
          <div className="stairr h-full w-1/6 bg-black"></div>
          <div className="stairr h-full w-1/6 bg-black"></div>
          <div className="stairr h-full w-1/6 bg-black"></div>
          <div className="stairr h-full w-1/6 bg-black"></div>
        </div>
      </div>

      <div ref={fullNavLinkRef} className="relative">
        <div id="link" className="flex p-4  justify-between ">
          <div>
            <img
              className="h-[3vw] w-[7.5vw] cursor-pointer ml-2.5 text-white"
              src="../../../public/k72.png"
              alt=""
            />
          </div>
          <div
            onClick={() => {
              setnavOpen(false);
            }}
            className=" h-32 w-32 relative cursor-pointer ">
            <div className=" h-44 w-0.5 -rotate-45  origin-top absolute   bg-[#ffffff]"></div>
            <div className=" h-44 w-0.5 rotate-45 right-0 origin-top absolute  bg-[#ffffff]"></div>
          </div>
        </div>

        <div className="main cursor-pointer text-2xl py-1">
          <Link id="name" to="./projects">
            <div
              id="link"
              onMouseEnter={function () {
                menuMoveXRef.current.style.height = "100%";
              }}
              onMouseLeave={() => {
                menuMoveXRef.current.style.height = "0%";
              }}
              className=" origin-top relative overflow-hidden border-t-[0.3px]  uppercase">
              <h1 className="font-[font2] text-center leading-[0.8] pt-3 text-[8vw]">
                Projects
              </h1>
              <div
                ref={menuMoveXRef}
                className=" h-0 overflow-hidden transition-all  bg-[#d3fd50]  text-black absolute top-0 flex uppercase">
                <div className="   moveX flex shrink-0 items-center font-[font2] ">
                  <h2 className="whitespace-nowrap font-[font2] text-center leading-[0.8] pt-3 text-[8vw] ">
                    Pour Tout Voir
                  </h2>
                  <img
                    className="h-[5.5vw] object-cover w-[15vw] rounded-full"
                    src="../../../public/m-img1.jpg"
                    alt=""
                  />
                  <h2 className="whitespace-nowrap font-[font2] text-center leading-[0.8] pt-3 text-[8vw] ">
                    Pour Tout Voir
                  </h2>
                  <img
                    className="h-[5.5vw] object-cover w-[15vw] rounded-full"
                    src="../../../public/m-img2.jpg"
                    alt=""
                  />
                </div>
                <div className=" moveX flex shrink-0 items-center font-[font2] ">
                  <h2 className="whitespace-nowrap font-[font2] text-center leading-[0.8] pt-3 text-[8vw] ">
                    Pour Tout Voir
                  </h2>
                  <img
                    className="h-[5.5vw] object-cover w-[15vw] rounded-full"
                    src="../../../public/m-img1.jpg"
                    alt=""
                  />
                  <h2 className="whitespace-nowrap font-[font2] text-center leading-[0.8] pt-3 text-[8vw] ">
                    Pour Tout Voir
                  </h2>
                  <img
                    className="h-[5.5vw] object-cover w-[15vw] rounded-full"
                    src="../../../public/m-img2.jpg"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </Link>
          <Link id="name" to="./agence">
            <div
              id="link"
              onMouseEnter={function () {
                menuMove1XRef.current.style.height = "100%";
              }}
              onMouseLeave={() => {
                menuMove1XRef.current.style.height = "0%";
              }}
              className="relative overflow-hidden border-t-[0.3px]  uppercase">
              <h1 className=" origin-top font-[font2] text-center leading-[0.8] pt-3 text-[8vw]">
                Agence
              </h1>
              <div
                ref={menuMove1XRef}
                className=" h-0 overflow-hidden transition-all  bg-[#d3fd50]  text-black absolute top-0 flex uppercase">
                <div className="   moveX flex shrink-0 items-center font-[font2] ">
                  <h2 className="whitespace-nowrap font-[font2] text-center leading-[0.8] pt-3 text-[8vw] ">
                    Pour Tout Voir
                  </h2>
                  <img
                    className="h-[5.5vw] object-cover w-[15vw] rounded-full"
                    src="../../../public/m-img1.jpg"
                    alt=""
                  />
                  <h2 className="whitespace-nowrap font-[font2] text-center leading-[0.8] pt-3 text-[8vw] ">
                    Pour Tout Voir
                  </h2>
                  <img
                    className="h-[5.5vw] object-cover w-[15vw] rounded-full"
                    src="../../../public/m-img2.jpg"
                    alt=""
                  />
                </div>
                <div className=" moveX flex shrink-0 items-center font-[font2] ">
                  <h2 className="whitespace-nowrap font-[font2] text-center leading-[0.8] pt-3 text-[8vw] ">
                    Pour Tout Voir
                  </h2>
                  <img
                    className="h-[5.5vw] object-cover w-[15vw] rounded-full"
                    src="../../../public/m-img1.jpg"
                    alt=""
                  />
                  <h2 className="whitespace-nowrap font-[font2] text-center leading-[0.8] pt-3 text-[8vw] ">
                    Pour Tout Voir
                  </h2>
                  <img
                    className="h-[5.5vw] object-cover w-[15vw] rounded-full"
                    src="../../../public/m-img2.jpg"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </Link>
          <div
            id="link"
            onMouseEnter={function () {
              menuMove2XRef.current.style.height = "100%";
            }}
            onMouseLeave={() => {
              menuMove2XRef.current.style.height = "0%";
            }}
            className="relative overflow-hidden border-t-[0.3px]  uppercase">
            <h1 className=" origin-top font-[font2] text-center leading-[0.8] pt-3 text-[8vw]">
              contact
            </h1>
            <div
              ref={menuMove2XRef}
              className=" h-0 overflow-hidden transition-all  bg-[#d3fd50]  text-black absolute top-0 flex uppercase">
              <div className="   moveX flex shrink-0 items-center font-[font2] ">
                <h2 className="whitespace-nowrap font-[font2] text-center leading-[0.8] pt-3 text-[8vw] ">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-[5.5vw] object-cover w-[15vw] rounded-full"
                  src="../../../public/m-img1.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-center leading-[0.8] pt-3 text-[8vw] ">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-[5.5vw] object-cover w-[15vw] rounded-full"
                  src="../../../public/m-img2.jpg"
                  alt=""
                />
              </div>
              <div className=" moveX flex shrink-0 items-center font-[font2] ">
                <h2 className="whitespace-nowrap font-[font2] text-center leading-[0.8] pt-3 text-[8vw] ">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-[5.5vw] object-cover w-[15vw] rounded-full"
                  src="../../../public/m-img1.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-center leading-[0.8] pt-3 text-[8vw] ">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-[5.5vw] object-cover w-[15vw] rounded-full"
                  src="../../../public/m-img2.jpg"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div
            id="link"
            onMouseEnter={function () {
              menuMove3XRef.current.style.height = "100%";
            }}
            onMouseLeave={() => {
              menuMove3XRef.current.style.height = "0%";
            }}
            className="relative overflow-hidden border-t-[0.3px] border-b-[0.3px]  uppercase">
            <h1 className=" origin-top font-[font2] text-center leading-[0.8] pt-3 text-[8vw]">
              blogue
            </h1>
            <div
              ref={menuMove3XRef}
              className=" h-0 overflow-hidden transition-all  bg-[#d3fd50]  text-black absolute top-0 flex uppercase">
              <div className="   moveX flex shrink-0 items-center font-[font2] ">
                <h2 className="whitespace-nowrap font-[font2] text-center leading-[0.8] pt-3 text-[8vw] ">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-[5.5vw] object-cover w-[15vw] rounded-full"
                  src="../../../public/m-img1.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-center leading-[0.8] pt-3 text-[8vw] ">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-[5.5vw] object-cover w-[15vw] rounded-full"
                  src="../../../public/m-img2.jpg"
                  alt=""
                />
              </div>
              <div className=" moveX flex shrink-0 items-center font-[font2] ">
                <h2 className="whitespace-nowrap font-[font2] text-center leading-[0.8] pt-3 text-[8vw] ">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-[5.5vw] object-cover w-[15vw] rounded-full"
                  src="../../../public/m-img1.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-center leading-[0.8] pt-3 text-[8vw] ">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-[5.5vw] object-cover w-[15vw] rounded-full"
                  src="../../../public/m-img2.jpg"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FullScreenNav;
