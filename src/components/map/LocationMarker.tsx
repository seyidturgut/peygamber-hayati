'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { MapLocation, categoryColors } from '@/data/mapLocations';

interface LocationMarkerProps {
    location: MapLocation;
    isSelected: boolean;
    onClick: () => void;
}

const iconMap = {
    kaaba: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.5L19 8v8l-7 3.5L5 16V8l7-3.5z" />
            <rect x="8" y="9" width="8" height="6" rx="1" />
        </svg>
    ),
    mosque: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M12 3c-1.5 2-3 4.5-3 6.5 0 1.93 1.57 3.5 3.5 3.5S16 11.43 16 9.5C16 7.5 14.5 5 12 3z" />
            <path d="M5 14h14v7H5v-7z" />
            <path d="M3 21h18v2H3v-2z" />
        </svg>
    ),
    mountain: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M12 4L2 20h20L12 4zm0 4l5.5 10h-11L12 8z" />
        </svg>
    ),
    cave: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M12 2C6.48 2 2 6.48 2 12v8c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-8c0-5.52-4.48-10-10-10zm-2 15H8v-4h2v4zm4 0h-2v-6h2v6zm4 0h-2v-3h2v3z" />
        </svg>
    ),
    tent: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M12 2L2 22h20L12 2zm0 5l6 13H6l6-13z" />
        </svg>
    ),
    marker: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
        </svg>
    ),
};

export default function LocationMarker({ location, isSelected, onClick }: LocationMarkerProps) {
    const [isHovered, setIsHovered] = useState(false);
    const colors = categoryColors[location.category];

    return (
        <motion.button
            className="absolute group"
            style={{
                left: `${location.coordinates.x}%`,
                top: `${location.coordinates.y}%`,
                transform: 'translate(-50%, -50%)',
            }}
            onClick={onClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.95 }}
            aria-label={location.name}
        >
            {/* Pulse ring */}
            <motion.div
                className={`absolute inset-0 rounded-full ${colors.bg} opacity-30`}
                animate={isSelected ? {
                    scale: [1, 2, 1],
                    opacity: [0.3, 0, 0.3],
                } : {}}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />

            {/* Main marker */}
            <div
                className={`
          relative flex items-center justify-center
          w-10 h-10 rounded-full
          ${isSelected ? colors.bg : 'bg-white/20 backdrop-blur-sm'}
          border-2 ${isSelected ? colors.border : 'border-white/40'}
          text-white shadow-lg
          transition-all duration-300
          ${isSelected ? 'ring-4 ring-white/30' : ''}
        `}
            >
                {iconMap[location.icon]}
            </div>

            {/* Tooltip */}
            {isHovered && !isSelected && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 z-50 whitespace-nowrap"
                >
                    <div className="px-4 py-3 rounded-xl backdrop-blur-xl bg-black/80 border border-white/20 shadow-xl">
                        <div className="text-sm font-semibold text-white mb-1">{location.name}</div>
                        <div className="text-xs text-white/70 max-w-[200px] whitespace-normal">{location.shortSummary}</div>
                        <div className={`text-xs mt-2 ${colors.text}`}>Detaylar için tıklayın</div>
                    </div>
                    {/* Arrow */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-full w-3 h-3 rotate-45 bg-black/80 border-r border-b border-white/20 -mt-1.5" />
                </motion.div>
            )}
        </motion.button>
    );
}
