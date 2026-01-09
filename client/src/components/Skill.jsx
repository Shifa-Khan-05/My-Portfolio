import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaJava, FaHtml5, FaCss3Alt, FaBootstrap } from "react-icons/fa";
import { SiMongodb, SiTailwindcss, SiJavascript, SiMysql } from "react-icons/si";

const skills = [
  { name: "React", icon: <FaReact className="text-blue-400 text-3xl" />, level: 80 },
  { name: "MongoDB", icon: <SiMongodb className="text-green-500 text-3xl" />, level: 50 },
  { name: "Java", icon: <FaJava className="text-red-500 text-3xl" />, level: 85 },
  { name: "HTML", icon: <FaHtml5 className="text-orange-500 text-3xl" />, level: 95 },
  { name: "CSS", icon: <FaCss3Alt className="text-blue-500 text-3xl" />, level: 100 },
  { name: "Bootstrap", icon: <FaBootstrap className="text-purple-500 text-3xl" />, level: 70 },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400 text-3xl" />, level: 90 },
  { name: "JavaScript", icon: <SiJavascript className="text-yellow-400 text-3xl" />, level: 80 },
  { name: "DBMS", icon: <SiMysql className="text-blue-600 text-3xl" />, level: 75 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const Skills = () => {
  return (
    <div className="relative w-full min-h-screen bg-[#090d15] text-white px-6 py-12 overflow-hidden">
      {/* Heading */}
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center mb-10 bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        Skills
      </motion.h2>

      {/* Skills Grid */}
      <motion.div
        className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
      >
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="relative bg-[#1e293b] p-4 rounded-lg shadow-md hover:shadow-2xl transition-all flex flex-col cursor-pointer overflow-hidden border border-transparent hover:border-amber-400"
            variants={cardVariants}
            whileHover={{ scale: 1.03 }}
          >
            {/* Gradient hover overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 opacity-10 blur-xl"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 0.15 }}
              transition={{ duration: 0.3 }}
            />

            {/* Skill Info */}
            <div className="flex items-center gap-2 mb-2 relative z-10">
              {skill.icon}
              <h3 className="text-md md:text-lg font-semibold">{skill.name}</h3>
              <span className="ml-auto text-amber-300 font-medium text-sm">{skill.level}%</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden relative z-10">
              <motion.div
                className="h-2 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500"
                initial={{ width: 0 }}
                animate={{ width: `${skill.level}%` }}
                transition={{ duration: 1, delay: index * 0.15 }}
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Skills;
