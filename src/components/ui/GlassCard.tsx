'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { ReactNode } from 'react';

interface GlassCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
    children: ReactNode;
    variant?: 'default' | 'dark' | 'warm' | 'gold';
    hover?: boolean;
    glow?: boolean;
    className?: string;
}

const variants = {
    default: 'bg-white/80 dark:bg-white/5',
    dark: 'bg-night-900/80 dark:bg-night-950/90',
    warm: 'bg-warm-100/90 dark:bg-warm-900/20',
    gold: 'bg-gold-50/80 dark:bg-gold-950/20',
};

export default function GlassCard({
    children,
    variant = 'default',
    hover = true,
    glow = false,
    className = '',
    ...props
}: GlassCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            whileHover={hover ? {
                y: -4,
                scale: 1.02,
                transition: { duration: 0.3 }
            } : undefined}
            className={`
        relative overflow-hidden
        ${variants[variant]}
        backdrop-blur-xl
        border border-white/20 dark:border-white/10
        rounded-3xl
        shadow-lg
        transition-shadow duration-300
        ${hover ? 'hover:shadow-xl' : ''}
        ${glow ? 'hover:shadow-glow-gold' : ''}
        ${className}
      `}
            {...props}
        >
            {/* Gradient overlay on top */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />

            {/* Content */}
            <div className="relative z-10">
                {children}
            </div>

            {/* Subtle border highlight */}
            <div className="absolute inset-0 rounded-3xl border border-white/5 pointer-events-none" />
        </motion.div>
    );
}
