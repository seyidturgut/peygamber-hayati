'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { MapLocation, categoryColors, categoryNames } from '@/data/mapLocations';

interface DetailsPanelProps {
    location: MapLocation | null;
    onClose: () => void;
    isMobile?: boolean;
}

export default function DetailsPanel({ location, onClose, isMobile = false }: DetailsPanelProps) {
    if (!location) return null;

    const colors = categoryColors[location.category];

    const panelVariants = isMobile
        ? {
            initial: { y: '100%' },
            animate: { y: 0 },
            exit: { y: '100%' },
        }
        : {
            initial: { x: '100%', opacity: 0 },
            animate: { x: 0, opacity: 1 },
            exit: { x: '100%', opacity: 0 },
        };

    return (
        <AnimatePresence>
            <motion.div
                key={location.id}
                {...panelVariants}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className={`
          ${isMobile
                        ? 'fixed inset-x-0 bottom-0 max-h-[70vh] rounded-t-3xl'
                        : 'h-full overflow-hidden rounded-3xl'
                    }
          bg-[var(--color-card)] backdrop-blur-xl
          border border-[var(--color-border)]
          shadow-2xl
        `}
            >
                {/* Header */}
                <div className={`sticky top-0 z-10 px-6 py-4 ${isMobile ? 'pt-2' : ''} bg-[var(--color-card)]/90 backdrop-blur-xl border-b border-[var(--color-border)]`}>
                    {/* Mobile drag handle */}
                    {isMobile && (
                        <div className="w-12 h-1 rounded-full bg-[var(--color-muted-foreground)]/30 mx-auto mb-4" />
                    )}

                    <div className="flex items-start justify-between gap-4">
                        <div>
                            {/* Category badge */}
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${colors.bg} text-white mb-2`}>
                                {categoryNames[location.category]}
                            </span>

                            {/* Title */}
                            <h2 className="text-2xl font-display font-bold text-[var(--color-foreground)]">
                                {location.name}
                            </h2>

                            {/* Arabic name */}
                            <p className="text-lg text-[var(--color-muted-foreground)] font-amiri">
                                {location.arabicName}
                            </p>

                            {/* Year */}
                            {location.year && (
                                <p className="text-sm text-[var(--color-muted-foreground)] mt-1">
                                    📅 {location.year}
                                </p>
                            )}
                        </div>

                        {/* Close button */}
                        <button
                            onClick={onClose}
                            className="p-2 rounded-full hover:bg-[var(--color-muted)] transition-colors"
                            aria-label="Kapat"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className={`overflow-y-auto ${isMobile ? 'max-h-[calc(70vh-120px)]' : 'h-[calc(100%-120px)]'} p-6 space-y-6`}>
                    {/* Description */}
                    <div>
                        <p className="text-[var(--color-foreground)] leading-relaxed">
                            {location.detailedDescription}
                        </p>
                    </div>

                    {/* Related Events */}
                    <div>
                        <h3 className="flex items-center gap-2 text-lg font-semibold mb-3">
                            <span className="text-xl">📜</span>
                            Önemli Olaylar
                        </h3>
                        <ul className="space-y-2">
                            {location.relatedEvents.map((event, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 * i }}
                                    className="flex items-start gap-3 text-[var(--color-muted-foreground)]"
                                >
                                    <span className={`${colors.text} mt-1`}>•</span>
                                    <span>{event}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </div>

                    {/* Lessons */}
                    <div>
                        <h3 className="flex items-center gap-2 text-lg font-semibold mb-3">
                            <span className="text-xl">💡</span>
                            Öğrendiklerimiz
                        </h3>
                        <div className="space-y-2">
                            {location.lessons.map((lesson, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.15 + 0.1 * i }}
                                    className="p-3 rounded-xl bg-[var(--color-muted)]/50"
                                >
                                    <span className="text-[var(--color-foreground)]">{lesson}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Related Verses */}
                    {location.relatedVerses && (
                        <div className="p-4 rounded-xl bg-primary-500/10 border border-primary-500/20">
                            <h4 className="flex items-center gap-2 font-semibold text-primary-600 dark:text-primary-400 mb-2">
                                <span>📖</span>
                                İlgili Ayetler
                            </h4>
                            <p className="text-[var(--color-muted-foreground)]">{location.relatedVerses}</p>
                        </div>
                    )}

                    {/* Related Hadith */}
                    {location.relatedHadith && (
                        <div className="p-4 rounded-xl bg-secondary-500/10 border border-secondary-500/20">
                            <h4 className="flex items-center gap-2 font-semibold text-secondary-600 dark:text-secondary-400 mb-2">
                                <span>🕌</span>
                                İlgili Hadis
                            </h4>
                            <p className="text-[var(--color-muted-foreground)] italic">"{location.relatedHadith}"</p>
                        </div>
                    )}

                    {/* Links */}
                    <div className="pt-4 border-t border-[var(--color-border)]">
                        <p className="text-sm text-[var(--color-muted-foreground)] mb-3">Daha Fazla Keşfet</p>
                        <div className="flex flex-wrap gap-2">
                            <a
                                href={`/yolculuk#${location.id}`}
                                className="px-4 py-2 rounded-full text-sm font-medium bg-[var(--color-primary)]/10 text-[var(--color-primary)] hover:bg-[var(--color-primary)]/20 transition-colors"
                            >
                                Yolculuk'ta Oku →
                            </a>
                        </div>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
