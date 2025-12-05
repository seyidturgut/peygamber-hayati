'use client';

import { motion } from 'framer-motion';
import { Hadith, categoryInfo } from '@/data/hadithData';

interface HadithCardProps {
    hadith: Hadith;
    index?: number;
}

export default function HadithCard({ hadith, index = 0 }: HadithCardProps) {
    const category = categoryInfo[hadith.category];

    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="group relative overflow-hidden rounded-3xl"
        >
            {/* Glassmorphism background */}
            <div className="absolute inset-0 bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-3xl" />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Content */}
            <div className="relative p-6 flex flex-col h-full">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                    {/* Category badge */}
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-white ${category.color}`}>
                        <span>{category.icon}</span>
                        <span>{category.name}</span>
                    </span>

                    {/* Decorative icon */}
                    <div className="text-3xl opacity-20 group-hover:opacity-40 transition-opacity">
                        🏮
                    </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-display font-semibold text-[var(--color-foreground)] mb-3">
                    {hadith.title}
                </h3>

                {/* Hadith text */}
                <blockquote className="flex-1 text-[var(--color-muted-foreground)] leading-relaxed mb-4 italic">
                    "{hadith.text}"
                </blockquote>

                {/* Source */}
                <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--color-muted-foreground)]">
                        📖 {hadith.source}
                    </span>
                    {hadith.narrator && (
                        <span className="text-[var(--color-muted-foreground)] opacity-70">
                            {hadith.narrator}
                        </span>
                    )}
                </div>

                {/* Decorative border glow on hover */}
                <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-primary-500/30 transition-colors duration-300 pointer-events-none" />
            </div>
        </motion.article>
    );
}
