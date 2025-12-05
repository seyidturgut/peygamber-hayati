import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import SeerahMap from '@/components/map/SeerahMap';

type Props = {
    params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'map.metadata' });

    const baseUrl = 'https://siyerinebi.com';
    const localePath = locale === 'tr' ? '' : `/${locale}`;

    return {
        title: t('title'),
        description: t('description'),
        alternates: {
            canonical: `${baseUrl}${localePath}/harita`,
            languages: {
                'tr': `${baseUrl}/harita`,
                'en': `${baseUrl}/en/harita`,
                'ar': `${baseUrl}/ar/harita`,
                'fr': `${baseUrl}/fr/harita`,
                'de': `${baseUrl}/de/harita`,
            },
        },
        openGraph: {
            title: t('title'),
            description: t('description'),
            url: `${baseUrl}${localePath}/harita`,
            type: 'website',
            locale: locale,
        },
    };
}

export default async function MapPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);

    const t = await getTranslations({ locale, namespace: 'map' });

    // JSON-LD Structured Data
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: t('metadata.title'),
        description: t('metadata.description'),
        mainEntity: {
            '@type': 'Place',
            name: 'Sacred Islamic Sites',
            description: 'Key locations in the life of Prophet Muhammad ﷺ',
            geo: {
                '@type': 'GeoCoordinates',
                latitude: 21.4225,
                longitude: 39.8262,
            },
        },
        isPartOf: {
            '@type': 'WebSite',
            name: 'Siyer-i Nebi',
            url: 'https://siyerinebi.com',
        },
    };

    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: t('breadcrumb.home'),
                item: 'https://siyerinebi.com',
            },
            {
                '@type': 'ListItem',
                position: 2,
                name: t('metadata.title'),
                item: `https://siyerinebi.com${locale === 'tr' ? '' : `/${locale}`}/harita`,
            },
        ],
    };

    return (
        <>
            {/* JSON-LD Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />

            {/* Page Content */}
            <div className="min-h-screen bg-gradient-to-br from-slate-950 via-primary-950 to-slate-900">
                {/* Hero Section */}
                <section className="container py-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                        {t('hero.title')}
                    </h1>
                    <p className="text-lg text-white/70 max-w-2xl mx-auto">
                        {t('hero.description')}
                    </p>
                </section>

                {/* Map Section */}
                <section className="container pb-12">
                    <div className="h-[600px] lg:h-[700px]">
                        <SeerahMap />
                    </div>
                </section>

                {/* Info Section */}
                <section className="container pb-16">
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                            <div className="text-3xl mb-3">🕋</div>
                            <h3 className="text-lg font-semibold text-white mb-2">{t('info.sacred.title')}</h3>
                            <p className="text-white/60 text-sm">{t('info.sacred.description')}</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                            <div className="text-3xl mb-3">🛤️</div>
                            <h3 className="text-lg font-semibold text-white mb-2">{t('info.hijrah.title')}</h3>
                            <p className="text-white/60 text-sm">{t('info.hijrah.description')}</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                            <div className="text-3xl mb-3">⚔️</div>
                            <h3 className="text-lg font-semibold text-white mb-2">{t('info.battles.title')}</h3>
                            <p className="text-white/60 text-sm">{t('info.battles.description')}</p>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}
