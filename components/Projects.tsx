'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  technologies: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
  badge: string;
  color: 'blue' | 'purple' | 'cyan' | 'emerald';
  bullets: string[];
}

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  const projects: ProjectItem[] = [
    {
      id: 'resume-iq',
      title: 'Resume IQ - AI Powered Resume Analysis Platform',
      subtitle: 'Next.js, React, Gemini AI, LLM, Tailwind CSS',
      category: 'Generative AI',
      technologies: ['Next.js', 'React', 'Gemini AI', 'LLM', 'Tailwind CSS', 'PDF Engine'],
      image: '/projects/resume-iq.png',
      githubUrl: 'https://github.com/DineshKumar3146',
      liveUrl: 'https://github.com/DineshKumar3146',
      badge: 'Production ATS System',
      color: 'blue',
      bullets: [
        'Built an AI-powered resume analysis platform providing ATS scoring, job-fit assessment, and keyword analysis with actionable recommendations.',
        'Implemented section-wise evaluation, linguistic analysis, and personalized improvement suggestions to enhance resume quality.',
        'Added AI-generated interview questions and personalized learning paths based on resume content and target job roles.',
        'Developed a responsive interface with PDF export, analysis history, and deterministic validation for consistent results.',
      ],
    },
    {
      id: 'deepfake-detection',
      title: 'Deepfake Detection using Deep Learning',
      subtitle: 'Python, ResNeXt, LSTM, Django, OpenCV',
      category: 'Computer Vision',
      technologies: ['Python', 'ResNeXt', 'LSTM', 'Django', 'OpenCV', 'PyTorch'],
      image: '/projects/deepfake-detection.png',
      githubUrl: 'https://github.com/DineshKumar3146',
      liveUrl: 'https://github.com/DineshKumar3146',
      badge: '93% Accuracy',
      color: 'purple',
      bullets: [
        'Developed a deepfake detection system using ResNeXt for spatial feature extraction and LSTM for temporal video analysis.',
        'Built a Django web application supporting single and batch video uploads with automated detection and result tracking.',
        'Implemented analytics dashboards and optimized large-scale video processing to improve system performance and reliability.',
        'Achieved up to 93% detection accuracy while maintaining structured tracking and visualization of detection results.',
      ],
    },
    {
      id: 'cybersentinel',
      title: 'CyberSentinel - Multi Layered Threat Detection System',
      subtitle: 'Python, NLP, XGBoost, Computer Vision, React.js, FastAPI',
      category: 'Cybersecurity AI',
      technologies: ['Python', 'FastAPI', 'React.js', 'NLP', 'XGBoost', 'Computer Vision', 'Threat Intelligence'],
      image: '/projects/cybersentinel.jpg',
      githubUrl: 'https://github.com/DineshKumar3146',
      liveUrl: 'https://github.com/DineshKumar3146',
      badge: 'Multi-Vector Shield',
      color: 'cyan',
      bullets: [
        'Developed an AI powered cybersecurity platform for detecting phishing and malicious threats across URLs, emails, QR codes, SMS messages, webpages, and uploaded files.',
        'Implemented machine learning and NLP based threat analysis to identify suspicious URLs, domain patterns, social engineering content, malicious redirects, spoofing indicators, and credential harvesting attempts.',
        'Integrated QR code scanning, website screenshot analysis, threat intelligence checks, explainable AI predictions, and risk scoring to provide comprehensive security assessment.',
        'Built a responsive React and FastAPI dashboard supporting real time threat analysis, detection history, automated security reports, and visual analytics for identified threats.',
      ],
    },
    {
      id: 'multimodal-ai',
      title: 'Multimodal AI Assistant for Image and Text Understanding',
      subtitle: 'Python, PyTorch, Transformers, OpenCV, LLM, Next.js, Node.js',
      category: 'Generative AI',
      technologies: ['Python', 'PyTorch', 'Transformers', 'LLM', 'OpenCV', 'Next.js', 'Node.js'],
      image: '/projects/multimodal-ai.jpg',
      githubUrl: 'https://github.com/DineshKumar3146',
      liveUrl: 'https://github.com/DineshKumar3146',
      badge: 'Vision + LLM Reasoning',
      color: 'emerald',
      bullets: [
        'Built a multimodal AI assistant capable of processing images and text to generate contextual and intelligent responses.',
        'Integrated vision-language models for image captioning, visual question answering, and text-based reasoning.',
        'Developed the backend using Node.js for API handling, model communication, and secure data processing.',
        'Built a responsive Next.js frontend for image uploads, user interaction, and displaying AI-generated responses.',
      ],
    },
  ];

  const categories = ['All', 'Generative AI', 'Computer Vision', 'Cybersecurity AI'];

  const filteredProjects =
    selectedFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedFilter);

  const getBadgeColor = (color: ProjectItem['color']) => {
    switch (color) {
      case 'cyan':
        return 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30';
      case 'purple':
        return 'bg-purple-500/15 text-purple-300 border-purple-500/30';
      case 'emerald':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
      default:
        return 'bg-blue-500/15 text-blue-300 border-blue-500/30';
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-4">
            <span>Portfolio Highlights</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Featured <span className="gradient-text-blue">AI Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Production-grade systems demonstrating deep learning, generative AI, cybersecurity intelligence, and full-stack execution.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedFilter === cat
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card rounded-3xl border border-white/10 card-hover flex flex-col overflow-hidden group"
            >
              {/* Image Preview with Interactive Overlay */}
              <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-slate-900 border-b border-white/10">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-md ${getBadgeColor(
                      project.color
                    )}`}
                  >
                    {project.badge}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-slate-950/80 text-gray-300 border border-white/10 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                {/* Bottom Title on Image */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug drop-shadow-md">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-cyan-300 mt-1">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                {/* Bullets List from Resume */}
                <div className="mb-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                    Project Architecture & Achievements:
                  </h4>
                  <ul className="space-y-2.5">
                    {project.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="text-xs sm:text-sm text-gray-300 leading-relaxed flex items-start gap-2.5"
                      >
                        <svg className="w-3.5 h-3.5 text-cyan-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Chips */}
                <div className="mb-6 pt-4 border-t border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-900/90 text-gray-300 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Prominent Action / GitHub Click-Here Link */}
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:flex-1 group/btn py-3 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 transition-all flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    <span>Click Here: View GitHub Code</span>
                    <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                  </a>

                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="w-full sm:w-auto py-3 px-4 rounded-xl text-xs font-semibold text-gray-300 hover:text-white bg-slate-900/80 hover:bg-white/10 border border-white/15 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <span>Quick Preview</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub Hub Footer Banner */}
        <div className="glass-card p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-white">
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">More Repositories on GitHub</h3>
              <p className="text-gray-400 text-sm">
                Explore open-source contributions, Python scripts, ML notebooks, and frontend templates.
              </p>
            </div>
          </div>
          <a
            href="https://github.com/DineshKumar3146"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl font-bold text-xs text-white bg-slate-800 hover:bg-slate-700 border border-white/20 transition-all flex items-center gap-2 whitespace-nowrap shadow-md"
          >
            <span>Click Here: Open GitHub Profile</span>
            <span>↗</span>
          </a>
        </div>

        {/* Interactive Modal for Quick Preview */}
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="glass-card max-w-3xl w-full rounded-3xl border border-cyan-500/30 overflow-hidden shadow-2xl animate-fadeIn">
              <div className="relative h-64 sm:h-80 w-full overflow-hidden">
                <Image
                  src={activeModalProject.image}
                  alt={activeModalProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 text-white hover:bg-white/20 border border-white/20 transition-colors"
                  aria-label="Close modal"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-xs font-mono font-semibold text-cyan-300">
                    {activeModalProject.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-1">
                    {activeModalProject.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                  Technical Specifications & Resume Details:
                </h4>
                <ul className="space-y-3">
                  {activeModalProject.bullets.map((bullet, i) => (
                    <li key={i} className="text-sm text-gray-300 flex items-start gap-3">
                      <svg className="w-3.5 h-3.5 text-cyan-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2 mb-4">
                  {activeModalProject.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-900 text-cyan-300 border border-cyan-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4 flex items-center justify-end gap-3">
                  <button
                    onClick={() => setActiveModalProject(null)}
                    className="px-5 py-2.5 rounded-xl text-xs font-semibold text-gray-400 hover:text-white"
                  >
                    Close
                  </button>
                  <a
                    href={activeModalProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 flex items-center gap-2"
                  >
                    <span>Click Here: View on GitHub</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
