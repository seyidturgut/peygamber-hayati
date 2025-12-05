'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SectionHeaderProps {
    overline?: string;
    title: string | ReactNode;
    description?: string;
    align?: 'left' | 'center' | 'right';
    size?: 'sm' | 'md' | 'lg';
    gradient?: boolean;
    className?: string;
}

export default function SectionHeader({
    overline,
    title,
    description,
    align = 'center',
    size = 'md',
    gradient = false,
    className = '',
}: SectionHeaderProps) {
    const alignClasses = {
        left: 'text-left',
        center: 'text-center mx-auto',
        right: 'text-right ml-auto',
    };

    const titleSizes = {
        sm: 'text-2xl md:text-3xl',
        md: 'text-3xl md:text-4xl lg:text-5xl',
        lg: 'text-4xl md:text-5xl lg:text-6xl',
    };

    return (
        <motion.header
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`max-w-3xl mb-12 ${alignClasses[align]} ${className}`}
        >
            {/* Overline */}
            {overline && (
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 rounded-full text-sm font-medium bg-gold-500/10 text-gold-600 dark:text-gold-400 border border-gold-500/20"
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
                    {overline}
                </motion.span>
            )}

            {/* Title */}
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className={`
          font-display font-bold tracking-tight
          ${titleSizes[size]}
          ${gradient
                        ? 'bg-gradient-to-r from-emerald-600 via-gold-500 to-emerald-600 dark:from-emerald-400 dark:via-gold-400 dark:to-emerald-400 bg-clip-text text-transparent'
                        : 'text-night-900 dark:text-warm-100'
                    }
        `}
            >
                {title}
            </motion.h2>

            {/* Description */}
            {description && (
                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="mt-4 text-lg md:text-xl text-night-700 dark:text-warm-300 leading-relaxed"
                >
                    {description}
                </motion.p>
            )}
        </motion.header>
    );
}
