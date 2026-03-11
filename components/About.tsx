'use client';

export default function About() {
    return (
        <div className="min-h-screen flex items-center justify-center py-20 px-4">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-bold mb-4">
                        <span className="gradient-text-blue">About Me</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-blue mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                    <div className="glass p-8 rounded-2xl card-hover">
                        <h3 className="text-3xl font-bold text-blue-400 mb-6">Career Objective</h3>
                        <p className="text-gray-300 text-lg leading-relaxed mb-6">
                            Detail-oriented Computer Science student specializing in Artificial Intelligence, combining creative graphic artistry with advanced AI technologies. Skilled in building intelligent systems while crafting impactful visual identities and intuitive user experiences.
                        </p>
                        <p className="text-gray-300 text-lg leading-relaxed">
                            Passionate about generative AI and visual communication, applying AI-driven design and machine learning in core engineering projects. Committed to continuous learning and innovation at the intersection of technology and creativity.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="glass p-6 rounded-xl card-hover">
                            <div className="flex items-start gap-4">
                                <div className="bg-gradient-blue p-3 rounded-lg">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold text-white mb-2">Innovation Driven</h4>
                                    <p className="text-gray-400">Passionate about leveraging AI and data analytics to solve real-world problems</p>
                                </div>
                            </div>
                        </div>

                        <div className="glass p-6 rounded-xl card-hover">
                            <div className="flex items-start gap-4">
                                <div className="bg-gradient-blue p-3 rounded-lg">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold text-white mb-2">Design Excellence</h4>
                                    <p className="text-gray-400">Creating beautiful, intuitive interfaces with focus on user experience</p>
                                </div>
                            </div>
                        </div>

                        <div className="glass p-6 rounded-xl card-hover">
                            <div className="flex items-start gap-4">
                                <div className="bg-gradient-blue p-3 rounded-lg">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold text-white mb-2">Generative AI</h4>
                                    <p className="text-gray-400">Transforming creative workflows with advanced AI models and intelligent AI Tools</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                    <div className="text-center glass p-6 rounded-xl card-hover">
                        <div className="text-4xl font-bold gradient-text-blue mb-2">4+</div>
                        <div className="text-gray-400">Years Education</div>
                    </div>
                    <div className="text-center glass p-6 rounded-xl card-hover">
                        <div className="text-4xl font-bold gradient-text-blue mb-2">10+</div>
                        <div className="text-gray-400">Projects</div>
                    </div>
                    <div className="text-center glass p-6 rounded-xl card-hover">
                        <div className="text-4xl font-bold gradient-text-blue mb-2">8+</div>
                        <div className="text-gray-400">Certifications</div>
                    </div>
                    <div className="text-center glass p-6 rounded-xl card-hover">
                        <div className="text-4xl font-bold gradient-text-blue mb-2">100%</div>
                        <div className="text-gray-400">Dedication</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
