'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { hadithList, categoryInfo, HadithCategory } from '@/data/hadithData';
import HadithCard from './HadithCard';

interface HadithListProps {
    searchPlaceholder?: string;
    allCategoriesText?: string;
}

export default function HadithList({
    searchPlaceholder = 'Hadis ara...',
    allCategoriesText = 'Tümü'
}: HadithListProps) {
    const [selectedCategory, setSelectedCategory] = useState<HadithCategory | 'all'>('all');
    const [searchQuery, setSearchQuery] = useState('');

    const categories: (HadithCategory | 'all')[] = ['all', ...Object.keys(categoryInfo) as HadithCategory[]];

    const filteredHadiths = useMemo(() => {
        return hadithList.filter(hadith => {
            const matchesCategory = selectedCategory === 'all' || hadith.category === selectedCategory;
            const matchesSearch = searchQuery === '' ||
                hadith.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                hadith.text.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [selectedCategory, searchQuery]);

    return (
        <div className="space-y-6">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
                {/* Search */}
                <div className="relative flex-1">
                    <input
                        type="text"
                        placeholder={searchPlaceholder}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-4 py-3 pl-10 rounded-xl bg-white/10 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10 text-[var(--color-foreground)] placeholder:text-[var(--color-muted-foreground)] focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                    />
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-muted-foreground)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>

                {/* Category chips */}
                <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`
                px-4 py-2 rounded-full text-sm font-medium transition-all
                ${selectedCategory === cat
                                    ? cat === 'all'
                                        ? 'bg-white text-neutral-900'
                                        : `${categoryInfo[cat].color} text-white`
                                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                                }
              `}
                        >
                            {cat === 'all' ? allCategoriesText : (
                                <span className="flex items-center gap-1.5">
                                    <span>{categoryInfo[cat].icon}</span>
                                    <span>{categoryInfo[cat].name}</span>
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Results count */}
            <p className="text-sm text-white/60">
                {filteredHadiths.length} hadis bulundu
            </p>

            {/* Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                    {filteredHadiths.map((hadith, index) => (
                        <motion.div
                            key={hadith.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                        >
                            <HadithCard hadith={hadith} index={index} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Empty state */}
            {filteredHadiths.length === 0 && (
                <div className="text-center py-12">
                    <div className="text-4xl mb-4">🔍</div>
                    <p className="text-white/60">Aradığınız kriterlere uygun hadis bulunamadı.</p>
                </div>
            )}
        </div>
    );
}
