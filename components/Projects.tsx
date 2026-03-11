'use client';

export default function Projects() {
    const projects = [
        {
            title: 'Resume IQ - AI Powered Resume Analysis Platform',
            description: 'Built an AI driven resume analysis system providing ATS scoring, job fit assessment, keyword analysis, and actionable improvement suggestions. Implemented advanced features including section wise evaluation, linguistic quality analysis, interview question generation, and personalized learning paths. Developed a modern, responsive interface with PDF export.',
            technologies: ['Next.js', 'React', 'Gemini AI', 'Tailwind CSS'],
            category: 'AI/ML',
            color: 'blue',
            image: '/projects/resume-iq.png',
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            ),
        },
        {
            title: 'Deepfake Detection using Deep Learning',
            description: 'Developed an AI powered deepfake detection system using ResNeXt and LSTM for temporal video analysis. Built a Django based web application supporting single and batch video uploads with analytics dashboards. Optimized large scale video processing for improved performance and achieved 93% accuracy.',
            technologies: ['Python', 'ResNeXt', 'LSTM', 'Django'],
            category: 'AI/ML',
            color: 'purple',
            image: '/projects/deepfake-detection.png',
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            ),
        },
        {
            title: 'GitHub Profile Analyzer',
            description: 'Developed a GitHub profile analysis dashboard using the GitHub REST API to extract repository, language, and contribution data. Visualized developer activity and technology usage through interactive Python-based charts for clear developer insights.',
            technologies: ['Python', 'REST API', 'Data Visualization', 'Analytics'],
            category: 'Data Analytics',
            color: 'orange',
            image: '/projects/github-analyzer.png',
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
            ),
        },
    ];

    const getGradientClass = (color: string) => {
        const gradients: { [key: string]: string } = {
            blue: 'from-blue-500 to-cyan-500',
            purple: 'from-purple-500 to-pink-500',
            orange: 'from-orange-500 to-red-500',
            green: 'from-green-500 to-emerald-500',
        };
        return gradients[color] || gradients.blue;
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-20 px-4">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-bold mb-4">
                        <span className="gradient-text-blue">Projects</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-blue mx-auto rounded-full"></div>
                    <p className="text-gray-400 mt-6 text-lg">Innovative solutions and creative implementations</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="glass overflow-hidden rounded-2xl card-hover group h-full flex flex-col"
                        >
                            {/* Project Image */}
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center translate-y-full group-hover:translate-y-0">
                                    <div className={`bg-gradient-to-r ${getGradientClass(project.color)} p-3 rounded-xl text-white shadow-lg`}>
                                        {project.icon}
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 flex flex-col flex-grow">
                                <div className="mb-3">
                                    <span className="text-sm font-semibold text-blue-400 uppercase tracking-wide">
                                        {project.category}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300 leading-tight">
                                    {project.title}
                                </h3>

                                <p className="text-gray-400 mb-6 leading-relaxed flex-grow text-sm">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.technologies.map((tech, idx) => (
                                        <span
                                            key={idx}
                                            className="bg-white/5 text-gray-300 px-3 py-1 rounded-lg text-xs border border-white/10 hover:bg-white/10 transition-colors duration-300"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="glass p-8 rounded-2xl">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-2">More Projects Coming Soon</h3>
                            <p className="text-gray-400">
                                I'm constantly working on new projects. Check out my GitHub for the latest updates!
                            </p>
                        </div>
                        <a
                            href="https://github.com/DineshKumar3146"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-gradient-blue text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 whitespace-nowrap"
                        >
                            View GitHub
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
