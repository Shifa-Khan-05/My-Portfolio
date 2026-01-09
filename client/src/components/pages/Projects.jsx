import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaQuestionCircle } from "react-icons/fa";

const projects = [
  {
    title: "ChatApp",
    description:
      "A real-time chat application built with React, Node.js, and WebSocket.",
    tech: ["React", "Node.js", "Socket.IO", "Tailwind CSS"],
    github: "#",
    demo: "#",
  },
  {
    title: "Portfolio Website",
    description: "Personal portfolio showcasing my skills, projects, and resume.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    github: "#",
    demo: "#",
  },
  {
    title: "Feane - Food ordering landing page",
    description: "Designed the frontend and UI for food ordering website.",
    tech: ["HTML", "CSS"],
    github: "https://github.com/Shifak2005/FeaneProject.git",
    demo: "https://shifak2005.github.io/FeaneProject/",
  },
  {
    title: "Calculator",
    description: "Responsive calculator for basic arithmetic operations.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Shifak2005/Calculator.git",
    demo: "https://shifak2005.github.io/Calculator/",
  },
  {
    title: "Amazon Clone",
    description: "An online store with cart, product filters, and UI.",
    tech: ["HTML", "CSS"],
    github: "#",
    demo: "#",
  },
];

const Projects = () => {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((prev) => (prev === 0 ? projects.length - 1 : prev - 1));

  const next = () =>
    setCurrent((prev) => (prev === projects.length - 1 ? 0 : prev + 1));

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  return (
    <div className="relative w-full min-h-screen bg-[#090d15] text-white px-4 sm:px-6 md:px-8 py-16 flex flex-col items-center">
      {/* Section Heading */}
      <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-10 text-center bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 leading-tight">
        Projects
      </h2>

      {/* Carousel Wrapper */}
      <div className="relative w-full max-w-6xl flex items-center justify-center mb-16">
        {/* Left Button */}
        <button
          onClick={prev}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 px-3 sm:px-4 py-2 bg-amber-400 text-black rounded-full hover:bg-amber-500 transition text-lg sm:text-xl"
        >
          {"<"}
        </button>

        {/* Carousel */}
        <div className="flex overflow-hidden w-full justify-center relative h-[420px] sm:h-96">
          {projects.map((project, index) => {
            const isCenter = index === current;
            const isLeft =
              index === (current - 1 + projects.length) % projects.length;
            const isRight = index === (current + 1) % projects.length;

            return (
              <motion.div
                key={index}
                className="absolute cursor-pointer"
                animate={{
                  x: isCenter ? 0 : isLeft ? -320 : isRight ? 320 : 1000,
                  y: 0,
                  scale: isCenter ? 1 : 0.9,
                  opacity: isCenter || isLeft || isRight ? 1 : 0,
                  zIndex: isCenter ? 10 : 5,
                }}
                transition={{ duration: 0.5 }}
                whileHover={{
                  scale: isCenter ? 1.03 : 0.92,
                  boxShadow: isCenter
                    ? "0px 8px 15px rgba(255, 165, 0, 0.3)"
                    : "0px 4px 8px rgba(0,0,0,0.2)",
                }}
              >
                <div className="bg-[#1e293b] p-6 sm:p-8 rounded-xl w-72 sm:w-80 md:w-96 border border-amber-400 flex flex-col h-full mx-auto">
                  <h3 className="text-2xl sm:text-3xl font-bold text-amber-300 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-sm sm:text-base mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs sm:text-sm bg-gradient-to-r from-amber-400 to-pink-500 text-black rounded-full font-semibold shadow-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-2 rounded-md border border-amber-400 hover:bg-amber-400 hover:text-black transition font-medium text-sm"
                    >
                      <FaGithub /> Code
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-2 rounded-md border border-pink-500 hover:bg-pink-500 hover:text-black transition font-medium text-sm"
                    >
                      <FaExternalLinkAlt /> Live
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right Button */}
        <button
          onClick={next}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 px-3 sm:px-4 py-2 bg-pink-500 text-black rounded-full hover:bg-pink-600 transition text-lg sm:text-xl"
        >
          {">"}
        </button>
      </div>

      {/* Upcoming Projects */}
      <motion.div
        className="w-full max-w-lg text-center bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 p-6 rounded-xl shadow-2xl flex flex-col sm:flex-row items-center gap-4 sm:gap-6 justify-center cursor-default hover:scale-105 transition-all"
        variants={cardVariants}
      >
        <FaQuestionCircle className="text-white text-3xl sm:text-4xl animate-pulse" />
        <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white">
          More Projects are Coming Soon...
        </h3>
      </motion.div>
    </div>
  );
};

export default Projects;
