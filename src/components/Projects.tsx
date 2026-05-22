"use client";

import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

const projects = [
    {
        id: 1,
        title: "VISA Payments Platform",
        description:
            "End-to-end automation testing for payment processing workflows, API integration validation, and defect analysis across the full SDLC.",
        category: "BFSI • Automation",
        tags: ["Selenium", "Postman", "Java", "Jenkins"],
    },
    {
        id: 2,
        title: "CVS Healthcare (PBM)",
        description:
            "Automated test scenarios for healthcare data validation, Salesforce E2E testing, and regression suites using Selenium Java.",
        category: "Healthcare • QA",
        tags: ["Salesforce", "BDD-Cucumber", "TestNG"],
    },
    {
        id: 3,
        title: "SMARTe B2B Data Platform",
        description:
            "Led testing of B2B data enrichment applications with Elastic Search queries, Salesforce lead workflows, and REST API validation.",
        category: "SaaS • B2B",
        tags: ["Elastic Search", "REST APIs", "CI/CD"],
    },
    {
        id: 4,
        title: "Automation Framework",
        description:
            "Designed and built end-to-end automation frameworks using Selenium WebDriver, TestNG, Maven, and BDD-Cucumber, reducing regression cycle time.",
        category: "DevOps • Framework",
        tags: ["Selenium Grid", "Maven", "Git", "Jenkins"],
    },
];

export default function Projects() {
    return (
        <section id="projects" className="relative w-full bg-[#0e0e0e] py-32 px-6 md:px-10">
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
                        Projects
                    </span>
                </motion.div>
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
                >
                    <span className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
                        Selected Work
                    </span>
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-lg text-white/40 max-w-xl mb-20"
                >
                    Key projects spanning payments, healthcare, SaaS platforms, and automation framework development.
                </motion.p>

                {/* Project Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projects.map((project, i) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative flex flex-col justify-between p-8 min-h-[380px] rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md overflow-hidden transition-all duration-500 hover:border-white/25 cursor-pointer"
                        >
                            {/* Hover gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10 flex justify-between items-start">
                                <span className="px-4 py-2 rounded-full border border-white/15 text-xs font-medium tracking-wide text-white/70 bg-white/5">
                                    {project.category}
                                </span>
                                <div className="h-11 w-11 rounded-full border border-white/15 bg-white/5 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                                    <FiArrowUpRight className="text-lg" />
                                </div>
                            </div>

                            <div className="relative z-10 mt-auto pt-12">
                                <h3 className="text-2xl md:text-3xl font-bold mb-3 group-hover:translate-x-1 transition-transform duration-500">
                                    {project.title}
                                </h3>
                                <p className="text-white/50 text-sm leading-relaxed max-w-md mb-5 group-hover:translate-x-1 transition-transform duration-500 delay-75">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-white/50 font-medium"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Glow */}
                            <div className="absolute -bottom-1/3 -right-1/3 w-2/3 h-2/3 bg-purple-500/10 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
