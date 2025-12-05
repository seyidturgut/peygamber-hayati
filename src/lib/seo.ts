import { Metadata } from 'next';

// Site configuration
export const siteConfig = {
    name: 'Siyer-i Nebi',
    url: 'https://siyerinebi.com',
    ogImage: '/images/og-image.jpg',
    twitterHandle: '@siyerinebi',
};

// Localized route slugs
export const routeSlugs = {
    tr: {
        home: '',
        journey: 'yolculuk',
        map: 'harita',
        hadith: 'hadisler',
        kids: 'cocuklar',
        about: 'hakkinda',
    },
    en: {
        home: '',
        journey: 'journey',
        map: 'map',
        hadith: 'hadith',
        kids: 'kids',
        about: 'about',
    },
    ar: {
        home: '',
        journey: 'السيرة',
        map: 'الخريطة',
        hadith: 'الاحاديث',
        kids: 'للاطفال',
        about: 'حول',
    },
    fr: {
        home: '',
        journey: 'voyage',
        map: 'carte',
        hadith: 'hadiths',
        kids: 'enfants',
        about: 'a-propos',
    },
    de: {
        home: '',
        journey: 'reise',
        map: 'karte',
        hadith: 'hadithe',
        kids: 'kinder',
        about: 'ueber-uns',
    },
};

export type Locale = keyof typeof routeSlugs;
export type RouteKey = keyof typeof routeSlugs.tr;

// Get full URL for a route
export function getFullUrl(locale: Locale, route: RouteKey): string {
    const slug = routeSlugs[locale][route];
    const localePrefix = locale === 'tr' ? '' : `/${locale}`;
    const routePath = slug ? `/${slug}` : '';
    return `${siteConfig.url}${localePrefix}${routePath}`;
}

// Get all hreflang alternates for a route
export function getAlternates(route: RouteKey): Record<string, string> {
    const locales: Locale[] = ['tr', 'en', 'ar', 'fr', 'de'];
    const alternates: Record<string, string> = {};

    locales.forEach(locale => {
        alternates[locale] = getFullUrl(locale, route);
    });

    // Add x-default pointing to Turkish
    alternates['x-default'] = getFullUrl('tr', route);

    return alternates;
}

// Generate base metadata for a page
export function generatePageMetadata({
    locale,
    route,
    title,
    description,
    image,
    type = 'website',
}: {
    locale: Locale;
    route: RouteKey;
    title: string;
    description: string;
    image?: string;
    type?: 'website' | 'article';
}): Metadata {
    const url = getFullUrl(locale, route);
    const canonical = getFullUrl('tr', route); // TR is always canonical
    const ogImage = image || siteConfig.ogImage;

    return {
        title,
        description,
        alternates: {
            canonical,
            languages: getAlternates(route),
        },
        openGraph: {
            title,
            description,
            url,
            siteName: siteConfig.name,
            locale,
            type,
            images: [
                {
                    url: `${siteConfig.url}${ogImage}`,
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
            images: [`${siteConfig.url}${ogImage}`],
            creator: siteConfig.twitterHandle,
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
