import { Link } from "react-router";
import profileImage from "../assets/Images/Md.Saiful Saif1.png";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const aboutData = {
  title: "About Me",
  description1:
    "Hello! I'm a passionate web developer specializing in modern, responsive web applications. I enjoy turning complex problems into simple, beautiful, and intuitive designs.",
  description2:
    "I love collaborating with teams and bringing innovative ideas to life through code. I'm always eager to learn new technologies and improve my skills.",
};

const AboutMe = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, //
      once: false, //
    });
  }, []);
  return (
    <div className="md:w-6xl mx-auto text-white  md:pl-15 px-5 md:pr-10">
      <div className="mt-16 mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Image with gradient border */}
        <div data-aos="fade-up" className="relative w-64 h-80">
          <h1 className="text-gray-800 text-4xl font-bold">
            Crafting <br /> Digital Solutions <br /> with <br /> the MERN Stack
          </h1>
        </div>

        {/* Text Content */}
        <div data-aos="fade-up" className="flex-1 ">
          <h2 className="text-xl mb-7 text-gray-800 font-semibold">
            A passionate developer focused on turning complex problems into
            elegant, high-performance web applications.
          </h2>

          <p className="text-gray-800">
            Specializing in MongoDB, Express.js, React, and Node.js, I bridge
            the gap between robust backend architecture and intuitive frontend
            design. I thrive in fast-paced environments, constantly adapting to
            new technologies to ensure every project is built with the latest
            industry best practices. Let’s build something that makes an impact.
          </p>

          <div className="flex gap-4">
            <Link
              to="/contact"
              href="#contact"
              className=" bg-indigo-700  flex items-center justify-center  rounded-3xl  transition"
            >
              Hire Me
            </Link>

            <a
              href="https://drive.google.com/uc?export=download&id=1dmy01lxDJb3fSOuqVt8Ia1dpGducPZGO"
              download
              className="border border-white px-6 py-2 rounded hover:bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 z-0 transition hover:text-white"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
