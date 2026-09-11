'use client';

import { useState } from 'react';

export default function Certifications() {
  const [filterYear, setFilterYear] = useState<string>('All');

  const certifications = [
    {
      title: 'Python 101 for Data Science',
      issuer: 'CognitiveClass.ai',
      year: '2024',
      badge: 'Python Data Science',
      category: 'Data Science',
      color: 'blue',
      // Mini vector graphic for Python
      icon: (
        <svg className="w-6 h-6 text-blue-400" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.9 2c-5.2 0-4.8 2.2-4.8 2.2l.1 2.3h4.9v.7H5.2S2 6.8 2 12c0 5.2 2.8 5 2.8 5l1.7-.1v-2.4s-.1-2.8 2.8-2.8h4.8s2.7.1 2.7-2.6V4.4s.4-2.4-4.9-2.4zm-1.4 1.4c.5 0 .9.4.9.9 0 .6-.4 1-.9 1-.6 0-1-.4-1-1 0-.5.4-.9 1-.9zm1.6 18.6c5.2 0 4.8-2.2 4.8-2.2l-.1-2.3h-4.9v-.7h6.9s3.2.4 3.2-4.8c0-5.2-2.8-5-2.8-5l-1.7.1v2.4s.1 2.8-2.8 2.8h-4.8s-2.7-.1-2.7 2.6v4.7s-.4 2.4 4.9 2.4zm1.4-1.4c-.5 0-.9-.4-.9-.9 0-.6.4-1 .9-1 .6 0 1 .4 1 1 0 .5-.4.9-1 .9z" />
        </svg>
      ),
      description: 'Core scientific computation, structured data wrangling, and statistical data modeling with Python.',
    },
    {
      title: 'Data Analytics Professional',
      issuer: 'Microsoft',
      year: '2025',
      badge: 'Data Intelligence',
      category: 'Cloud & Analytics',
      color: 'cyan',
      // Mini vector graphic for Microsoft / Analytics
      icon: (
        <svg className="w-6 h-6 text-cyan-400" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.5 2H2v9.5h9.5V2zm10.5 0h-9.5v9.5H22V2zM11.5 12.5H2V22h9.5v-9.5zm10.5 0h-9.5V22H22v-9.5z" />
        </svg>
      ),
      description: 'Enterprise data visualization, relational schema modeling, and business intelligence pipelines.',
    },
    {
      title: 'Cloud Practitioner Essentials',
      issuer: 'Amazon Web Services (AWS)',
      year: '2025',
      badge: 'Cloud Architecture',
      category: 'Cloud & Infrastructure',
      color: 'orange',
      // Mini vector graphic for Cloud
      icon: (
        <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
      description: 'Foundational cloud computing, AWS global infrastructure, serverless compute, and security primitives.',
    },
    {
      title: 'Gen-AI Powered Data Analytics',
      issuer: 'TATA (Forage)',
      year: '2025',
      badge: 'Generative AI',
      category: 'AI & Analytics',
      color: 'purple',
      // Mini vector graphic for AI / Neural
      icon: (
        <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      description: 'Applied generative AI models for prompt-driven exploratory analysis and automated data synthesis.',
    },
    {
      title: 'Java Programming, Data Structures & Algorithms',
      issuer: 'Infosys Springboard',
      year: '2024',
      badge: 'Algorithms',
      category: 'Core Engineering',
      color: 'blue',
      // Mini vector graphic for Java / Code
      icon: (
        <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      description: 'Object-oriented software principles, tree and graph algorithms, and computational complexity analysis.',
    },
    {
      title: 'Basic Python & Object Oriented Programming',
      issuer: 'Infosys Springboard',
      year: '2024',
      badge: 'Software Design',
      category: 'Core Engineering',
      color: 'blue',
      // Mini vector graphic for OOP Architecture
      icon: (
        <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2 1.5 3 3.5 3h9c2 0 3.5-1 3.5-3V7c0-2-1.5-3-3.5-3h-9C5.5 4 4 5 4 7zM9 9h6M9 13h6M9 17h3" />
        </svg>
      ),
      description: 'Modular application architecture, inheritance, polymorphism, and clean code conventions.',
    },
    {
      title: 'Google AI Essentials',
      issuer: 'Coursera (Google)',
      year: '2025',
      badge: 'AI Fundamentals',
      category: 'AI & Analytics',
      color: 'cyan',
      // Mini vector graphic for Google / Academic Cap
      icon: (
        <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        </svg>
      ),
      description: 'Practical prompt engineering methodologies, responsible AI ethics, and developer workflows.',
    },
    {
      title: 'Introduction to Data Science',
      issuer: 'Cisco Networking Academy',
      year: '2025',
      badge: 'Data Science',
      category: 'Data Science',
      color: 'purple',
      // Mini vector graphic for Research / Data
      icon: (
        <svg className="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86 1.406l-1.274 1.274a2 2 0 000 2.828l1.13 1.13a2 2 0 002.828 0l1.274-1.274a6 6 0 001.406-3.86l-.477-2.387z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      description: 'Data analytics fundamentals, statistical distributions, and structured investigative problem solving.',
    },
    {
      title: 'Data Science & Analytics',
      issuer: 'HP Life and Foundation',
      year: '2025',
      badge: 'Business Analytics',
      category: 'Data Science',
      color: 'emerald',
      // Mini vector graphic for Metric Growth
      icon: (
        <svg className="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      description: 'Applied business intelligence, quantitative reasoning, and KPI reporting methodologies.',
    },
  ];

  const filteredCerts =
    filterYear === 'All'
      ? certifications
      : certifications.filter((c) => c.year === filterYear);

  return (
    <div className="min-h-screen flex items-center justify-center py-24 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-4">
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Licenses & <span className="gradient-text-blue">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            9 verified industry credentials across AWS, Microsoft, Google, Cisco, Tata, and Infosys.
          </p>
        </div>

        {/* Year Filter Chips */}
        <div className="flex justify-center gap-2 mb-12">
          {['All', '2025', '2024'].map((year) => (
            <button
              key={year}
              onClick={() => setFilterYear(year)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                filterYear === year
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                  : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
              }`}
            >
              {year === 'All' ? 'All 9 Certifications' : `${year} Credentials`}
            </button>
          ))}
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredCerts.map((cert, index) => (
            <div
              key={index}
              className="glass-card p-6 rounded-3xl border border-white/10 card-hover flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center p-2.5 group-hover:scale-110 group-hover:border-cyan-500/30 transition-all">
                    {cert.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                      {cert.year}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-medium bg-white/5 text-gray-400 border border-white/5">
                      {cert.badge}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white mb-1.5 group-hover:text-cyan-400 transition-colors">
                  {cert.title}
                </h3>
                <div className="text-xs font-semibold text-cyan-300 mb-3">
                  Issued by: {cert.issuer}
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {cert.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] font-medium text-emerald-400 flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  Verified Credential
                </span>
                <span className="text-xs text-gray-400 font-mono">
                  {cert.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Achievement Banner */}
        <div className="glass-card p-8 rounded-3xl border border-white/10 text-center max-w-3xl mx-auto">
          <h3 className="text-xl font-bold text-white mb-2">Dedication to Continuous Advancement</h3>
          <p className="text-gray-400 text-sm mb-6">
            Actively building and learning across modern AI architectures, distributed systems, and full stack engineering.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              9 Industry Certificates
            </span>
            <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-500/15 text-blue-300 border border-blue-500/30 flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              Multi-Domain Proficiency
            </span>
            <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-purple-500/15 text-purple-300 border border-purple-500/30 flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              Production Ready
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
