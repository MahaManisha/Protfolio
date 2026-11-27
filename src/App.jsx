import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Architecture from './components/Architecture';
import Projects from './components/Projects';
import Manifesto from './components/Manifesto';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Marquee from './components/Marquee';

function App() {
  const marqueeText = "FULL STACK DEVELOPMENT ✦ ARTIFICIAL INTELLIGENCE ✦ MACHINE LEARNING ✦ SOFTWARE ENGINEERING ✦ COMPUTER VISION ✦ INNOVATION ✦";

  return (
    <div className="bg-[#141B2D] text-[#F4F1EA] min-h-screen relative overflow-x-hidden selection:bg-[#FF634E] selection:text-[#141B2D]">
      {/* Interactive Custom Cursor */}
      <CustomCursor />

      {/* Main Portfolio Layout */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          
          {/* Continuous Marquee 1 */}
          <Marquee 
            text={marqueeText} 
            direction="left" 
          />

          <About />
          <Skills />

          {/* Continuous Marquee 2 */}
          <Marquee 
            text={marqueeText} 
            direction="right" 
          />

          <Architecture />
          <Projects />

          {/* Continuous Marquee 3 */}
          <Marquee 
            text={marqueeText} 
            direction="left" 
          />

          <Manifesto />
          <Experience />
          <Education />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
