import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Showreel from './components/Showreel';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Small delay to ensure loading screen renders first
    const timer = setTimeout(() => setShowContent(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen />

      <AnimatePresence>
        {showContent && (
          <div className="film-grain light-leak relative min-h-screen bg-[#080808] text-white antialiased">
            <CustomCursor />
            <Navbar />

            <main>
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Showreel />
              <Process />
              <Contact />
            </main>

            <Footer />
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
