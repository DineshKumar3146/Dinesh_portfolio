'use client';

export default function Certifications() {
    const certifications = [
        {
            title: 'Python Data Science',
            issuer: 'CognitiveClass.ai',
            icon: '🐍',
            color: 'blue',
        },
        {
            title: 'Data analytics',
            issuer: 'Microsoft',
            icon: '📊',
            color: 'purple',
        },
        {
            title: 'Cloud Practitioner Essentials',
            issuer: 'AWS',
            icon: '☁️',
            color: 'orange',
        },
        {
            title: 'Gen-AI Powered Data Analytics',
            issuer: 'TATA (Forage)',
            icon: '🤖',
            color: 'green',
        },
        {
            title: 'Java & Python',
            issuer: 'Infosys Springboard',
            icon: '☕',
            color: 'blue',
        },
        {
            title: 'Google AI Essentials',
            issuer: 'Coursera',
            icon: '🎓',
            color: 'purple',
        },
        {
            title: 'Introduction to Data Science',
            issuer: 'Cisco Networking Academy',
            icon: '🔬',
            color: 'orange',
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
                        <span className="gradient-text-blue">Certifications</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-blue mx-auto rounded-full"></div>
                    <p className="text-gray-400 mt-6 text-lg">Professional credentials and achievements</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {certifications.map((cert, index) => (
                        <div
                            key={index}
                            className="glass p-6 rounded-2xl card-hover group"
                        >
                            <div className="flex items-start gap-4">
                                <div className={`bg-gradient-to-r ${getGradientClass(cert.color)} w-14 h-14 rounded-xl flex items-center justify-center text-3xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                                    {cert.icon}
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                                        {cert.title}
                                    </h3>
                                    <p className="text-gray-400 text-sm">{cert.issuer}</p>
                                </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-white/10">
                                <div className="flex items-center gap-2 text-blue-400 text-sm">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span>Certified</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="glass p-8 rounded-2xl text-center">
                    <div className="max-w-2xl mx-auto">
                        <h3 className="text-2xl font-bold text-white mb-4">Continuous Learning</h3>
                        <p className="text-gray-400 mb-6">
                            I'm committed to staying updated with the latest technologies and industry trends.
                            These certifications represent my dedication to professional growth and excellence.
                        </p>
                        <div className="flex flex-wrap justify-center gap-3">
                            <span className="bg-blue-500/10 text-blue-400 px-4 py-2 rounded-lg text-sm font-medium border border-blue-500/20">
                                8+ Certifications
                            </span>
                            <span className="bg-purple-500/10 text-purple-400 px-4 py-2 rounded-lg text-sm font-medium border border-purple-500/20">
                                Multiple Platforms
                            </span>
                            <span className="bg-orange-500/10 text-orange-400 px-4 py-2 rounded-lg text-sm font-medium border border-orange-500/20">
                                Industry Recognized
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
