'use client';

export default function About() {
  const highlights = [
    {
      title: 'Generative AI & LLMs',
      description:
        'Architecting production-ready AI solutions with RAG pipelines, autonomous AI Agents, prompt engineering, and LLM orchestration.',
      icon: (
        <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      borderColor: 'border-cyan-500/30',
      badge: 'Core Focus',
    },
    {
      title: 'Full Stack & Software Engineering',
      description:
        'Building scalable, high-performance web systems and REST APIs with Python, Django, FastAPI, Next.js, React, and robust database layers.',
      icon: (
        <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      borderColor: 'border-blue-500/30',
      badge: 'Production Systems',
    },
    {
      title: 'Deep Learning & Computer Vision',
      description:
        'Developing neural networks with ResNeXt, LSTM, PyTorch, and OpenCV for video deepfake detection and multi-modal scene reasoning.',
      icon: (
        <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
      borderColor: 'border-purple-500/30',
      badge: 'Computer Vision',
    },
    {
      title: 'UI/UX & Creative Graphic Design',
      description:
        'Integrating aesthetic UI/UX with technical architecture using Adobe Photoshop, Illustrator, and Canva for high-conversion visual design.',
      icon: (
        <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
      borderColor: 'border-emerald-500/30',
      badge: 'Visual Design',
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-4">
            <span>Executive Overview</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            About <span className="gradient-text-blue">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Bridging cutting-edge Artificial Intelligence with robust software engineering and creative digital design.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Left Column: Official Resume Summary Card */}
          <div className="lg:col-span-6 glass-card p-8 sm:p-10 rounded-3xl border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
                  Professional Profile
                </span>
                <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-blue-500/15 text-blue-300 border border-blue-500/30">
                  Full-Lifecycle Developer
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 leading-snug">
                Driving Intelligent & Scalable Solutions for the Enterprise
              </h3>

              <div className="space-y-4 text-gray-300 leading-relaxed text-sm sm:text-base">
                <p>
                  I am an <strong className="text-white">AI Engineer</strong> proficient in{' '}
                  <span className="text-cyan-300">Machine Learning (ML)</span>,{' '}
                  <span className="text-cyan-300">Deep Learning (DL)</span>, and{' '}
                  <span className="text-cyan-300">Large Language Models (LLMs)</span>, with a sharp focus on
                  developing intelligent, production-ready solutions that scale smoothly.
                </p>
                <p>
                  Experienced in <strong className="text-white">Generative AI, AI Agents, RAG architecture</strong>,
                  model development, and full stack deployment. Skilled across modern web development,
                  software design, and robust API backends.
                </p>
                <p>
                  In addition to engineering, I bring strong design capabilities in{' '}
                  <span className="text-purple-300">Adobe Photoshop, Illustrator, and Canva</span>, marrying
                  technical rigor with compelling visual identities and intuitive user experiences.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs text-gray-400">Current Role</div>
                <div className="text-sm font-bold text-white">
                  AI & Software Engineer @ Kairokume Pvt. Ltd.
                </div>
              </div>
              <a
                href="#experience"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-cyan-300 border border-cyan-500/25 transition-colors"
              >
                View Experience →
              </a>
            </div>
          </div>

          {/* Right Column: 4 Capability Pillars */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className={`glass p-6 rounded-2xl border ${item.borderColor} card-hover flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10">
                      {item.icon}
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/5 text-gray-300 border border-white/10">
                      {item.badge}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Key Metric Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass p-6 rounded-2xl text-center border border-white/10 card-hover">
            <div className="text-3xl sm:text-4xl font-extrabold gradient-text-blue mb-1">4+</div>
            <div className="text-xs sm:text-sm font-semibold text-white mb-1">Key AI Platforms</div>
            <div className="text-[11px] text-gray-400">Production-grade systems</div>
          </div>

          <div className="glass p-6 rounded-2xl text-center border border-white/10 card-hover">
            <div className="text-3xl sm:text-4xl font-extrabold gradient-text-blue mb-1">2</div>
            <div className="text-xs sm:text-sm font-semibold text-white mb-1">Software Roles</div>
            <div className="text-[11px] text-gray-400">Kairokume & Srivency</div>
          </div>

          <div className="glass p-6 rounded-2xl text-center border border-white/10 card-hover">
            <div className="text-3xl sm:text-4xl font-extrabold gradient-text-blue mb-1">9</div>
            <div className="text-xs sm:text-sm font-semibold text-white mb-1">Certifications</div>
            <div className="text-[11px] text-gray-400">AWS, Microsoft, Google, etc.</div>
          </div>

          <div className="glass p-6 rounded-2xl text-center border border-white/10 card-hover">
            <div className="text-3xl sm:text-4xl font-extrabold gradient-text-blue mb-1">78%</div>
            <div className="text-xs sm:text-sm font-semibold text-white mb-1">B.Tech GPA</div>
            <div className="text-[11px] text-gray-400">CSE (Artificial Intelligence)</div>
          </div>
        </div>
      </div>
    </div>
  );
}
