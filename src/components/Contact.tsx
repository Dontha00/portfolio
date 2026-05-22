"use client";

import { motion } from "framer-motion";
import { FiMail, FiPhone, FiLinkedin, FiMapPin } from "react-icons/fi";
import MagneticButton from "./MagneticButton";

const contactInfo = [
    {
        icon: FiMail,
        label: "Email",
        value: "riteshdontha00@gmail.com",
        href: "mailto:riteshdontha00@gmail.com",
    },
    {
        icon: FiPhone,
        label: "Phone",
        value: "+91-92844-28535",
        href: "tel:+919284428535",
    },
    {
        icon: FiLinkedin,
        label: "LinkedIn",
        value: "ritesh-dontha",
        href: "https://www.linkedin.com/in/ritesh-dontha/",
    },
    {
        icon: FiMapPin,
        label: "Location",
        value: "Mumbai, Maharashtra",
        href: null,
    },
];

export default function Contact() {
    return (
        <section id="contact" className="relative w-full bg-[#121212] py-32 px-6 md:px-10 overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-500/[0.07] blur-[180px] rounded-full pointer-events-none" />
            <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-blue-500/[0.04] blur-[120px] rounded-full pointer-events-none" />

            <div className="relative max-w-7xl mx-auto text-center">
                {/* Label */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="mb-6"
                >
                    <span className="text-sm font-medium tracking-widest uppercase text-purple-400">
                        Contact
                    </span>
                </motion.div>

                {/* Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8"
                >
                    <span className="bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent">
                        Let&apos;s work
                    </span>
                    <br />
                    <span className="text-shimmer">
                        together.
                    </span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-lg text-white/40 max-w-lg mx-auto mb-14"
                >
                    Interested in collaborating or have a project in mind? Feel free to reach out.
                </motion.p>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <MagneticButton strength={0.25}>
                        <a
                            href="mailto:riteshdontha00@gmail.com"
                            className="inline-flex items-center gap-3 px-10 py-4 rounded-full bg-white text-black text-base font-semibold hover:bg-purple-400 hover:text-white transition-all duration-500 shadow-[0_0_50px_rgba(168,85,247,0.15)] hover:shadow-[0_0_60px_rgba(168,85,247,0.3)] hover:scale-105"
                        >
                            <FiMail className="text-lg" />
                            Say Hello
                        </a>
                    </MagneticButton>
                </motion.div>

                {/* Contact Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {contactInfo.map((item, i) => (
                        <motion.div
                            key={item.label}
                            initial={{ opacity: 0, y: 30, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
                            viewport={{ once: true }}
                        >
                            {item.href ? (
                                <a
                                    href={item.href}
                                    target={item.href.startsWith("http") ? "_blank" : undefined}
                                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                    className="block p-6 rounded-2xl glass-card float-shadow text-center group"
                                >
                                    <item.icon className="text-2xl text-white/40 group-hover:text-purple-400 transition-colors duration-300 mx-auto mb-3" />
                                    <div className="text-xs text-white/40 mb-1 uppercase tracking-wider">{item.label}</div>
                                    <div className="text-sm text-white/70 font-medium">{item.value}</div>
                                </a>
                            ) : (
                                <div className="p-6 rounded-2xl glass-card text-center">
                                    <item.icon className="text-2xl text-white/40 mx-auto mb-3" />
                                    <div className="text-xs text-white/40 mb-1 uppercase tracking-wider">{item.label}</div>
                                    <div className="text-sm text-white/70 font-medium">{item.value}</div>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
