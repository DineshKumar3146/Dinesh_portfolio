'use client';

export default function Skills() {
    const skillCategories = [
        {
            title: 'Technical Foundations',
            skills: [
                { name: 'Data Structures & Algorithms', level: 85 },
                { name: 'Artificial Intelligence', level: 90 },
                { name: 'Machine Learning', level: 88 },
                { name: 'Deep Learning', level: 82 },
                { name: 'Natural Language Processing', level: 80 },
                { name: 'Cloud Computing', level: 75 },
            ],
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86 1.406l-1.274 1.274a2 2 0 000 2.828l1.13 1.13a2 2 0 002.828 0l1.274-1.274a6 6 0 001.406-3.86l-.477-2.387z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
            color: 'blue',
        },
        {
            title: 'Programming & Tools',
            skills: [
                { name: 'Python', level: 95 },
                { name: 'HTML & CSS', level: 90 },
                { name: 'Javascript', level: 85 },
                { name: 'C', level: 75 },
                { name: 'Github & Vercel', level: 88 },
                { name: 'VS Code', level: 90 },
            ],
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
            ),
            color: 'purple',
        },
        {
            title: 'Frameworks & Libraries',
            skills: [
                { name: 'Next.js & React', level: 85 },
                { name: 'Django & Flask', level: 80 },
                { name: 'Streamlit & Fast API', level: 88 },
                { name: 'TensorFlow & PyTorch', level: 75 },
                { name: 'Pandas & Scikit-learn', level: 82 },
                { name: 'Numpy & Open-CV', level: 80 },
            ],
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
            ),
            color: 'orange',
        },
        {
            title: 'Designing Skills',
            skills: [
                { name: 'UI & UX Designing', level: 90 },
                { name: 'Template Design', level: 85 },
                { name: 'Logo Design', level: 80 },
                { name: 'Poster and Banner', level: 85 },
            ],
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
            ),
            color: 'green',
        },
    ];

    const languages = [
        { name: 'English', level: 'Professional' },
        { name: 'Tamil', level: 'Native' },
        { name: 'Telugu', level: 'Conversational' },
        { name: 'Hindi', level: 'Conversational' },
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
                        <span className="gradient-text-blue">Skills</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-blue mx-auto rounded-full"></div>
                    <p className="text-gray-400 mt-6 text-lg">Technical expertise and capabilities</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    {skillCategories.map((category, index) => (
                        <div key={index} className="glass p-8 rounded-2xl card-hover">
                            <div className="flex items-center gap-3 mb-6">
                                <div className={`bg-gradient-to-r ${getGradientClass(category.color)} p-3 rounded-lg text-white`}>
                                    {category.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                            </div>

                            <div className="space-y-4">
                                {category.skills.map((skill, idx) => (
                                    <div key={idx}>
                                        <div className="flex justify-between mb-2">
                                            <span className="text-gray-300 font-medium">{skill.name}</span>
                                            <span className="text-blue-400 font-semibold">{skill.level}%</span>
                                        </div>
                                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full bg-gradient-to-r ${getGradientClass(category.color)} rounded-full transition-all duration-1000 ease-out`}
                                                style={{ width: `${skill.level}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="glass p-8 rounded-2xl">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-3 rounded-lg text-white">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-white">Languages</h3>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {languages.map((lang, index) => (
                            <div key={index} className="bg-white/5 p-4 rounded-xl border border-white/10 hover:bg-white/10 transition-colors duration-300">
                                <div className="text-white font-semibold mb-1">{lang.name}</div>
                                <div className="text-blue-400 text-sm">{lang.level}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
