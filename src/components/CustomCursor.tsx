"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
    const [isHovering, setIsHovering] = useState(false);
    const [isClicking, setIsClicking] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const cursorX = useSpring(0, { damping: 25, stiffness: 300, mass: 0.5 });
    const cursorY = useSpring(0, { damping: 25, stiffness: 300, mass: 0.5 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseDown = () => setIsClicking(true);
        const handleMouseUp = () => setIsClicking(false);
        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseEnter = () => setIsVisible(true);

        // Detect hoverable elements
        const addHoverListeners = () => {
            const interactiveElements = document.querySelectorAll(
                "a, button, [role='button'], input, textarea, select, [data-cursor-hover]"
            );
            interactiveElements.forEach((el) => {
                el.addEventListener("mouseenter", () => setIsHovering(true));
                el.addEventListener("mouseleave", () => setIsHovering(false));
            });
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mousedown", handleMouseDown);
        window.addEventListener("mouseup", handleMouseUp);
        document.body.addEventListener("mouseleave", handleMouseLeave);
        document.body.addEventListener("mouseenter", handleMouseEnter);

        // Run after a short delay to catch dynamically rendered elements
        const timer = setTimeout(addHoverListeners, 1000);

        // Use MutationObserver to catch new elements
        const observer = new MutationObserver(() => {
            addHoverListeners();
        });
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mousedown", handleMouseDown);
            window.removeEventListener("mouseup", handleMouseUp);
            document.body.removeEventListener("mouseleave", handleMouseLeave);
            document.body.removeEventListener("mouseenter", handleMouseEnter);
            clearTimeout(timer);
            observer.disconnect();
        };
    }, [cursorX, cursorY, isVisible]);

    // Hide on touch devices
    if (typeof window !== "undefined" && "ontouchstart" in window) return null;

    return (
        <>
            {/* Main dot cursor */}
            <motion.div
                style={{ x: cursorX, y: cursorY }}
                className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-difference"
                animate={{
                    width: isHovering ? 56 : isClicking ? 10 : 14,
                    height: isHovering ? 56 : isClicking ? 10 : 14,
                    opacity: isVisible ? 1 : 0,
                }}
                transition={{ type: "spring", damping: 20, stiffness: 300 }}
            >
                <div
                    className="w-full h-full rounded-full -translate-x-1/2 -translate-y-1/2"
                    style={{
                        background: isHovering
                            ? "rgba(168, 85, 247, 0.4)"
                            : "white",
                        border: isHovering ? "1px solid rgba(168, 85, 247, 0.6)" : "none",
                    }}
                />
            </motion.div>

            {/* Trailing glow */}
            <motion.div
                style={{ x: cursorX, y: cursorY }}
                className="fixed top-0 left-0 z-[9998] pointer-events-none"
                animate={{
                    width: isHovering ? 120 : 80,
                    height: isHovering ? 120 : 80,
                    opacity: isVisible ? 0.15 : 0,
                }}
                transition={{ type: "spring", damping: 30, stiffness: 200 }}
            >
                <div className="w-full h-full rounded-full -translate-x-1/2 -translate-y-1/2 bg-purple-500 blur-[40px]" />
            </motion.div>

            {/* Global cursor hide style */}
            <style jsx global>{`
        @media (pointer: fine) {
          * {
            cursor: none !important;
          }
        }
      `}</style>
        </>
    );
}
