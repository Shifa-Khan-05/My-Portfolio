
import profile from "../pages/images/ShifaKhanProfile.jpg"
import { motion } from "framer-motion";

const About = () => {
  return (
    <div
      id="about"
      className="relative bg-[#090d15] text-white py-16 px-6 md:px-20 min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Floating Gradient Circles */}
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 opacity-20 animate-bounce-slow"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 opacity-20 animate-bounce-slow delay-2000"></div>

      {/* Heading */}
      <div className="text-center mb-12 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500">
          About Me
        </h2>
      </div>

      {/* Main Content */}
      <div className="grid md:grid-cols-2 gap-10 items-center relative z-10">
        {/* Left - Profile Image */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <motion.img
            src={profile}
            alt="Profile"
            className="rounded-lg shadow-lg max-h-[450px] w-full max-w-[350px] object-cover hover:scale-105 transition-transform"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Right - About Details */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center gap-6"
        >
          {/* Title and Subtitle */}
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500">
              Hi There! I'm Shifa Khan
            </h1>
            <p className="text-gray-300 text-lg md:text-xl mt-2">
              MERN Stack Developer
            </p>
          </div>

          {/* About Paragraph */}
          <p className="text-gray-300 leading-relaxed">
            I am a passionate MERN Stack Developer with a strong focus on
            building interactive, user-friendly, and scalable web applications.
            I enjoy combining creativity and problem-solving to deliver
            impactful solutions and seamless digital experiences.
          </p>

          {/* Info Section */}
          <div className="text-gray-300 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <p>
              <span className="font-bold text-white">Birthday:</span> May 05, 2005
            </p>
            <p>
              <span className="font-bold text-white">Phone:</span> +916265672254
            </p>
            <p>
              <span className="font-bold text-white">Email:</span> sheikhshifa748@gmail.com
            </p>
            <p>
              <span className="font-bold text-white">From:</span> Bhopal, Madhya Pradesh
            </p>
            <p>
              <span className="font-bold text-white">Language:</span> English, Hindi
            </p>
           
          </div>

          {/* Download CV Button */}
          <div className="mt-4">
            <a
              href="/resume.pdf"
              download
              className="bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 text-black px-6 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-transform inline-block"
            >
              Download Resume
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
