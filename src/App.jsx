import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";

import BootScreen from "./components/BootScreen";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

import "./styles/global.css";

export default function App() {
  const [booting, setBooting] = useState(true);

  const finishBoot = useCallback(() => {
    setBooting(false);
  }, []);

  return (
    <>
      <AnimatePresence>
        {booting && (
          <BootScreen
            key="boot"
            onComplete={finishBoot}
          />
        )}
      </AnimatePresence>

      {!booting && (
        <>
          <Navbar />

          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Education />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
