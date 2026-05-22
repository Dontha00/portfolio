"use client";

import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";

const stats = [
    { value: "4+", label: "Years Experience" },
    { value: "2", label: "Companies" },
    { value: "3", label: "Domains" },
    { value: "100+", label: "Test Suites Delivered" },
];

export default function About() {
    return (
        <section id="about" className="relative w-full bg-[#121212] py-32 px-6 md:px-10">
            <div className="max-w-7xl mx-auto">
                {/* Section Label */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="mb-16"
                >
                    <span className="text-sm font-medium tracking-widest uppercase text-purple-400">
                        About Me
                    </span>
                    <div className="mt-3 w-12 h-px bg-gradient-to-r from-purple-500 to-transparent" />
                </motion.div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                    {/* Left — Bold Statement */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
                            <span className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
                                Passionate about building software that works flawlessly.
                            </span>
                        </h2>
                    </motion.div>

                    {/* Right — Description */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="flex flex-col gap-6"
                    >
                        <p className="text-lg text-white/60 leading-relaxed">
                            Experienced Quality Engineer with over 4 years in software testing,
                            specializing in Selenium with Java. Skilled in automation strategy,
                            BDD frameworks, CI/CD tools, and cross-browser testing.
                        </p>
                        <p className="text-lg text-white/60 leading-relaxed">
                            Proficient in UI, functional, API, and Salesforce integration testing,
                            with hands-on experience in framework development. Successfully
                            delivered quality solutions across Service Based (BFSI, Healthcare) and
                            SaaS Product domains in agile environments.
                        </p>
                        <div className="flex gap-4 mt-4">
                            <MagneticButton strength={0.2}>
                                <a
                                    href="mailto:riteshdontha00@gmail.com"
                                    className="glow-button px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-purple-400 hover:text-white transition-all duration-500 hover:shadow-[0_0_25px_rgba(168,85,247,0.3)]"
                                >
                                    Contact Me
                                </a>
                            </MagneticButton>
                            <MagneticButton strength={0.2}>
                                <a
                                    href="https://www.linkedin.com/in/ritesh-dontha/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="glow-button px-6 py-3 rounded-full border border-white/20 text-white/80 text-sm font-medium hover:bg-white/10 hover:border-purple-400/50 transition-all duration-500"
                                >
                                    LinkedIn →
                                </a>
                            </MagneticButton>
                        </div>
                    </motion.div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-24">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 30, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
                            viewport={{ once: true, margin: "-50px" }}
                            className="glass-card float-shadow p-8 rounded-2xl text-center"
                        >
                            <div className="text-4xl md:text-5xl font-bold text-shimmer">
                                {stat.value}
                            </div>
                            <div className="mt-2 text-sm text-white/40 tracking-wide">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
