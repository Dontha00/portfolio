"use client";

import { motion } from "framer-motion";

const experiences = [
    {
        company: "SMARTe DaaS Pvt Ltd",
        role: "Software Tester",
        location: "Navi Mumbai",
        period: "Sep 2024 — Present",
        isCurrent: true,
        highlights: [
            "Implemented BDD framework using TestNG and Cucumber for scalable test automation.",
            "Developed automated test scripts using Selenium WebDriver with Java.",
            "Led end-to-end testing of B2B data enrichment applications with Elastic Search.",
            "Conducted Salesforce integration testing, validating lead enrichment workflows.",
            "Used GitHub and Jenkins for CI/CD pipeline deployment.",
            "Validated REST APIs using Postman for integration and functional coverage.",
        ],
    },
    {
        company: "Cognizant Technology Solutions",
        role: "Programmer",
        location: "India",
        period: "Oct 2021 — Mar 2024",
        isCurrent: false,
        projects: [
            {
                name: "VISA — Payments & Banking",
                highlights: [
                    "Performed manual and automation testing across full SDLC.",
                    "Performed API integration testing using Postman.",
                    "Developed and executed Selenium scripts for payment workflows.",
                    "Led defect analysis and framework enhancement.",
                ],
            },
            {
                name: "CVS Healthcare",
                highlights: [
                    "Automated repetitive test scenarios using Selenium Java.",
                    "Conducted functional and E2E data validation within Salesforce platform.",
                    "Executed functional, regression, and sanity test suites.",
                    "Collaborated with cross-functional teams during Agile ceremonies.",
                ],
            },
        ],
    },
];

export default function Experience() {
    return (
        <section id="experience" className="relative w-full bg-[#0e0e0e] py-32 px-6 md:px-10">
            <div className="max-w-7xl mx-auto">
                {/* Section Label */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="mb-6"
                >
                    <span className="text-sm font-medium tracking-widest uppercase text-purple-400">
                        Experience
                    </span>
                </motion.div>
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold tracking-tight mb-20"
                >
                    <span className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
                        Where I&apos;ve Worked
                    </span>
                </motion.h2>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/50 via-white/10 to-transparent" />

                    <div className="flex flex-col gap-16">
                        {experiences.map((exp, i) => (
                            <motion.div
                                key={exp.company}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.7, delay: i * 0.15 }}
                                viewport={{ once: true }}
                                className="relative pl-14 md:pl-20"
                            >
                                {/* Timeline Dot */}
                                <div className={`absolute left-2.5 md:left-6 top-2 w-3 h-3 rounded-full border-2 ${exp.isCurrent
                                        ? "bg-purple-500 border-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.5)]"
                                        : "bg-white/20 border-white/30"
                                    }`} />

                                {/* Card */}
                                <div className="p-8 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm">
                                    <div className="flex flex-wrap items-center gap-3 mb-4">
                                        <h3 className="text-2xl font-bold text-white">{exp.company}</h3>
                                        {exp.isCurrent && (
                                            <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-medium border border-purple-500/30">
                                                Current
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex flex-wrap gap-4 text-sm text-white/50 mb-6">
                                        <span>{exp.role}</span>
                                        <span>•</span>
                                        <span>{exp.location}</span>
                                        <span>•</span>
                                        <span>{exp.period}</span>
                                    </div>

                                    {/* Direct highlights */}
                                    {exp.highlights && (
                                        <ul className="space-y-2">
                                            {exp.highlights.map((h, j) => (
                                                <li key={j} className="flex items-start gap-3 text-white/60 text-sm leading-relaxed">
                                                    <span className="mt-2 w-1 h-1 rounded-full bg-purple-400 flex-shrink-0" />
                                                    {h}
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {/* Sub-projects */}
                                    {exp.projects && (
                                        <div className="space-y-8 mt-2">
                                            {exp.projects.map((proj) => (
                                                <div key={proj.name}>
                                                    <h4 className="text-lg font-semibold text-white/90 mb-3">
                                                        {proj.name}
                                                    </h4>
                                                    <ul className="space-y-2">
                                                        {proj.highlights.map((h, j) => (
                                                            <li key={j} className="flex items-start gap-3 text-white/60 text-sm leading-relaxed">
                                                                <span className="mt-2 w-1 h-1 rounded-full bg-purple-400 flex-shrink-0" />
                                                                {h}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
