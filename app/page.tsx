'use client';

import { useState, useEffect } from 'react';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
import Navigation from '@/components/Navigation';

const SECTIONS = ['home', 'about', 'experience', 'projects', 'skills', 'education', 'certifications', 'contact'];

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  // Active section scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      setShowBackToTop(window.scrollY > 400);

      for (const sectionId of SECTIONS) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-[#030712] text-gray-100 relative bg-grid-pattern overflow-x-hidden">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 pointer-events-none bg-radial-gradient z-0" />

      {/* Classic, Neat Modern Navigation Bar */}
      <Navigation activeSection={activeSection} />

      {/* Continuous Page Sections */}
      <div className="relative z-10">
        <section id="home">
          <Hero />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="experience">
          <Experience />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="skills">
          <Skills />
        </section>

        <section id="education">
          <Education />
        </section>

        <section id="certifications">
          <Certifications />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </div>

      {/* Floating Action Controls: Back to Top & Quick Resume (Resume-S Dinesh kumar.pdf) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        {/* Floating Quick Resume Button */}
        <div className="relative group flex items-center justify-end">
          {/* Tooltip Badge on Hover */}
          <div className="absolute right-full mr-3.5 px-3.5 py-1.5 rounded-xl bg-slate-900/95 border border-cyan-500/40 text-xs font-semibold text-cyan-300 shadow-2xl backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap flex items-center gap-2 transform translate-x-2 group-hover:translate-x-0">
            <svg className="w-3.5 h-3.5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Resume-S Dinesh kumar.pdf</span>
          </div>

          <a
            href="/Resume-S%20Dinesh%20Kumar.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="relative w-12 h-12 rounded-full bg-slate-950/90 border border-cyan-500/50 hover:border-cyan-300 text-cyan-400 hover:text-white shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all duration-300 transform hover:scale-110 flex items-center justify-center ring-2 ring-cyan-500/20 hover:ring-cyan-400/40"
            title="Open Resume-S Dinesh kumar.pdf"
            aria-label="Open Resume-S Dinesh kumar.pdf"
          >
            <svg className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </a>
        </div>

        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full bg-slate-900/90 border border-white/15 text-gray-300 hover:text-white hover:border-cyan-400/50 shadow-xl shadow-black/50 transition-all duration-300 transform hover:scale-110 flex items-center justify-center animate-fadeIn"
            title="Back to Top"
            aria-label="Back to Top"
          >
            <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        )}
      </div>
    </main>
  );
}
