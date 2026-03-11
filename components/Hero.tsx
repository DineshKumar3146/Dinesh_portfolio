'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                    <div className="flex-1 text-center md:text-left">
                        <div className="mb-6">
                            <span className="text-blue-400 text-lg font-semibold tracking-wide">Hello, I'm</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-6">
                            <span className="gradient-text-blue">S DINESH KUMAR</span>
                        </h1>

                        <h2 className="text-2xl md:text-3xl font-semibold text-gray-300 mb-8">
                            AI Engineer & Graphic Designer
                        </h2>

                        <p className="text-lg text-gray-400 max-w-2xl mb-12 leading-relaxed">
                            Computer Science student specializing in Artificial Intelligence, combining creative graphic artistry with advanced AI technologies.
                            Skilled in building intelligent systems while crafting impactful visual identities and intuitive user experiences.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center md:justify-start justify-center gap-4 mb-12">
                            <a
                                href="#projects"
                                className="bg-gradient-blue text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105"
                            >
                                View My Work
                            </a>
                            <a
                                href="#contact"
                                className="glass text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300 border border-white/20"
                            >
                                Contact Me
                            </a>
                        </div>

                        <div className="flex items-center md:justify-start justify-center gap-6">
                            <a
                                href="https://www.linkedin.com/in/dinesh-kumar-1016kr?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BOOJ5TkqxTwqKu1uNMrW17g%3D%3D"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
                                aria-label="LinkedIn"
                            >
                                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                </svg>
                            </a>
                            <a
                                href="https://github.com/DineshKumar3146"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
                                aria-label="GitHub"
                            >
                                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                </svg>
                            </a>
                            <a
                                href="mailto:dk5222618@gmail.com"
                                className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
                                aria-label="Email"
                            >
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div className="flex-1 relative max-w-md mx-auto md:max-w-none">
                        <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto">
                            <div className="absolute inset-0 bg-gradient-blue rounded-full opacity-20 blur-2xl animate-pulse"></div>
                            <div className="relative w-full h-full rounded-full border-4 border-white/10 overflow-hidden shadow-2xl glass transform hover:scale-105 transition-transform duration-500">

                                <img
                                    src="https://i.postimg.cc/ry09x8n5/Whats-App-Image-2026-02-13-at-7-12-14-PM.jpg"
                                    alt="S Dinesh Kumar"
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.src = "https://ui-avatars.com/api/?name=S+Dinesh+Kumar&background=0D8ABC&color=fff&size=512";
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </div>
        </div>
    );
}
