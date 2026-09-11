'use client';

import { useState } from 'react';

export default function Skills() {
  const [activeTab, setActiveTab] = useState<'all' | 'technical' | 'tools' | 'frameworks' | 'design'>('all');

  const skillCategories = [
    {
      id: 'technical',
      title: 'Technical Foundations',
      description: 'Core computer science, machine learning models, and algorithmic engineering',
      color: 'cyan',
      skills: [
        { name: 'Data Structures & Algorithms', level: 90 },
        { name: 'Artificial Intelligence (AI)', level: 95 },
        { name: 'Machine Learning (ML)', level: 92 },
        { name: 'Deep Learning (DL)', level: 88 },
        { name: "Large Language Models (LLM's)", level: 92 },
        { name: 'Natural Language Processing (NLP)', level: 86 },
        { name: 'Cloud Computing', level: 82 },
        { name: 'Software Engineering', level: 88 },
      ],
    },
    {
      id: 'tools',
      title: 'Programming Languages & Tools',
      description: 'Development environments, version control, and production deployment',
      color: 'blue',
      skills: [
        { name: 'Python', level: 96 },
        { name: 'HTML & CSS', level: 92 },
        { name: 'Javascript', level: 88 },
        { name: 'C', level: 80 },
        { name: 'Google Antigravity', level: 94 },
        { name: 'VS Code', level: 95 },
        { name: 'GitHub', level: 92 },
        { name: 'Vercel', level: 90 },
      ],
    },
    {
      id: 'frameworks',
      title: 'Frameworks & Libraries',
      description: 'Deep learning backbones, web frameworks, and scientific data computation',
      color: 'purple',
      skills: [
        { name: 'Next.js & React.js', level: 90 },
        { name: 'FastAPI & Flask', level: 92 },
        { name: 'Django', level: 86 },
        { name: 'Streamlit', level: 92 },
        { name: 'PyTorch & TensorFlow', level: 86 },
        { name: 'Scikit-learn & Pandas', level: 90 },
        { name: 'NumPy & SciPy', level: 88 },
        { name: 'OpenCV & Matplotlib', level: 88 },
      ],
    },
    {
      id: 'design',
      title: 'Designing Skills & Creative Suite',
      description: 'Human-centric UI/UX layout, marketing assets, and brand design',
      color: 'emerald',
      skills: [
        { name: 'UI & UX Designing', level: 92 },
        { name: 'Template Design', level: 90 },
        { name: 'Logo Design', level: 85 },
        { name: 'Poster & Banner Design', level: 88 },
        { name: 'Adobe Photoshop', level: 90 },
        { name: 'Adobe Illustrator', level: 86 },
        { name: 'Canva Pro', level: 95 },
      ],
    },
  ];

  const softSkills = [
    { title: 'Creative Thinking', desc: 'Out-of-the-box approaches to AI & UI challenges' },
    { title: 'Problem Solving', desc: 'Systematic debugging and algorithmic optimization' },
    { title: 'Teamwork', desc: 'Cross-functional collaboration and peer code reviews' },
    { title: 'Communication', desc: 'Articulating complex technical concepts clearly' },
    { title: 'Leadership', desc: 'Ownership of project milestones and deliverables' },
  ];

  const languages = [
    { name: 'English', proficiency: 'Professional Working Proficiency' },
    { name: 'Tamil', proficiency: 'Native Speaker' },
    { name: 'Telugu', proficiency: 'Conversational' },
    { name: 'Hindi', proficiency: 'Conversational' },
  ];

  const visibleCategories =
    activeTab === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeTab);

  const getGradient = (color: string) => {
    switch (color) {
      case 'cyan':
        return 'from-cyan-400 to-blue-500';
      case 'purple':
        return 'from-purple-400 to-pink-500';
      case 'emerald':
        return 'from-emerald-400 to-teal-500';
      default:
        return 'from-blue-500 to-indigo-500';
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-4">
            <span>Capabilities & Stack</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Technical <span className="gradient-text-blue">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            A comprehensive matrix of AI frameworks, full-stack technologies, design tools, and engineering foundations.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'all'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
            }`}
          >
            All Skills
          </button>
          <button
            onClick={() => setActiveTab('technical')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'technical'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
            }`}
          >
            Technical Foundations
          </button>
          <button
            onClick={() => setActiveTab('tools')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'tools'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
            }`}
          >
            Languages & Tools
          </button>
          <button
            onClick={() => setActiveTab('frameworks')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'frameworks'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
            }`}
          >
            Frameworks & Libraries
          </button>
          <button
            onClick={() => setActiveTab('design')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'design'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
            }`}
          >
            UI/UX & Design
          </button>
        </div>

        {/* Skill Clusters Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="glass-card p-8 rounded-3xl border border-white/10 card-hover flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {category.title}
                  </h3>
                  <span className="text-xs px-3 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10 font-mono">
                    {category.skills.length} Items
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-400 mb-6">
                  {category.description}
                </p>

                <div className="space-y-4">
                  {category.skills.map((skill, idx) => (
                    <div key={idx} className="group">
                      <div className="flex justify-between items-center text-xs sm:text-sm mb-1.5">
                        <span className="font-semibold text-gray-200 group-hover:text-cyan-400 transition-colors">
                          {skill.name}
                        </span>
                        <span className="font-mono text-xs text-cyan-400 font-bold">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${getGradient(
                            category.color
                          )} transition-all duration-1000`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section: Soft Skills & Spoken Languages */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Soft Skills */}
          <div className="lg:col-span-7 glass-card p-8 rounded-3xl border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
                <span className="p-1.5 rounded-lg bg-cyan-500/15 text-cyan-400 flex items-center justify-center">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </span>
                <span>Soft Skills & Professional Work Ethic</span>
              </h3>
              <span className="text-xs text-cyan-400 font-mono">Core Competencies</span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {softSkills.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 hover:border-cyan-500/30 transition-colors"
                >
                  <div className="text-sm font-bold text-white mb-1">{item.title}</div>
                  <div className="text-xs text-gray-400">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Speaking Languages */}
          <div className="lg:col-span-5 glass-card p-8 rounded-3xl border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
                <span className="p-1.5 rounded-lg bg-blue-500/15 text-blue-400 flex items-center justify-center">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                  </svg>
                </span>
                <span>Speaking Languages</span>
              </h3>
              <span className="text-xs text-cyan-400 font-mono">Multilingual</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {languages.map((lang, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 flex flex-col justify-between"
                >
                  <div className="text-base font-bold text-white">{lang.name}</div>
                  <div className="text-[11px] text-cyan-300/80 mt-1">{lang.proficiency}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
