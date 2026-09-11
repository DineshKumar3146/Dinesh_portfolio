'use client';

export default function Experience() {
  const experiences = [
    {
      role: 'AI & Software Engineer',
      company: 'Kairokume Pvt. Ltd.',
      period: 'Oct 2025 – Present',
      badge: 'Current Role',
      type: 'Full-Time',
      color: 'cyan',
      description: [
        'Develop and implement AI driven solutions using Machine Learning, Deep Learning, LLMs, RAG, and AI agent frameworks for real world applications.',
        'Design and develop scalable full stack and web applications using modern frontend, backend, database, and API technologies.',
        'Build Generative AI and LLM based applications with intelligent workflows, prompt engineering, tool integration, and automated response generation.',
        'Develop and integrate AI systems for document intelligence, data analysis, automation, and intelligent decision making.',
        'Handle the complete software development lifecycle including system design, development, testing, debugging, deployment, and performance optimization.',
      ],
      technologies: [
        'Machine Learning',
        'Deep Learning',
        'LLMs',
        'RAG Architecture',
        'AI Agents',
        'Prompt Engineering',
        'Python',
        'REST APIs',
        'Document Intelligence',
        'Full Stack Web',
      ],
    },
    {
      role: 'Python Full Stack Developer',
      company: 'Srivency Technology Pvt. Ltd.',
      period: 'May – July 2025',
      badge: 'Completed',
      type: 'Software Development',
      color: 'blue',
      description: [
        'Developed responsive web applications using Python, Django, HTML, CSS, and JavaScript, focusing on performance and user experience.',
        'Implemented backend logic, database management, authentication, and REST API integrations for efficient application functionality.',
        'Collaborated with the development team on feature development, testing, debugging, and deployment of reliable full stack applications.',
      ],
      technologies: [
        'Python',
        'Django',
        'JavaScript',
        'HTML5 & CSS3',
        'REST APIs',
        'Database Management',
        'User Authentication',
        'Full Stack Architecture',
      ],
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-4">
            <span>Career History</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Work <span className="gradient-text-blue">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Proven track record in deploying production AI agents, LLM pipelines, and scalable full-stack applications.
          </p>
        </div>

        {/* Timeline List */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="glass-card p-8 sm:p-10 rounded-3xl border border-white/10 card-hover relative overflow-hidden"
            >
              {/* Subtle top indicator bar */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${
                  exp.color === 'cyan'
                    ? 'from-cyan-400 via-blue-500 to-indigo-500'
                    : 'from-blue-600 to-indigo-600'
                }`}
              ></div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pb-6 border-b border-white/10">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      {exp.role}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        exp.color === 'cyan'
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                          : 'bg-blue-500/15 text-blue-300 border border-blue-500/30'
                      }`}
                    >
                      {exp.badge}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-cyan-400 font-semibold text-base sm:text-lg">
                    <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span>{exp.company}</span>
                  </div>
                </div>

                <div className="flex flex-wrap lg:flex-col items-start lg:items-end gap-2">
                  <span className="px-4 py-1.5 rounded-xl font-mono text-xs font-bold text-white bg-slate-800/90 border border-white/15 flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{exp.period}</span>
                  </span>
                  <span className="text-xs text-gray-400">{exp.type}</span>
                </div>
              </div>

              {/* Responsibilities Bullets */}
              <div className="mb-8">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">
                  Key Deliverables & Responsibilities:
                </h4>
                <ul className="space-y-3.5">
                  {exp.description.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3.5 text-gray-300 text-sm sm:text-base leading-relaxed">
                      <span className="w-5 h-5 rounded-full bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies Utilized */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                  Applied Tech Stack:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-900/80 text-cyan-300 border border-cyan-500/20 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Banner */}
        <div className="mt-12 glass p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white mb-2">
              Interested in collaborating or hiring?
            </h3>
            <p className="text-gray-400 text-sm">
              I am prepared to contribute to innovative AI and full-stack software initiatives right away.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3 rounded-xl text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 border border-white/10 transition-colors"
            >
              View Projects →
            </a>
            <a
              href="mailto:dk5222618@gmail.com"
              className="px-6 py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-500/20 transition-all"
            >
              Contact Dinesh
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
