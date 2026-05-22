"use client";

import { FiLinkedin, FiGithub, FiMail, FiArrowUp } from "react-icons/fi";

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="relative w-full bg-[#0a0a0a] border-t border-white/10 py-12 px-6 md:px-10">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Left — Branding */}
                    <div className="flex flex-col items-center md:items-start gap-2">
                        <span className="text-lg font-bold text-white tracking-tight">
                            RD<span className="text-purple-400">.</span>
                        </span>
                        <span className="text-xs text-white/30">
                            © 2024 Ritesh Dontha. All rights reserved.
                        </span>
                    </div>

                    {/* Center — Social Links */}
                    <div className="flex items-center gap-4">
                        <a
                            href="https://www.linkedin.com/in/ritesh-dontha/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="h-10 w-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                            aria-label="LinkedIn"
                        >
                            <FiLinkedin className="text-base" />
                        </a>
                        <a
                            href="https://github.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="h-10 w-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                            aria-label="GitHub"
                        >
                            <FiGithub className="text-base" />
                        </a>
                        <a
                            href="mailto:riteshdontha00@gmail.com"
                            className="h-10 w-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                            aria-label="Email"
                        >
                            <FiMail className="text-base" />
                        </a>
                    </div>

                    {/* Right — Back to Top */}
                    <button
                        onClick={scrollToTop}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-white/5 text-white/50 text-sm hover:text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                    >
                        <FiArrowUp className="text-sm" />
                        Back to top
                    </button>
                </div>
            </div>
        </footer>
    );
}
