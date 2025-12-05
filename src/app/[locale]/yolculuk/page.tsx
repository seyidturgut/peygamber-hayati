import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import JourneyClient from '@/components/journey/JourneyClient';

type Props = {
    params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'journey.metadata' });

    const baseUrl = 'https://siyerinebi.com';
    const localePath = locale === 'tr' ? '' : `/${locale}`;

    return {
        title: t('title'),
        description: t('description'),
        alternates: {
            canonical: `${baseUrl}${localePath}/yolculuk`,
            languages: {
                'tr': `${baseUrl}/yolculuk`,
                'en': `${baseUrl}/en/yolculuk`,
                'ar': `${baseUrl}/ar/yolculuk`,
                'fr': `${baseUrl}/fr/yolculuk`,
                'de': `${baseUrl}/de/yolculuk`,
            },
        },
        openGraph: {
            title: t('title'),
            description: t('description'),
            url: `${baseUrl}${localePath}/yolculuk`,
            type: 'article',
            locale: locale,
            images: [
                {
                    url: `${baseUrl}/images/journey-og.jpg`,
                    width: 1200,
                    height: 630,
                    alt: t('title'),
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: t('title'),
            description: t('description'),
        },
    };
}

export default async function JourneyPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);

    const t = await getTranslations({ locale, namespace: 'journey.metadata' });

    // JSON-LD Structured Data
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: t('title'),
        description: t('description'),
        author: {
            '@type': 'Organization',
            name: 'Siyer-i Nebi',
        },
        publisher: {
            '@type': 'Organization',
            name: 'Siyer-i Nebi',
            logo: {
                '@type': 'ImageObject',
                url: 'https://siyerinebi.com/logo.png',
            },
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `https://siyerinebi.com${locale === 'tr' ? '' : `/${locale}`}/yolculuk`,
        },
        about: {
            '@type': 'Person',
            name: 'Hz. Muhammed',
            alternateName: 'Prophet Muhammad ﷺ',
            description: 'The final prophet of Islam, born in Makkah in 570 CE.',
        },
        articleSection: 'Seerah',
        inLanguage: locale,
    };

    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: 'Ana Sayfa',
                item: 'https://siyerinebi.com',
            },
            {
                '@type': 'ListItem',
                position: 2,
                name: t('title'),
                item: `https://siyerinebi.com${locale === 'tr' ? '' : `/${locale}`}/yolculuk`,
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

            {/* Main Content */}
            <JourneyClient />
        </>
    );
}
