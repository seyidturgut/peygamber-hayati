import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import HadithList from '@/components/hadith/HadithList';
import SeerahInsightCard from '@/components/shared/SeerahInsightCard';
import { hadithList } from '@/data/hadithData';
import { siteConfig } from '@/lib/seo';
import { generateCollectionPageSchema, generateBreadcrumbSchema } from '@/lib/schema';

type Props = {
    params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'hadith.metadata' });

    const localePath = locale === 'tr' ? '' : `/${locale}`;
    const url = `${siteConfig.url}${localePath}/hadisler`;

    return {
        title: t('title'),
        description: t('description'),
        alternates: {
            canonical: `${siteConfig.url}/hadisler`,
            languages: {
                'tr': `${siteConfig.url}/hadisler`,
                'en': `${siteConfig.url}/en/hadisler`,
                'ar': `${siteConfig.url}/ar/hadisler`,
                'fr': `${siteConfig.url}/fr/hadisler`,
                'de': `${siteConfig.url}/de/hadisler`,
                'x-default': `${siteConfig.url}/hadisler`,
            },
        },
        openGraph: {
            title: t('title'),
            description: t('description'),
            url,
            type: 'website',
            locale,
            images: [
                {
                    url: `${siteConfig.url}/images/og-hadith.jpg`,
                    width: 1200,
                    height: 630,
                    alt: t('title'),
                },
            ],
        },
    };
}

export default async function HadithPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: 'hadith' });

    const localePath = locale === 'tr' ? '' : `/${locale}`;

    // Structured Data
    const collectionSchema = generateCollectionPageSchema({
        locale,
        title: t('hero.title'),
        description: t('hero.description'),
        url: `${siteConfig.url}${localePath}/hadisler`,
        itemCount: hadithList.length,
    });

    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: locale === 'tr' ? 'Ana Sayfa' : 'Home', url: siteConfig.url },
        { name: t('hero.title'), url: `${siteConfig.url}${localePath}/hadisler` },
    ]);

    // Example SeerahInsightCard data
    const insightCards = [
        {
            title: locale === 'tr' ? 'Hira Mağarası\'nda İlk Vahiy' : 'First Revelation at Mount Hira',
            icon: '⛰️',
            learn: {
                title: t('insight.learn'),
                content: locale === 'tr'
                    ? 'Peygamberimiz (s.a.v.) 40 yaşında Hira Mağarası\'nda tefekkür ederken Cebrail (a.s.) geldi ve "Oku!" emrini getirdi.'
                    : 'Prophet Muhammad ﷺ was 40 years old when Jibreel came to him in the Cave of Hira with the command "Read!"',
            },
            wisdom: {
                title: t('insight.wisdom'),
                content: locale === 'tr'
                    ? 'Büyük sorumluluklar için hazırlık gerekir. Tefekkür ve yalnızlık, kalbi hakikate hazırlar.'
                    : 'Great responsibilities require preparation. Contemplation and solitude prepare the heart for truth.',
            },
            today: {
                title: t('insight.today'),
                content: locale === 'tr'
                    ? 'Günlük hayatın koşuşturmacasında düşünmeye ve okumaya zaman ayırmalıyız.'
                    : 'In the rush of daily life, we should make time for thinking and reading.',
            },
        },
        {
            title: locale === 'tr' ? 'Hudeybiye Barış Antlaşması' : 'Treaty of Hudaybiyyah',
            icon: '🕊️',
            learn: {
                title: t('insight.learn'),
                content: locale === 'tr'
                    ? 'H. 6. yılda Müslümanlar umre için Mekke\'ye giderken Kureyş tarafından durduruldu.'
                    : 'In the 6th year of Hijra, Muslims were stopped by Quraysh on their way to Mecca for Umrah.',
            },
            wisdom: {
                title: t('insight.wisdom'),
                content: locale === 'tr'
                    ? 'Sabır ve strateji, anlık zaferlerden daha kalıcı sonuçlar doğurur.'
                    : 'Patience and strategy bring more lasting results than instant victories.',
            },
            today: {
                title: t('insight.today'),
                content: locale === 'tr'
                    ? 'Hayatta bazen geri adım atmak ilerlemenin ta kendisi olabilir.'
                    : 'Sometimes stepping back is the very act of moving forward.',
            },
        },
    ];

    return (
        <div className="min-h-screen bg-[var(--color-background)]">
            {/* JSON-LD Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify([collectionSchema, breadcrumbSchema]) }}
            />

            {/* Hero Section */}
            <section className="container py-12 text-center">
                <h1 className="text-4xl md:text-5xl font-display font-bold text-[var(--color-foreground)] mb-4">
                    {t('hero.title')}
                </h1>
                <p className="text-lg text-[var(--color-muted-foreground)] max-w-2xl mx-auto">
                    {t('hero.description')}
                </p>
            </section>

            {/* Hadith Cards Section */}
            <section className="container pb-12">
                <HadithList
                    searchPlaceholder={t('search')}
                    allCategoriesText={t('allCategories')}
                />
            </section>

            {/* SeerahInsight Section */}
            <section className="container pb-16">
                <h2 className="text-2xl font-display font-bold text-[var(--color-foreground)] mb-6">
                    {t('insightSection.title')}
                </h2>
                <div className="grid gap-6 lg:grid-cols-2">
                    {insightCards.map((card, index) => (
                        <SeerahInsightCard key={index} {...card} />
                    ))}
                </div>
            </section>
        </div>
    );
}
