import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/pages/Home";
import About from "./components/pages/About";
import Contact from "./components/pages/Contact";
import Education from "./components/pages/Education";
import Projects from "./components/pages/Projects";
import Skill from "./components/Skill";
import Certifications from "./components/pages/Certifications";
import CursorBall from "./components/pages/CursorBall";
import Footer from "./components/pages/footer";

const NAV_HEIGHT_PX = 80; // must match Navbar h-20

const App = () => {
  return (
    <div className="w-full min-h-screen font-poppins bg-[#090d15] text-white">
      <CursorBall />
      <Navbar />

      {/* Main content wrapper with top padding equal to navbar height */}
      <main className="pt-20">
        
        <section id="home" className="min-h-screen  " style={{ scrollMarginTop: `${NAV_HEIGHT_PX}px` }}>
          <Home />
        </section>

        <section id="about" className="min-h-screen py-9" style={{ scrollMarginTop: `${NAV_HEIGHT_PX}px` }}>
          <About />
        </section>

        <section id="skills" className="min-h-screen py-12" style={{ scrollMarginTop: `${NAV_HEIGHT_PX}px` }}>
          <Skill />
        </section>

        <section id="certifications" className="min-h-screen py-12" style={{ scrollMarginTop: `${NAV_HEIGHT_PX}px` }}>
          <Certifications />
        </section>

        <section id="projects" className="min-h-screen py-12" style={{ scrollMarginTop: `${NAV_HEIGHT_PX}px` }}>
          <Projects />
        </section>

        <section id="education" className="min-h-screen py-12" style={{ scrollMarginTop: `${NAV_HEIGHT_PX}px` }}>
          <Education />
        </section>

        <section id="contact" className="min-h-screen py-12" style={{ scrollMarginTop: `${NAV_HEIGHT_PX}px` }}>
          <Contact />
        </section>
      </main>
      <Footer/>
    </div>
  );
};

export default App;
