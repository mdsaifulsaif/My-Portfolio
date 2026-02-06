import React, { useEffect, useRef } from "react";
import {
  FaHandPaper,
  FaDownload,
  FaLinkedin,
  FaGithub,
  FaDribbble,
} from "react-icons/fa";
import {
  SiReact,
  SiExpress,
  SiMongodb,
  SiJavascript,
  SiNodedotjs,
} from "react-icons/si";
import { gsap } from "gsap";
import profileImage from "../assets/Images/Md.Saiful pSaif.png";
import MarqueeBar from "./MarqueeBar";
import { Link } from "react-router";
import Experience from "./experiences";

const Hero = () => {
  const glowRef = useRef(null);

  // Icon refs
  const reactIcon = useRef(null);
  const expressIcon = useRef(null);
  const mongoIcon = useRef(null);
  const jsIcon = useRef(null);
  const nodeIcon = useRef(null);

  useEffect(() => {
    // Background glow rotation
    gsap.to(glowRef.current, {
      rotate: 360,
      duration: 30,
      repeat: -1,
      ease: "linear",
    });

    // Icon rotation + floating animation
    const icons = [
      reactIcon.current,
      expressIcon.current,
      mongoIcon.current,
      jsIcon.current,
      nodeIcon.current,
    ];

    icons.forEach((icon, i) => {
      // Floating effect
      gsap.to(icon, {
        y: -10,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "easeInOut",
        delay: i * 0.2,
      });

      // Slow rotation
      gsap.to(icon, {
        rotate: 360,
        duration: 8 + i * 2,
        repeat: -1,
        ease: "linear",
      });
    });
  }, []);

  return (
    <div className="bg-neutral-900 rounded-b-3xl">
      <div className="md:w-6xl mx-auto min-h-[90vh] relative ">
        {/* left content  */}
        <div className="md:w-2/3 absolute left-0 top-25 md:top-1/2  md:-translate-y-1/2 ">
          <span className="px-3 py-2 text-white bg-gray-700 rounded-3xl">
            Download Resume
          </span>
          <h1 className="text-2xl text-white dark:text-gray-800 md:text-5xl font-bold leading-tight">
            Hello Mate
            <br />
            I’m <span className="text-white">Saiful Saif</span>
            <br />a{" "}
            <span className="text-white dark:text-gray-800">Web Developer</span>
          </h1>
        </div>
        {/* right content  */}
        <div className="md:w-1/6 absolute right-0 top-50 md:top-1/2  md:-translate-y-1/2 ">
          <p className="text-white">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sapiente,
            aliquam quisquam obcaecati dicta vitae illo recusandae pariatur nemo
            quis reiciendis consequuntur, quia, possimus incidunt. Tenetur
            doloribus quasi eligendi ad cupiditate.
          </p>
        </div>
        {/* center images  */}
        <img
          src={profileImage}
          alt="Saiful Saif"
          className=" absolute border border-red-600 bottom-0 left-1/2 -translate-x-1/2  z-20 w-full md:w-[530px] h-auto rounded-xl"
        />
        {/* center shadow  */}
        <div className=" shadow-2xl blur-3xl  opacity-30 rounded-full  shadow-amber-300 absolute left-1/2 -translate-x-1/2 bottom-0  w-[30vw] h-[30vw] bg-[#7127ae] "></div>
        <div className=" absolute left-0 bottom-0 w-full z-100 backdrop-blur-[3px] py-3 border-t-1 border-gray-600 ">
          <div className="grid grid-cols-4 md:grid-cols-4">
            <div>
              <div className="text-white">
                <span className="text-2xl font-bold">.6</span>
                <p className="font-semibold text-sm">Years Experience</p>
              </div>
            </div>
            <div className="text-white">
              <span className="text-2xl font-bold">96%</span>
              <p className="font-semibold text-sm">Success Rate</p>
            </div>
            <div className="text-white">
              <span className="text-2xl font-bold">50%</span>
              <p className="font-semibold text-sm">Tasks Complete</p>
            </div>
            <div className="text-white ">
              <span className="text-2xl font-bold">7</span>
              <p className="font-semibold text-sm">Project Complete</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
