"use client";

import { motion } from "framer-motion";

const skillCategories = [
    {
        title: "Languages & Core",
        skills: ["Java", "Selenium WebDriver", "SQL", "HTML/CSS"],
        color: "from-blue-500/20 to-blue-500/5",
        borderColor: "border-blue-500/20",
        dotColor: "bg-blue-400",
    },
    {
        title: "Frameworks & Tools",
        skills: ["TestNG", "Maven", "BDD-Cucumber", "Selenium Grid", "Postman", "Rest Assured"],
        color: "from-purple-500/20 to-purple-500/5",
        borderColor: "border-purple-500/20",
        dotColor: "bg-purple-400",
    },
    {
        title: "API Testing",
        skills: ["REST APIs", "SOAP Services", "JSON/XML Validation", "Postman Collections"],
        color: "from-emerald-500/20 to-emerald-500/5",
        borderColor: "border-emerald-500/20",
        dotColor: "bg-emerald-400",
    },
    {
        title: "CI/CD & DevOps",
        skills: ["Jenkins", "Git & GitHub", "Docker (Dozzle)", "CI/CD Pipelines"],
        color: "from-orange-500/20 to-orange-500/5",
        borderColor: "border-orange-500/20",
        dotColor: "bg-orange-400",
    },
    {
        title: "Platforms",
        skills: ["Salesforce (LWC)", "Kafka Magic", "MySQL Workbench", "Chrome DevTools", "Jira"],
        color: "from-pink-500/20 to-pink-500/5",
        borderColor: "border-pink-500/20",
        dotColor: "bg-pink-400",
    },
    {
        title: "Domain Expertise",
        skills: ["BFSI (Payments & Banking)", "Healthcare (PBM)", "SaaS Products", "B2B Data Enrichment"],
        color: "from-cyan-500/20 to-cyan-500/5",
        borderColor: "border-cyan-500/20",
        dotColor: "bg-cyan-400",
    },
];

export default function Skills() {
    return (
        <section id="skills" className="relative w-full bg-[#121212] py-32 px-6 md:px-10">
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
                        Skills & Tools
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
                        My Toolkit
                    </span>
                </motion.h2>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories.map((category, i) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: i * 0.08 }}
                            viewport={{ once: true }}
                            className={`group p-7 rounded-2xl border ${category.borderColor} bg-gradient-to-br ${category.color} backdrop-blur-sm hover:scale-[1.02] transition-transform duration-500`}
                        >
                            <div className="flex items-center gap-3 mb-5">
                                <div className={`w-2 h-2 rounded-full ${category.dotColor}`} />
                                <h3 className="text-base font-semibold text-white/90 tracking-wide">
                                    {category.title}
                                </h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-xs text-white/70 font-medium hover:bg-white/10 hover:text-white transition-colors duration-300"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
