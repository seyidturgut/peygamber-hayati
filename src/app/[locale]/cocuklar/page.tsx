import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { kidsStories } from '@/data/kidsStories';
import StoryCard from '@/components/kids/StoryCard';

type Props = {
    params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'kids.metadata' });

    return {
        title: t('title'),
        description: t('description'),
    };
}

export default async function KidsPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: 'kids' });

    return (
        <div className="min-h-screen bg-gradient-to-b from-sky-100 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-indigo-950 dark:to-slate-900">
            {/* Fun header with larger typography */}
            <section className="container py-12 text-center">
                {/* Animated emojis */}
                <div className="flex justify-center gap-4 mb-6 text-5xl">
                    <span className="animate-bounce" style={{ animationDelay: '0ms' }}>⭐</span>
                    <span className="animate-bounce" style={{ animationDelay: '100ms' }}>🌙</span>
                    <span className="animate-bounce" style={{ animationDelay: '200ms' }}>✨</span>
                </div>

                <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500 bg-clip-text text-transparent">
                    {t('hero.title')}
                </h1>

                <p className="text-xl md:text-2xl text-slate-600 dark:text-white/70 max-w-2xl mx-auto">
                    {t('hero.description')}
                </p>
            </section>

            {/* Stories grid with more spacing */}
            <section className="container pb-16">
                <div className="grid gap-8 md:gap-10 lg:grid-cols-2">
                    {kidsStories.map((story, index) => (
                        <StoryCard
                            key={story.id}
                            story={story}
                            index={index}
                            lessonLabel={t('lessonLabel')}
                        />
                    ))}
                </div>
            </section>

            {/* Fun footer */}
            <section className="container pb-12 text-center">
                <div className="inline-flex items-center gap-3 px-6 py-4 rounded-full bg-white/80 dark:bg-white/10 backdrop-blur-sm shadow-lg">
                    <span className="text-3xl">🤲</span>
                    <p className="text-lg font-medium text-slate-700 dark:text-white/80">
                        {t('footer')}
                    </p>
                </div>
            </section>
        </div>
    );
}
