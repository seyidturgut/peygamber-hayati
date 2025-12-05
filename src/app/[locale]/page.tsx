import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import FeatureCards from '@/components/sections/FeatureCards';
import { generateWebSiteSchema, generateBreadcrumbSchema, generateOrganizationSchema } from '@/lib/schema';
import { siteConfig } from '@/lib/seo';

type Props = {
    params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'metadata' });

    const title = t('title');
    const description = t('description');
    const url = locale === 'tr' ? siteConfig.url : `${siteConfig.url}/${locale}`;

    return {
        title,
        description,
        alternates: {
            canonical: siteConfig.url,
            languages: {
                'tr': siteConfig.url,
                'en': `${siteConfig.url}/en`,
                'ar': `${siteConfig.url}/ar`,
                'fr': `${siteConfig.url}/fr`,
                'de': `${siteConfig.url}/de`,
                'x-default': siteConfig.url,
            },
        },
        openGraph: {
            title,
            description,
            url,
            siteName: 'Siyer-i Nebi',
            locale,
            type: 'website',
            images: [
                {
                    url: `${siteConfig.url}/images/og-home.jpg`,
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [`${siteConfig.url}/images/og-home.jpg`],
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },
    };
}

export default async function HomePage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: 'metadata' });

    // Structured Data
    const websiteSchema = generateWebSiteSchema(locale);
    const orgSchema = generateOrganizationSchema();
    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: locale === 'tr' ? 'Ana Sayfa' : 'Home', url: siteConfig.url },
    ]);

    return (
        <>
            <Hero />
            <FeatureCards />

            {/* JSON-LD Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify([websiteSchema, orgSchema, breadcrumbSchema]),
                }}
            />
        </>
    );
}
