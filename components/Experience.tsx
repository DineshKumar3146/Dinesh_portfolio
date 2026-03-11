'use client';

export default function Experience() {
    const experiences = [
        {
            role: 'Python Full Stack Intern',
            company: 'Srivency Technology PVT LTD',
            location: 'Tirupathi, India',
            period: 'May - July 2025',
            type: 'Internship',
            description: [
                'Contributed to designing responsive web interfaces and improving user experience using Django based web technologies.',
                'Collaborated with a team to implement backend logic, database handling, and API integrations for seamless application functionality.',
            ],
            technologies: ['Python', 'Django', 'Web Technologies', 'API Integration', 'UI/UX Design'],
            color: 'blue',
        },
    ];

    const getGradientClass = (color: string) => {
        const gradients: { [key: string]: string } = {
            blue: 'bg-gradient-blue',
            purple: 'bg-gradient-primary',
            orange: 'bg-gradient-orange',
        };
        return gradients[color] || gradients.blue;
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-20 px-4">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-bold mb-4">
                        <span className="gradient-text-blue">Experience</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-blue mx-auto rounded-full"></div>
                    <p className="text-gray-400 mt-6 text-lg">Professional journey and contributions</p>
                </div>

                <div className="space-y-8">
                    {experiences.map((exp, index) => (
                        <div
                            key={index}
                            className="glass p-8 rounded-2xl card-hover"
                        >
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                                <div className="mb-4 md:mb-0">
                                    <h3 className="text-3xl font-bold text-white mb-2">{exp.role}</h3>
                                    <div className="flex items-center gap-2 text-blue-400 text-xl mb-2">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                        <span>{exp.company}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-400">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <span>{exp.location}</span>
                                    </div>
                                </div>
                                <div className="flex flex-col items-start md:items-end gap-2">
                                    <span className={`${getGradientClass(exp.color)} text-white px-4 py-2 rounded-lg font-semibold text-sm`}>
                                        {exp.period}
                                    </span>
                                    <span className="text-gray-400 text-sm">{exp.type}</span>
                                </div>
                            </div>

                            <div className="mb-6">
                                <ul className="space-y-3">
                                    {exp.description.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-gray-300">
                                            <svg className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {exp.technologies.map((tech, idx) => (
                                    <span
                                        key={idx}
                                        className="bg-blue-500/10 text-blue-400 px-4 py-2 rounded-lg text-sm font-medium border border-blue-500/20 hover:bg-blue-500/20 transition-colors duration-300"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 glass p-8 rounded-2xl text-center">
                    <h3 className="text-2xl font-bold text-white mb-4">Looking for Opportunities</h3>
                    <p className="text-gray-400 mb-6">
                        I'm actively seeking internships and full-time positions in Data Analytics, AI/ML, and UI/UX Design
                    </p>
                    <a
                        href="#contact"
                        className="inline-block bg-gradient-blue text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
                    >
                        Let's Connect
                    </a>
                </div>
            </div>
        </div>
    );
}
