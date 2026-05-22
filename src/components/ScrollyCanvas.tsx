"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import Overlay from "./Overlay";

const FRAME_COUNT = 120; // 0 to 119

function getFrameUrl(index: number) {
    const paddedIndex = index.toString().padStart(3, "0");
    return `/sequence/frame_${paddedIndex}_delay-0.066s.webp`;
}

export default function ScrollyCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Preload all images
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        for (let i = 0; i < FRAME_COUNT; i++) {
            const img = new Image();
            img.src = getFrameUrl(i);
            img.onload = () => {
                loadedCount++;
                if (loadedCount === FRAME_COUNT) {
                    setIsLoaded(true);
                }
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Map scroll progress 0-1 to frame index 0-119
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

    const drawImage = (index: number) => {
        if (!canvasRef.current || images.length === 0 || !images[index]) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];

        // Set canvas dimensions to match inner window size for sharp rendering
        // and to handle display resizing
        if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        // Object-fit: cover logic
        const imgRatio = img.width / img.height;
        const canvasRatio = canvas.width / canvas.height;
        let renderWidth, renderHeight, x, y;

        if (canvasRatio > imgRatio) {
            renderWidth = canvas.width;
            renderHeight = canvas.width / imgRatio;
            x = 0;
            y = (canvas.height - renderHeight) / 2;
        } else {
            renderWidth = canvas.height * imgRatio;
            renderHeight = canvas.height;
            x = (canvas.width - renderWidth) / 2;
            y = 0;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Fill with black to prevent transparent flashes
        ctx.fillStyle = "#121212";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, x, y, renderWidth, renderHeight);
    };

    useMotionValueEvent(frameIndex, "change", (latest) => {
        // Only draw if fully loaded
        if (isLoaded) {
            drawImage(Math.round(latest));
        }
    });

    // Initial draw when loaded or resized
    useEffect(() => {
        if (isLoaded) {
            drawImage(Math.round(frameIndex.get()));

            const handleResize = () => drawImage(Math.round(frameIndex.get()));
            window.addEventListener("resize", handleResize);
            return () => window.removeEventListener("resize", handleResize);
        }
    }, [isLoaded]);

    return (
        <div ref={containerRef} className="relative h-[500vh] w-full bg-[#121212]">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 h-full w-full object-cover"
                />
                {!isLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center text-white/50 text-sm">
                        Loading sequence...
                    </div>
                )}
                <Overlay progress={scrollYProgress} />
            </div>
        </div>
    );
}
