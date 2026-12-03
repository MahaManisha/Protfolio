import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Architecture from './components/Architecture';
import Projects from './components/Projects';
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
    <MotionConfig reducedMotion="user">
      <div className="bg-[#080808] text-[#F5F1F2] min-h-screen relative overflow-x-hidden selection:bg-[#70243F] selection:text-[#F5F1F2]">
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

            <Experience />
            <Education />
            <Certifications />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
