"use client";

import { useEffect, useRef } from "react";

export default function GradientMesh() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationId: number;
        let time = 0;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        resize();
        window.addEventListener("resize", resize);

        const blobs = [
            { x: 0.3, y: 0.3, r: 300, color: [88, 28, 135], speed: 0.0003, phase: 0 },
            { x: 0.7, y: 0.6, r: 250, color: [59, 7, 100], speed: 0.0004, phase: 2 },
            { x: 0.5, y: 0.8, r: 350, color: [30, 27, 75], speed: 0.0002, phase: 4 },
            { x: 0.2, y: 0.7, r: 200, color: [76, 29, 149], speed: 0.0005, phase: 1 },
        ];

        const animate = () => {
            time++;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            blobs.forEach((blob) => {
                const cx = (blob.x + Math.sin(time * blob.speed + blob.phase) * 0.15) * canvas.width;
                const cy = (blob.y + Math.cos(time * blob.speed * 1.3 + blob.phase) * 0.1) * canvas.height;

                const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, blob.r);
                gradient.addColorStop(0, `rgba(${blob.color.join(",")}, 0.08)`);
                gradient.addColorStop(1, `rgba(${blob.color.join(",")}, 0)`);

                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(cx, cy, blob.r, 0, Math.PI * 2);
                ctx.fill();
            });

            animationId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animationId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-0 pointer-events-none opacity-70"
            aria-hidden="true"
        />
    );
}
