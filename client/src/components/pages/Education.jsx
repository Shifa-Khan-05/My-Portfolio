import React from "react";
import { motion } from "framer-motion";
import educationImg from "../pages/images/7358653-removebg-preview.png";

const universities = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    branch: "Computer Science and Engineering",
    school: "Rajiv Gandhi Proudyogiki Vishwavidyalaya",
    year: "2022 - Present",
    CGPA: "8.5 (upto 6th semester)",
  },
  {
    degree: "Higher Secondary (12th)",
    school: "Sri Aurobindo English Hr Sec School Panna (M.P)",
    year: "2021 - 2022",
    Percentage: "92.89%",
  },
  {
    degree: "High School (10th)",
    school: "Sri Aurobindo English Hr Sec School Panna (M.P)",
    year: "2019 - 2020",
    Percentage: "95.33%",
  },
];

const Education = () => {
  return (
    <div className="relative w-full min-h-screen bg-[#090d15] text-white px-4 md:px-10 py-10 overflow-hidden">
      {/* Floating Gradient Circles */}
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 opacity-20 animate-bounce-slow"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 opacity-20 animate-bounce-slow delay-2000"></div>

      {/* Section Heading */}
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center mb-8 bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 leading-tight sm:leading-snug"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Learning Milestones
      </motion.h2>

      {/* Main Grid */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-center relative z-10">
        {/* Left Side Image */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <motion.img
            src={educationImg}
            alt="Education Illustration"
            className="w-full max-w-[420px] md:max-w-[480px] lg:max-w-[500px] object-contain drop-shadow-xl hover:scale-105 transition-transform"
            animate={{ y: [0, -15, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Education Timeline */}
        <div className="flex flex-col gap-6 relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-[3px] bg-amber-400 hidden md:block"></div>

          {universities.map((edu, index) => (
            <motion.div
              key={index}
              className="relative md:pl-12 bg-[#1e293b] p-4 rounded-xl shadow-lg hover:shadow-amber-400 hover:scale-[1.03] transition-all border border-transparent hover:border-amber-400 cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Timeline dot */}
              <span className="hidden md:block absolute left-0 top-5 w-4 h-4 rounded-full bg-amber-400 border-2 border-white shadow animate-pulse"></span>

              {/* Degree and Branch */}
              <h3 className="text-lg md:text-xl font-semibold text-amber-300">
                {edu.degree}
              </h3>
              {edu.branch && (
                <p className="text-amber-200 text-sm mt-1">{edu.branch}</p>
              )}

              {/* School Name */}
              <p className="text-gray-300 mt-2 text-sm">{edu.school}</p>

              {/* Year */}
              <p className="text-gray-400 italic text-xs mt-1">{edu.year}</p>

              {/* CGPA / Percentage */}
              {edu.CGPA && (
                <p className="text-amber-300 font-medium mt-2 text-sm">
                  CGPA: {edu.CGPA}
                </p>
              )}
              {edu.Percentage && (
                <p className="text-amber-300 font-medium mt-2 text-sm">
                  Percentage: {edu.Percentage}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Education;
