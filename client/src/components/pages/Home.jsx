import React from "react";
import { motion } from "framer-motion";
import bg from "../pages/images/hero-bg.jpg";
import girl from "../pages/images/7358602-removebg-preview.png";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Link } from "react-scroll";
import Contact from "./Contact";

const Home = () => {

  
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <img
        src={bg}
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        alt="background"
      />
      {/* Dark overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/60 z-0"></div>

      {/* Floating Gradient Circles */}
      <div className="absolute top-[-100px] left-[-100px] w-80 h-80 rounded-full bg-gradient-to-r from-amber-400 to-pink-500 opacity-20 animate-bounce-slow"></div>
      <div className="absolute bottom-[-120px] right-[-80px] w-96 h-96 rounded-full bg-gradient-to-r from-purple-500 to-pink-400 opacity-20 animate-bounce-slow delay-2000"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col md:flex-row justify-center items-center h-full px-6 md:px-20">
        {/* Left: Text */}
        <motion.div
          className="flex-1 flex flex-col justify-center items-start text-left md:ml-12"
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="text-3xl  mt-15 sm:text-4xl text-amber-300 mb-2"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Hello, I'm
          </motion.div>
          <motion.div
            className="text-6xl sm:text-8xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 mb-2"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Shifa Khan
          </motion.div>
          <motion.div
            className="text-2xl sm:text-4xl text-gray-300 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            MERN Stack Developer
          </motion.div>

          <motion.button
         
            className="bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 text-black font-semibold px-8 py-3 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl transition-transform transition-all"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.9, type: "spring" }}
          >
           <Link to="contact" smooth={true} duration={500} className="w-full h-full block">
            Get in Touch &gt;
          </Link>
          </motion.button>

          {/* Social Links */}
          <motion.div
            className="flex gap-6 mt-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1 }}
          >
            <a
              href="https://www.linkedin.com/in/shifa-khan-450b50271/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white hover:text-amber-400 transition"
            >
              <FaLinkedin size={24} /> LinkedIn
            </a>
            <a
              href="https://github.com/Shifak2005"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white hover:text-pink-400 transition"
            >
              <FaGithub size={24} /> GitHub
            </a>
            <a
              href="mailto:sheikhshifa748@email.com"
              className="flex items-center gap-2 text-white hover:text-purple-400 transition"
            >
              <MdEmail size={24} /> Email
            </a>
          </motion.div>
        </motion.div>

        {/* Right: Image */}
        <motion.div
          className="flex-1 flex justify-center items-end mt-10 md:mt-0"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <motion.img
            src={girl}
            alt="Shifa"
            className="max-h-[500px] md:max-h-[600px] object-contain"
            animate={{ y: [0, -20, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
