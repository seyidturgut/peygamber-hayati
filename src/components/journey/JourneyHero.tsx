'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface JourneyHeroProps {
    title: string;
    subtitle: string;
    scrollHint: string;
}

// Deterministic star positions to avoid hydration mismatch
const starData = [
    { x: 5, y: 10, size: 1.5, duration: 3.5, delay: 0.2 },
    { x: 12, y: 25, size: 2, duration: 4, delay: 0.5 },
    { x: 20, y: 45, size: 1, duration: 3, delay: 0.8 },
    { x: 28, y: 15, size: 2.5, duration: 4.5, delay: 1.1 },
    { x: 35, y: 60, size: 1.5, duration: 3.2, delay: 0.3 },
    { x: 42, y: 30, size: 2, duration: 3.8, delay: 1.5 },
    { x: 50, y: 75, size: 1, duration: 4.2, delay: 0.7 },
    { x: 58, y: 20, size: 2.5, duration: 3.6, delay: 1.8 },
    { x: 65, y: 50, size: 1.5, duration: 4.8, delay: 0.1 },
    { x: 72, y: 35, size: 2, duration: 3.4, delay: 1.2 },
    { x: 80, y: 65, size: 1, duration: 4.1, delay: 0.6 },
    { x: 88, y: 10, size: 2.5, duration: 3.9, delay: 1.6 },
    { x: 95, y: 40, size: 1.5, duration: 4.4, delay: 0.4 },
    { x: 8, y: 70, size: 2, duration: 3.1, delay: 1.9 },
    { x: 15, y: 55, size: 1, duration: 4.6, delay: 0.9 },
    { x: 22, y: 85, size: 2.5, duration: 3.3, delay: 1.3 },
    { x: 30, y: 5, size: 1.5, duration: 4.3, delay: 0 },
    { x: 38, y: 90, size: 2, duration: 3.7, delay: 1.7 },
    { x: 45, y: 22, size: 1, duration: 4.7, delay: 0.5 },
    { x: 52, y: 78, size: 2.5, duration: 3.0, delay: 1.4 },
    { x: 60, y: 42, size: 1.5, duration: 4.0, delay: 1.0 },
    { x: 68, y: 88, size: 2, duration: 3.5, delay: 0.2 },
    { x: 75, y: 18, size: 1, duration: 4.9, delay: 1.8 },
    { x: 82, y: 58, size: 2.5, duration: 3.2, delay: 0.3 },
    { x: 90, y: 28, size: 1.5, duration: 4.5, delay: 1.1 },
];

function Stars() {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return null;
    }

    return (
        <>
            {starData.map((star, i) => (
                <motion.div
                    key={i}
                    className="absolute bg-white rounded-full"
                    style={{
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        width: `${star.size}px`,
                        height: `${star.size}px`,
                    }}
                    animate={{
                        opacity: [0.1, 0.8, 0.1],
                    }}
                    transition={{
                        duration: star.duration,
                        repeat: Infinity,
                        delay: star.delay,
                    }}
                />
            ))}
        </>
    );
}

export default function JourneyHero({ title, subtitle, scrollHint }: JourneyHeroProps) {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-primary-950 to-slate-900">
            {/* Animated background elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {/* Stars */}
                <Stars />

                {/* Glowing orbs */}
                <motion.div
                    className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-[100px]"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
                <motion.div
                    className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-secondary-500/10 rounded-full blur-[80px]"
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />

                {/* Crescent moon */}
                <motion.div
                    className="absolute top-20 right-20 text-8xl opacity-20"
                    animate={{
                        y: [0, -10, 0],
                        rotate: [0, 5, 0],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                >
                    ☪
                </motion.div>
            </div>

            {/* Content */}
            <div className="container relative z-10 text-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                >
                    {/* Main title */}
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6">
                        <span className="bg-gradient-to-r from-primary-400 via-white to-secondary-400 bg-clip-text text-transparent">
                            {title}
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto mb-16"
                    >
                        {subtitle}
                    </motion.p>
                </motion.div>

                {/* Scroll hint */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="absolute bottom-12 left-1/2 -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="flex flex-col items-center gap-3 text-white/50"
                    >
                        <span className="text-sm font-medium">{scrollHint}</span>
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 14l-7 7m0 0l-7-7m7 7V3"
                            />
                        </svg>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
