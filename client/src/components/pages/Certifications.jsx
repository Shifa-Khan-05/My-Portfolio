import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import wiproLogo from "./images/wipro.svg";
import {
  FaAws,
  FaMicrosoft,
  FaCloud,
  FaQuestionCircle,
  FaTimes,
  FaBuilding,
  FaEye,
} from "react-icons/fa";

const certifications = [
  {
    title: "Microsoft Azure Fundamentals",
    issuer: "Microsoft",
    date: "March 2024",
    icon: <FaMicrosoft className="text-blue-400 text-4xl" />,
    file: "/certificates/azure.pdf",
  },
  {
    title: "AWS Academy – Cloud Foundations",
    issuer: "Amazon Web Services",
    date: "January 2024",
    icon: <FaAws className="text-yellow-400 text-4xl" />,
    file: "/certificates/aws.pdf",
  },
  {
    title: "SAP – Getting Started With Web Development",
    issuer: "SAP",
    date: "November 2023",
    icon: <FaCloud className="text-blue-500 text-4xl" />,
    file: "/certificates/sap.pdf",
  },
  {
    title: "Wipro – Java Full Stack Developer",
    issuer: "Wipro",
    date: "April 2024",
    icon: <img src={wiproLogo} alt="Wipro" className="w-10 h-10" />,
    file: "/certificates/wipro.pdf",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Certifications = () => {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <div className="relative min-h-screen bg-[#090d15] text-white px-4 sm:px-8 py-16">
      {/* Heading */}
      <motion.h2
        className="text-4xl sm:text-5xl font-bold text-center mb-14 bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Certifications
      </motion.h2>

      {/* Cards */}
      <motion.div
        className="max-w-6xl mx-auto flex flex-col gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            onClick={() => setActiveCert(cert)}
            className="relative md:pl-16 bg-[#1e293b] p-6 rounded-xl flex items-center gap-6 cursor-pointer hover:scale-[1.03] transition border border-transparent hover:border-amber-400 shadow-lg"
          >
            {/* Timeline Dot */}
            <span className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 animate-pulse" />

            {/* Icon */}
            <div>{cert.icon}</div>

            {/* Text */}
            <div className="flex-1">
              <h3 className="text-lg sm:text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500">
                {cert.title}
              </h3>
              <p className="text-gray-400 text-sm">{cert.issuer}</p>
              <p className="text-gray-300 text-sm italic">
                Issued: {cert.date}
              </p>
            </div>

            {/* View Icon */}
            <div className="bg-gray-700/50 p-3 rounded-full hover:bg-gray-600 transition">
              <FaEye className="text-amber-400 text-xl" />
            </div>
          </motion.div>
        ))}

        {/* Coming Soon */}
        <motion.div
          variants={cardVariants}
          className="bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 p-6 rounded-xl flex justify-center items-center gap-4 shadow-xl"
        >
          <FaQuestionCircle className="text-white text-4xl animate-pulse" />
          <h3 className="text-lg sm:text-xl font-semibold">
            More Certifications Coming Soon...
          </h3>
        </motion.div>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
          >
            <motion.div
              className="relative bg-[#0f172a] rounded-xl w-full max-w-4xl p-4"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                onClick={() => setActiveCert(null)}
                className="absolute top-3 right-3 text-white hover:text-red-400"
              >
                <FaTimes size={20} />
              </button>

              {/* Title */}
              <h3 className="text-xl font-semibold text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500">
                {activeCert.title}
              </h3>

              {/* Preview */}
              {activeCert.file.endsWith(".pdf") ? (
                <iframe
                  src={activeCert.file}
                  className="w-full h-[70vh] rounded-lg"
                  title={activeCert.title}
                />
              ) : (
                <img
                  src={activeCert.file}
                  alt={activeCert.title}
                  className="w-full max-h-[70vh] object-contain rounded-lg"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Certifications;
