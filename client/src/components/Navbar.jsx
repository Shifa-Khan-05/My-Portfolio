import { useState } from "react";
import { Link } from "react-scroll";
import { RiFlowerFill } from "react-icons/ri";
import { Menu, X } from "lucide-react";
import { IoCall } from "react-icons/io5";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = [
    "home",
    "about",
    "skills",
    "certifications",
    "projects",
    "education",
    "contact",
  ];

  return (
    <nav className="w-full fixed top-0 left-0 z-50 backdrop-blur-md bg-black/30 text-white shadow-md">
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <div className="font-bold text-4xl text-white font-sans flex items-center gap-1 cursor-pointer hover:scale-105 transition-transform duration-300">
          <span className="text-5xl text-amber-300">S</span>
          <div className="mt-2">hifa</div>
          <RiFlowerFill className="text-amber-300 mt-3 ml-1 animate-bounce-slow" />
        </div>
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10 items-center text-lg">
          {navLinks.map((link) => (
            <Link
              key={link}
              to={link}
              smooth
              duration={800}
              className="cursor-pointer relative group"
            >
              <span className="hover:text-amber-400 transition-colors">
                {link.charAt(0).toUpperCase() + link.slice(1)}
              </span>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-amber-400 transition-all group-hover:w-full"></span>
            </Link>
          ))}
          <span className="text-gray-400">|</span>
          {/* Phone Number */}
          <div className="flex items-center gap-2 bg-amber-400/20 px-3 py-1 rounded-lg hover:bg-amber-400/40 transition">
            <IoCall className="text-2xl text-amber-300" />
            <span className="text-amber-300 font-medium">+91 6265672254</span>
          </div>
        </div>
        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      {/* Overlay Background */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm md:hidden z-40 transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-0 right-0 w-72 h-full bg-gradient-to-b from-purple-700 via-purple-800 to-purple-900 backdrop-blur-xl shadow-2xl transform transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <button
            className="text-white hover:text-amber-400 transition"
            onClick={() => setIsOpen(false)}
          >
            <X size={28} />
          </button>
        </div>
        {/* Unified Menu Items Background */}
        <div className="flex flex-col gap-6 p-6 text-lg text-white bg-purple-600 rounded-xl mx-4 mt-4">
          {navLinks.map((link) => (
            <Link
              key={link}
              to={link}
              smooth
              duration={800}
              onClick={() => setIsOpen(false)}
              className="cursor-pointer font-medium text-center"
            >
              {link.charAt(0).toUpperCase() + link.slice(1)}
            </Link>
          ))}
          {/* Contact Section */}
          <div className="flex items-center gap-2 mt-6 bg-amber-400/20 px-3 py-2 rounded-lg hover:bg-amber-400/40 transition">
            <IoCall className="text-2xl text-amber-300" />
            <span className="text-amber-300 font-medium">+91 6265672254</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;