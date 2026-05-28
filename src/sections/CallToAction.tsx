'use client';

import { motion, useAnimate, AnimationPlaybackControls } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function CallToAction() {
    const [isHovered, setIsHovered] = useState(false);
    const [scope, animate] = useAnimate();
    const animation = useRef<AnimationPlaybackControls | null>(null);
    
    // State melacak posisi kursor
    const [mouseX, setMouseX] = useState(0);
    const [mouseY, setMouseY] = useState(0);
    const containerRef = useRef<HTMLElement>(null);

    // Sliding Infinite Loop ke kiri
    useEffect(() => {
        animation.current = animate(
            scope.current,
            { x: "-50%" },
            { duration: 30, ease: "linear", repeat: Infinity }
        );
    }, [animate, scope]);

    // Melambat saat di-hover
    useEffect(() => {
        if (animation.current) {
            animation.current.speed = isHovered ? 0.5 : 1;
        }
    }, [isHovered]);

    // Fungsi mendapatkan koordinat X dan Y saat mouse bergerak di dalam section
    const handleMouseMove = (e: React.MouseEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        setMouseX(e.clientX - rect.left);
        setMouseY(e.clientY - rect.top);
    };

    return (
        <section 
            className="py-24 overflow-hidden relative cursor-pointer"
            ref={containerRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onMouseMove={handleMouseMove}
        >
            {/* Custom Cursor Tooltip "Yes, please" */}
            {isHovered && (
                <motion.div
                    className="absolute z-50 pointer-events-none bg-white text-neutral-950 px-3 py-1.5 rounded-full font-medium shadow-xl text-sm flex items-center justify-center whitespace-nowrap"
                    animate={{
                        x: mouseX + 15, // Tambah 15px agar tidak menutupi kursor asli
                        y: mouseY + 15,
                    }}
                    transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
                >
                    Yes, please 😆
                </motion.div>
            )}

            {/* Marquee Text */}
            <div className="flex">
                <motion.div 
                    ref={scope} 
                    className={`flex flex-none gap-16 pr-16 text-7xl md:text-8xl font-medium transition-colors duration-500 ${isHovered ? 'text-lime-400' : 'text-white'}`}
                >
                    {/* Render 10 kali agar cukup panjang untuk membentuk efek infinite loop tanpa terputus */}
                    {Array.from({ length: 10 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-16">
                            <span className="text-lime-400 text-7xl">&#10038;</span>
                            <span>Try it for free</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}