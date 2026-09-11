'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Hero() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2500);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden pt-28 pb-16 px-4">
      {/* Dynamic Ambient Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-1/3 right-1/10 w-[420px] h-[420px] bg-indigo-600/15 rounded-full blur-3xl animate-float"
          style={{ animationDelay: '2s' }}
        ></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headline & Value Proposition */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Status Pills */}
            <div className="inline-flex flex-wrap items-center gap-2 mb-6 justify-center lg:justify-start">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Available for AI & Software Roles
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/25">
                <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>AI & Software Engineer @ Kairokume Pvt. Ltd.</span>
              </span>
            </div>

            <div className="mb-2">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                Hi, I&apos;m
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
              <span className="gradient-text-blue inline-block">
                S DINESH KUMAR
              </span>
            </h1>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-200 mb-6 flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span>AI Engineer</span>
              <span className="text-cyan-400">•</span>
              <span>Generative AI Specialist</span>
              <span className="text-cyan-400">•</span>
              <span>Full Stack Developer</span>
            </h2>

            <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Specialized in Machine Learning, Deep Learning, and LLMs with a focus on building
              intelligent, scalable applications. Experienced in developing AI Agents, RAG pipelines,
              and end-to-end full stack platforms that solve complex enterprise challenges.
            </p>

            {/* Quick Interactive Contact Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8">
              <button
                onClick={() => copyToClipboard('dk5222618@gmail.com', 'email')}
                className="group flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-white/10 hover:border-cyan-500/40 text-xs text-gray-300 hover:text-white transition-all shadow-sm"
              >
                <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>dk5222618@gmail.com</span>
                {copied === 'email' ? (
                  <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-semibold">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Copied
                  </span>
                ) : (
                  <span className="text-[10px] text-cyan-400 opacity-80 group-hover:opacity-100">Copy</span>
                )}
              </button>

              <button
                onClick={() => copyToClipboard('+919100427655', 'phone')}
                className="group flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-white/10 hover:border-cyan-500/40 text-xs text-gray-300 hover:text-white transition-all shadow-sm"
              >
                <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+91-9100427655</span>
                {copied === 'phone' ? (
                  <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-semibold">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Copied
                  </span>
                ) : (
                  <span className="text-[10px] text-purple-400 opacity-80 group-hover:opacity-100">Copy</span>
                )}
              </button>

              <span className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900/60 border border-white/5 text-xs text-gray-400">
                <svg className="w-3.5 h-3.5 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Chittoor, Andhra Pradesh, India</span>
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mb-10">
              <button
                onClick={() => scrollToSection('projects')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2.5 text-sm"
              >
                <span>Explore Projects</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>

              <a
                href="/Resume-S%20Dinesh%20Kumar.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-cyan-300 hover:text-white glass hover:bg-cyan-500/10 border border-cyan-500/30 hover:border-cyan-400/60 transition-all duration-300 flex items-center justify-center gap-2 text-sm shadow-md"
              >
                <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Resume (PDF)</span>
              </a>

              <button
                onClick={() => scrollToSection('experience')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-gray-300 glass hover:text-white hover:bg-white/10 border border-white/15 transition-all duration-300 flex items-center justify-center gap-2 text-sm"
              >
                <span>Experience</span>
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              </button>
            </div>

            {/* Social Profiles */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
              <a
                href="https://github.com/DineshKumar3146"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900/80 border border-white/10 hover:border-cyan-400 hover:text-cyan-400 text-gray-300 transition-all shadow-md hover:scale-110 flex items-center gap-2 text-xs font-semibold"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                <span>GitHub Profile</span>
              </a>

              <a
                href="https://www.linkedin.com/in/dinesh-kumar-1016kr"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900/80 border border-white/10 hover:border-blue-400 hover:text-blue-400 text-gray-300 transition-all shadow-md hover:scale-110 flex items-center gap-2 text-xs font-semibold"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-72 sm:w-80 md:w-96">
              {/* Glowing Aura Ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 blur-2xl opacity-40 animate-glow"></div>

              {/* Main Card */}
              <div className="relative rounded-3xl p-3 glass-card border border-white/15 shadow-2xl">
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-slate-900 border border-white/10">
                  <Image
                    src="/dinesh-profile.jpg"
                    alt="S Dinesh Kumar — AI & Software Engineer"
                    fill
                    priority
                    sizes="(max-width: 768px) 288px, (max-width: 1024px) 320px, 384px"
                    className="object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
