'use client';

import { motion } from 'framer-motion';
import { KidsStory } from '@/data/kidsStories';

interface StoryCardProps {
    story: KidsStory;
    index: number;
    lessonLabel: string;
}

export default function StoryCard({ story, index, lessonLabel }: StoryCardProps) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.5 }}
            className="group"
        >
            <div className={`relative overflow-hidden rounded-[2rem] ${story.color} shadow-xl`}>
                {/* Decorative shapes */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

                {/* Content */}
                <div className="relative p-8">
                    {/* Emoji icon */}
                    <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        className="text-6xl mb-4"
                    >
                        {story.emoji}
                    </motion.div>

                    {/* Title */}
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
                        {story.title}
                    </h2>

                    {/* Story text - larger and more readable */}
                    <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-6">
                        {story.story}
                    </p>

                    {/* Lesson box */}
                    <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-5">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-2xl">💡</span>
                            <span className="font-bold text-white text-lg">{lessonLabel}</span>
                        </div>
                        <p className="text-white font-medium text-lg">
                            {story.lesson}
                        </p>
                    </div>
                </div>
            </div>
        </motion.article>
    );
}
