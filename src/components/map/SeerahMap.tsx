'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { mapLocations, MapLocation, categoryColors, categoryNames, LocationCategory } from '@/data/mapLocations';
import LocationMarker from './LocationMarker';
import DetailsPanel from './DetailsPanel';

export default function SeerahMap() {
    const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null);
    const [activeFilter, setActiveFilter] = useState<LocationCategory | 'all'>('all');
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const filteredLocations = activeFilter === 'all'
        ? mapLocations
        : mapLocations.filter(loc => loc.category === activeFilter);

    const categories: (LocationCategory | 'all')[] = ['all', 'revelation', 'hijrah', 'battle', 'sacred', 'farewell'];

    return (
        <div className="h-full flex flex-col lg:flex-row gap-6">
            {/* Map Section */}
            <div className={`flex-1 flex flex-col ${selectedLocation && !isMobile ? 'lg:flex-[2]' : ''}`}>
                {/* Category Filters */}
                <div className="flex flex-wrap gap-2 mb-4 px-1">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveFilter(cat)}
                            className={`
                px-4 py-2 rounded-full text-sm font-medium transition-all
                ${activeFilter === cat
                                    ? cat === 'all'
                                        ? 'bg-white text-neutral-900'
                                        : `${categoryColors[cat as LocationCategory].bg} text-white`
                                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                                }
              `}
                        >
                            {cat === 'all' ? 'Tümü' : categoryNames[cat as LocationCategory]}
                        </button>
                    ))}
                </div>

                {/* Map Container */}
                <div className="relative flex-1 min-h-[400px] lg:min-h-0 rounded-3xl overflow-hidden">
                    {/* Map Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-950 via-yellow-950 to-orange-950">
                        {/* Desert pattern */}
                        <div className="absolute inset-0 opacity-30">
                            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                                <defs>
                                    <pattern id="desert" width="100" height="100" patternUnits="userSpaceOnUse">
                                        <circle cx="50" cy="50" r="1" fill="rgba(255,255,255,0.1)" />
                                    </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#desert)" />
                            </svg>
                        </div>

                        {/* Abstract geographic shapes */}
                        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                            {/* Mountains/hills abstraction */}
                            <path d="M0 60 Q 20 40, 40 55 T 80 50 T 100 60 L 100 100 L 0 100 Z" fill="rgba(139,69,19,0.3)" />
                            <path d="M0 70 Q 30 55, 60 65 T 100 70 L 100 100 L 0 100 Z" fill="rgba(160,82,45,0.2)" />

                            {/* Route lines (Makkah to Madinah) */}
                            <path
                                d="M 50 65 Q 52 50, 55 25"
                                stroke="rgba(255,255,255,0.15)"
                                strokeWidth="0.3"
                                fill="none"
                                strokeDasharray="1,1"
                            />
                        </svg>

                        {/* Compass */}
                        <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-black/20 backdrop-blur-sm border border-white/10 flex items-center justify-center">
                            <span className="text-white/60 text-xs font-bold">N</span>
                        </div>

                        {/* Scale indicator */}
                        <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white/40 text-xs">
                            <div className="w-16 h-0.5 bg-white/40" />
                            <span>~400 km</span>
                        </div>
                    </div>

                    {/* Location Markers */}
                    <AnimatePresence>
                        {filteredLocations.map((location) => (
                            <motion.div
                                key={location.id}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0 }}
                                transition={{ type: 'spring', damping: 20 }}
                            >
                                <LocationMarker
                                    location={location}
                                    isSelected={selectedLocation?.id === location.id}
                                    onClick={() => setSelectedLocation(location)}
                                />
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {/* Legend */}
                    <div className="absolute bottom-4 right-4 p-3 rounded-xl bg-black/30 backdrop-blur-sm border border-white/10">
                        <p className="text-white/60 text-xs mb-2">Kategoriler</p>
                        <div className="space-y-1">
                            {Object.entries(categoryNames).map(([key, name]) => (
                                <div key={key} className="flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full ${categoryColors[key as LocationCategory].bg}`} />
                                    <span className="text-white/70 text-xs">{name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Details Panel - Desktop */}
            {!isMobile && (
                <AnimatePresence mode="wait">
                    {selectedLocation && (
                        <motion.div
                            key="details"
                            initial={{ width: 0, opacity: 0 }}
                            animate={{ width: '400px', opacity: 1 }}
                            exit={{ width: 0, opacity: 0 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="hidden lg:block overflow-hidden"
                        >
                            <DetailsPanel
                                location={selectedLocation}
                                onClose={() => setSelectedLocation(null)}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            )}

            {/* Details Panel - Mobile */}
            {isMobile && (
                <AnimatePresence>
                    {selectedLocation && (
                        <>
                            {/* Backdrop */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setSelectedLocation(null)}
                                className="fixed inset-0 bg-black/50 z-40"
                            />
                            <div className="fixed inset-x-0 bottom-0 z-50">
                                <DetailsPanel
                                    location={selectedLocation}
                                    onClose={() => setSelectedLocation(null)}
                                    isMobile
                                />
                            </div>
                        </>
                    )}
                </AnimatePresence>
            )}
        </div>
    );
}
