'use client';

import { motion } from 'framer-motion';

interface SeerahInsightCardProps {
    title: string;
    learn: {
        title: string;
        content: string;
    };
    wisdom: {
        title: string;
        content: string;
    };
    today: {
        title: string;
        content: string;
    };
    icon?: string;
}

export default function SeerahInsightCard({
    title,
    learn,
    wisdom,
    today,
    icon = '📖',
}: SeerahInsightCardProps) {
    const sections = [
        { key: 'learn', data: learn, icon: '📚', gradient: 'from-blue-500 to-cyan-500' },
        { key: 'wisdom', data: wisdom, icon: '💎', gradient: 'from-purple-500 to-pink-500' },
        { key: 'today', data: today, icon: '🌟', gradient: 'from-amber-500 to-orange-500' },
    ];

    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10"
        >
            {/* Header */}
            <div className="p-6 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                    <span className="text-3xl">{icon}</span>
                    <h2 className="text-xl font-display font-bold text-white">{title}</h2>
                </div>
            </div>

            {/* Three sections */}
            <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
                {sections.map((section, index) => (
                    <motion.div
                        key={section.key}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + index * 0.1 }}
                        className="p-5 group hover:bg-white/5 transition-colors"
                    >
                        {/* Section header */}
                        <div className="flex items-center gap-2 mb-3">
                            <span className={`w-8 h-8 rounded-lg bg-gradient-to-br ${section.gradient} flex items-center justify-center text-sm`}>
                                {section.icon}
                            </span>
                            <h3 className="font-semibold text-white text-sm uppercase tracking-wide">
                                {section.data.title}
                            </h3>
                        </div>

                        {/* Section content */}
                        <p className="text-white/70 text-sm leading-relaxed">
                            {section.data.content}
                        </p>
                    </motion.div>
                ))}
            </div>
        </motion.article>
    );
}
