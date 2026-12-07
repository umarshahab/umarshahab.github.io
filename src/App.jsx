import React from 'react';
import { MotionConfig } from 'framer-motion';
import Footer from './components/Footer';
import MarqueeBand from './components/MarqueeBand';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import About from './sections/About';
import Contact from './sections/Contact';
import Expertise from './sections/Expertise';
import Hero from './sections/Hero';
import Journey from './sections/Journey';
import Projects from './sections/Projects';
import TechStack from './sections/TechStack';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#101114] text-[#E8E6E1] flex flex-col">
        <ScrollProgress />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#D6A66B] focus:text-[#101114] focus:font-mono focus:text-xs"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <Hero />
          <MarqueeBand />
          <About />
          <Expertise />
          <Projects />
          <TechStack />
          <Journey />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
