import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#1e293b] py-4 px-6 md:px-12 border-t border-amber-400 ">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center md:flex-row md:justify-between">
        
        {/* Copyright */}
        <p className="text-gray-300 text-sm md:text-base">
          © {new Date().getFullYear()} <span className="font-semibold text-amber-400">Shifa Khan</span>. All rights reserved.
        </p>

        {/* Links (Optional) */}
        <div className="flex space-x-4 mt-3 md:mt-0">
          <a href="#privacy" className="text-gray-400 hover:text-amber-400 transition">
            Privacy Policy
          </a>
          <a href="#terms" className="text-gray-400 hover:text-amber-400 transition">
            Terms
          </a>
          <a href="#contact" className="text-gray-400 hover:text-amber-400 transition">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
