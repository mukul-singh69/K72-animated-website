import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import React, { useRef } from "react";

const Agence = () => {
  gsap.registerPlugin(ScrollTrigger);

  const imgDivRef = useRef(null);
  const imgRef = useRef(null);
  const imgArray = [
    "https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg",
    " https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg",
    " https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg",
    " https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg ",
    " https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg ",
    " https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg ",
    " https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg ",
    " https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg ",
    " https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg ",
    " https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg ",
    " https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg ",
    " https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg ",
    " https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg ",
    " https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg ",
    " https://k72.ca/uploads/teamMembers/blank-640x960.jpg ",
    " https://k72.ca/uploads/teamMembers/MEL_640X960-640x960.jpg ",
  ];

  useGSAP(function () {
    gsap.to(imgDivRef.current, {
      scrollTrigger: {
        trigger: imgDivRef.current,
        start: "top 24%",
        end: "top -170%",
        pin: true,
        pinSpacing:true,
        pinReparent:true,
        pinType:"transform",
        scrub:1,
        anticipatePin:1,
        invalidateOnRefresh:true,
        onUpdate: (data) => {
          const ImgIndex = Math.floor(data.progress * imgArray.length);
          imgRef.current.src=imgArray[ImgIndex]
          
        },
      },
    });
  });
  return (
    <div>
      <div className="section1 text-white py-1">
        <div
          ref={imgDivRef}
          className=" absolute h-[20vw] w-[15vw] overflow-hidden top-48 left-[30%]  rounded-3xl "
        >
          <img
            ref={imgRef}
            className="h-full w-full object-cover"
            src="https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg"
            alt="#"
          />
        </div>
        <div className="relative">
          <div className="mt-[55vh]">
            <h1 className="text-[20vw] font-[font2] leading-[17vw] text-center ">
              SEVEN7Y
              <br />
              TWO
            </h1>
          </div>
          <div className="font-[font2] pl-[40%] pr-3 tracking-tight">
            <p className="text-6xl  ">
              {" "}
              &emsp;&emsp;&emsp;&emsp;&emsp;We're inquisitive and open-minded,
              and we make sure creativity crowds out ego from every corner. A
              brand is a living thing, with values, a personality and a story.
              If we ignore that, we can achieve short-term success, but not
              influence that goes the distance. We bring that perspective to
              every brand story we help tell.
            </p>
          </div>
        </div>
      </div>
      {/* <div className="section2">
        <div className=" h-[20vw] w-[15vw] absolute overflow-hidden top-[24%] left-[30%] bg-amber-900 rounded-3xl ">
          <img
            className="h-full w-full object-cover"
            src="https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg"
            alt="Hero"
          />
        </div>
        <div className="relative">
          <div className="mt-[55vh]">
            <h1 className="text-[20vw] font-[font2] leading-[17vw] text-center ">
              SEVEN7Y
              <br />
              TWO
            </h1>
          </div>
          <div className="font-[font2] pl-[40%] pr-3 tracking-tight">
            <p className="text-6xl  ">
              {" "}
              &emsp;&emsp;&emsp;&emsp;&emsp;We're inquisitive and open-minded,
              and we make sure creativity crowds out ego from every corner. A
              brand is a living thing, with values, a personality and a story.
              If we ignore that, we can achieve short-term success, but not
              influence that goes the distance. We bring that perspective to
              every brand story we help tell.
            </p>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default Agence;
