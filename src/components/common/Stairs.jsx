import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useLocation } from "react-router-dom";

const Stairs = (props) => {
  const stairParentRef = useRef();
  const pageRef = useRef(null);
  const currentPath = useLocation().pathname;
  console.log(currentPath);

  useGSAP(
    function () {
      const tl = gsap.timeline();
      tl.to(stairParentRef.current, {
        display: "block",
      });
      tl.from(".stairs", {
        height: 0,
        stagger: {
          amount: -0.25, // Stairs will animated from the right side.
        },
      });
      tl.to(".stairs", {
        y: "100%",
        stagger: {
          amount: -0.25,
        },
      });
      tl.to(stairParentRef.current, {
        display: "none",
      });
      tl.to(".stairs", {
        y: "0",
      });
      gsap.from(pageRef.current,{
        opacity:0,
        delay:1.3,
        scale:1.2
        // ease:'power2.out',
      })
    },
    [currentPath]
  );

  return (
    <div>
      <div ref={stairParentRef} className="h-full w-full fixed z-10 top-0">
        <div className="h-screen w-screen flex ">
          <div className="stairs h-full w-[20%] bg-black"></div>
          <div className="stairs h-full w-[20%] bg-black"></div>
          <div className="stairs h-full w-[20%] bg-black"></div>
          <div className="stairs h-full w-[20%] bg-black"></div>
          <div className="stairs h-full w-[20%] bg-black"></div>
        </div>
      </div>
      <div ref={pageRef}>{props.children}</div>
    </div>
  );
};

export default Stairs;
