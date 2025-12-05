'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

type BackgroundVariant = 'night' | 'desert' | 'medina' | 'golden';

interface JourneySectionProps {
    id: string;
    title: string;
    year: string;
    period: string;
    summary: string;
    wisdomHighlights: string[];
    modernTakeaways: string[];
    backgroundVariant: BackgroundVariant;
    index: number;
    onReadMore?: () => void;
    onRelatedHadith?: () => void;
    onRelatedVerses?: () => void;
    actions: {
        readMore: string;
        relatedHadith: string;
        relatedVerses: string;
    };
}

const backgrounds: Record<BackgroundVariant, string> = {
    night: 'bg-[#0d1b2a]',
    desert: 'bg-[#2a1f0d]',
    medina: 'bg-[#0d2a1f]',
    golden: 'bg-[#2a250d]',
};

export default function JourneySection({
    id,
    title,
    year,
    period,
    summary,
    wisdomHighlights,
    modernTakeaways,
    backgroundVariant,
    index,
    actions,
}: JourneySectionProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section
            ref={ref}
            id={id}
            className={`min-h-screen flex items-center py-16 ${backgrounds[backgroundVariant]}`}
            aria-labelledby={`${id}-title`}
        >
            <div className="container px-4 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-10"
                >
                    {/* Section Number */}
                    <div className="text-6xl font-bold text-white/10 mb-4">
                        {String(index + 1).padStart(2, '0')}
                    </div>

                    {/* Year & Period */}
                    <div className="flex items-center gap-3 mb-4">
                        <span className="text-2xl font-bold text-white">{year}</span>
                        <span className="text-white/40">|</span>
                        <span className="text-white/60">{period}</span>
                    </div>

                    {/* Title */}
                    <h2
                        id={`${id}-title`}
                        className="text-2xl md:text-4xl font-bold text-white mb-6"
                    >
                        {title}
                    </h2>

                    {/* Summary */}
                    <p className="text-lg text-white/80 leading-relaxed mb-8">
                        {summary}
                    </p>

                    {/* Two Columns */}
                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                        {/* Wisdom */}
                        <div>
                            <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
                                <span>💎</span>
                                <span>Hikmetler</span>
                            </h3>
                            <ul className="space-y-2">
                                {wisdomHighlights.map((item, i) => (
                                    <li key={i} className="flex items-start gap-2 text-white/70">
                                        <span className="text-emerald-400 mt-1">•</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Modern */}
                        <div>
                            <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
                                <span>🌟</span>
                                <span>Bugüne Bakan Yönü</span>
                            </h3>
                            <ul className="space-y-2">
                                {modernTakeaways.map((item, i) => (
                                    <li key={i} className="flex items-start gap-2 text-white/70">
                                        <span className="text-amber-400 mt-1">•</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-3">
                        <button className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors">
                            {actions.readMore}
                        </button>
                        <button className="px-5 py-2.5 rounded-full bg-emerald-600/30 hover:bg-emerald-600/50 text-white text-sm font-medium transition-colors">
                            {actions.relatedHadith}
                        </button>
                        <button className="px-5 py-2.5 rounded-full bg-amber-600/30 hover:bg-amber-600/50 text-white text-sm font-medium transition-colors">
                            {actions.relatedVerses}
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
