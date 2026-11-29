import { motion, MotionConfig, useScroll, useSpring } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";
import BackgroundFX from "./components/BackgroundFX";
import BackToTop from "./components/BackToTop";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    // reducedMotion="user" tones down transforms for people who ask the OS for less motion
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        <BackgroundFX />
        <CursorGlow />

        {/* scroll progress */}
        <motion.div
          style={{ scaleX }}
          className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]"
        />

        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  );
}
