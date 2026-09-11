'use client';

export default function Education() {
  const educationList = [
    {
      degree: 'Bachelor of Technology in Computer Science & Engineering',
      specialization: 'Artificial Intelligence (AI)',
      institution: 'Vemu Institute of Technology',
      gpa: 'GPA: 78%',
      gpaValue: 78,
      location: 'Chittoor, Andhra Pradesh, India',
      period: '2022 – 2026',
      status: 'Final Year / Undergraduate',
      color: 'cyan',
      highlights: [
        'Specialized curriculum focused on Artificial Intelligence, Deep Neural Networks, and Natural Language Processing.',
        'Hands-on project work developing AI-driven computer vision models, predictive algorithms, and full-stack web platforms.',
        'Active participant in technical symposiums, hackathons, and software engineering problem-solving labs.',
      ],
    },
    {
      degree: 'Intermediate – MPC',
      specialization: 'Mathematics, Physics & Chemistry',
      institution: 'R.K. Vidyalaya Junior College',
      gpa: 'GPA: 48%',
      gpaValue: 48,
      location: 'Chittoor, Andhra Pradesh, India',
      period: '2020 – 2022',
      status: 'Completed',
      color: 'blue',
      highlights: [
        'Rigorous study of analytical mathematics, calculus, physics fundamentals, and chemical sciences.',
        'Built foundations in logical problem analysis and scientific reasoning.',
      ],
    },
    {
      degree: 'SSC (Secondary School Certificate / 10th Standard)',
      specialization: 'Foundational Sciences & Mathematics',
      institution: 'Camford English High School',
      gpa: 'GPA: 88%',
      gpaValue: 88,
      location: 'Chittoor, Andhra Pradesh, India',
      period: '2009 – 2020',
      status: 'Distinction',
      color: 'emerald',
      highlights: [
        'High-scoring academic record across mathematics, science, and computer literacy.',
        'Active leadership in school co-curriculars and technical exhibitions.',
      ],
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="container mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-4">
            <span>Academic Background</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Education <span className="gradient-text-blue">& Qualifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Solid foundations in Computer Science, Artificial Intelligence, and analytical disciplines.
          </p>
        </div>

        {/* Timeline Cards */}
        <div className="space-y-8 relative">
          {educationList.map((item, index) => (
            <div
              key={index}
              className="glass-card p-8 sm:p-10 rounded-3xl border border-white/10 card-hover relative overflow-hidden"
            >
              {/* Top Accent Line */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${
                  item.color === 'cyan'
                    ? 'from-cyan-400 via-blue-500 to-indigo-500'
                    : item.color === 'emerald'
                    ? 'from-emerald-400 to-teal-500'
                    : 'from-blue-600 to-indigo-600'
                }`}
              ></div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      {item.degree}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        item.color === 'cyan'
                          ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                          : item.color === 'emerald'
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                          : 'bg-blue-500/15 text-blue-300 border border-blue-500/30'
                      }`}
                    >
                      {item.gpa}
                    </span>
                  </div>

                  {item.specialization && (
                    <div className="text-base font-semibold text-cyan-400 mb-1">
                      {item.specialization}
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-gray-300 text-sm">
                    <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span>{item.institution}</span>
                    <span className="text-gray-500">•</span>
                    <span className="text-gray-400">{item.location}</span>
                  </div>
                </div>

                <div className="flex lg:flex-col items-start lg:items-end gap-2">
                  <span className="px-4 py-1.5 rounded-xl font-mono text-xs font-bold text-white bg-slate-800/90 border border-white/10">
                    {item.period}
                  </span>
                  <span className="text-xs text-gray-400">{item.status}</span>
                </div>
              </div>

              {/* Highlights */}
              <div className="pt-4 border-t border-white/10">
                <ul className="space-y-2">
                  {item.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
                      <svg className="w-3.5 h-3.5 text-cyan-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
