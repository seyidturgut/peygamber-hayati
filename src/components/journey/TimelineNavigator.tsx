'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface TimelineStage {
    id: string;
    title: string;
    year: string;
}

interface TimelineNavigatorProps {
    stages: TimelineStage[];
    activeStage: string;
    onStageClick: (id: string) => void;
    title: string;
}

export default function TimelineNavigator({
    stages,
    activeStage,
    onStageClick,
    title,
}: TimelineNavigatorProps) {
    const [hoveredStage, setHoveredStage] = useState<string | null>(null);

    const handleClick = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        onStageClick(id);
    };

    const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick(id);
        }
    };

    return (
        <nav
            className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 hidden md:block"
            aria-label={title}
        >
            <div className="relative flex flex-col items-center gap-3 p-3 rounded-full backdrop-blur-xl bg-white/10 dark:bg-black/30 border border-white/20">
                {/* Vertical line */}
                <div className="absolute inset-y-6 left-1/2 w-0.5 bg-white/20 -translate-x-1/2" />

                {stages.map((stage, index) => {
                    const isActive = activeStage === stage.id;
                    const isHovered = hoveredStage === stage.id;

                    return (
                        <div key={stage.id} className="relative z-10">
                            {/* Tooltip */}
                            {isHovered && (
                                <motion.div
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 10 }}
                                    className="absolute right-full mr-4 top-1/2 -translate-y-1/2 whitespace-nowrap"
                                >
                                    <div className="px-3 py-2 rounded-lg backdrop-blur-xl bg-white/20 dark:bg-black/40 border border-white/20 text-white text-sm font-medium shadow-lg">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs text-white/60">{stage.year}</span>
                                            <span>|</span>
                                            <span>{stage.title}</span>
                                        </div>
                                    </div>
                                    {/* Arrow */}
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-2 h-2 rotate-45 bg-white/20 dark:bg-black/40 border-r border-t border-white/20" />
                                </motion.div>
                            )}

                            {/* Dot button */}
                            <button
                                onClick={() => handleClick(stage.id)}
                                onKeyDown={(e) => handleKeyDown(e, stage.id)}
                                onMouseEnter={() => setHoveredStage(stage.id)}
                                onMouseLeave={() => setHoveredStage(null)}
                                onFocus={() => setHoveredStage(stage.id)}
                                onBlur={() => setHoveredStage(null)}
                                className={`
                  relative w-4 h-4 rounded-full transition-all duration-300
                  focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent
                  ${isActive
                                        ? 'bg-primary-500 scale-125 shadow-lg shadow-primary-500/50'
                                        : 'bg-white/40 hover:bg-white/60 hover:scale-110'
                                    }
                `}
                                aria-label={`${stage.title} - ${stage.year}`}
                                aria-current={isActive ? 'step' : undefined}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="activeIndicator"
                                        className="absolute inset-0 rounded-full ring-2 ring-primary-400 ring-offset-2 ring-offset-transparent"
                                    />
                                )}
                            </button>
                        </div>
                    );
                })}
            </div>
        </nav>
    );
}
