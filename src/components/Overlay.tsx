"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
    progress: MotionValue<number>;
}

export default function Overlay({ progress }: OverlayProps) {
    // Section 1: 0% to 20%
    const opacity1 = useTransform(progress, [0, 0.15, 0.2], [1, 1, 0]);
    const y1 = useTransform(progress, [0, 0.2], [0, -100]);
    const scale1 = useTransform(progress, [0, 0.2], [1, 0.95]);

    // Section 2: 25% to 45%
    const opacity2 = useTransform(progress, [0.2, 0.25, 0.4, 0.45], [0, 1, 1, 0]);
    const y2 = useTransform(progress, [0.2, 0.45], [80, -80]);

    // Section 3: 50% to 70%
    const opacity3 = useTransform(progress, [0.45, 0.5, 0.65, 0.7], [0, 1, 1, 0]);
    const y3 = useTransform(progress, [0.45, 0.7], [80, -80]);

    return (
        <div className="absolute inset-0 z-10 pointer-events-none">

            {/* Section 1 — Hero */}
            <motion.div
                style={{ opacity: opacity1, y: y1, scale: scale1 }}
                className="absolute inset-0 flex flex-col items-start justify-center text-left px-10 md:px-20 lg:px-28"
            >
                <div className="mb-6">
                    <span className="inline-block px-5 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-xs font-medium tracking-widest uppercase text-white/70">
                        Quality Engineer • Automation Tester
                    </span>
                </div>
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9]">
                    <span className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
                        Ritesh
                    </span>
                    <br />
                    <span className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
                        Dontha
                    </span>
                </h1>
                <p className="mt-6 text-lg md:text-xl text-white/50 font-light max-w-md">
                    Building bulletproof software with 4+ years of automation expertise.
                </p>
            </motion.div>

            {/* Section 2 */}
            <motion.div
                style={{ opacity: opacity2, y: y2 }}
                className="absolute inset-0 flex flex-col items-start justify-center text-left max-w-5xl mx-auto px-10"
            >
                <p className="text-sm font-medium tracking-widest uppercase text-white/45 mb-4">
                    What I Do
                </p>
                <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
                    <span className="bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
                        Building bulletproof
                    </span>
                    <br />
                    <span className="bg-gradient-to-r from-white/70 to-white/40 bg-clip-text text-transparent">
                        software systems.
                    </span>
                </h2>
            </motion.div>

            {/* Section 3 */}
            <motion.div
                style={{ opacity: opacity3, y: y3 }}
                className="absolute inset-0 flex flex-col items-end justify-center text-right max-w-5xl mx-auto px-10"
            >
                <p className="text-sm font-medium tracking-widest uppercase text-white/40 mb-4">
                    My Impact
                </p>
                <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
                    <span className="bg-gradient-to-l from-white to-white/70 bg-clip-text text-transparent">
                        4+ years ensuring
                    </span>
                    <br />
                    <span className="bg-gradient-to-l from-white/70 to-white/40 bg-clip-text text-transparent">
                        quality at scale.
                    </span>
                </h2>
            </motion.div>

        </div>
    );
}
