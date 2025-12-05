import { siteConfig } from './seo';

// WebSite Schema for Home page
export function generateWebSiteSchema(locale: string) {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: locale === 'tr' ? 'Siyer-i Nebi - Hz. Muhammed\'in Hayatı' : 'Seerah - Life of Prophet Muhammad ﷺ',
        description: locale === 'tr'
            ? 'Hz. Muhammed\'in (s.a.v.) hayatını interaktif harita, zaman çizelgesi ve hadis kartlarıyla keşfedin.'
            : 'Discover the life of Prophet Muhammad ﷺ through interactive maps, timeline, and hadith cards.',
        url: siteConfig.url,
        inLanguage: locale,
        potentialAction: {
            '@type': 'SearchAction',
            target: {
                '@type': 'EntryPoint',
                urlTemplate: `${siteConfig.url}/search?q={search_term_string}`,
            },
            'query-input': 'required name=search_term_string',
        },
        publisher: generateOrganizationSchema(),
    };
}

// Organization Schema
export function generateOrganizationSchema() {
    return {
        '@type': 'Organization',
        name: 'Siyer-i Nebi',
        url: siteConfig.url,
        logo: {
            '@type': 'ImageObject',
            url: `${siteConfig.url}/images/logo.png`,
        },
        sameAs: [
            'https://twitter.com/siyerinebi',
            'https://instagram.com/siyerinebi',
        ],
    };
}

// Article Schema for Journey page
export function generateArticleSchema({
    locale,
    title,
    description,
    url,
    datePublished = '2024-01-01',
    dateModified = new Date().toISOString().split('T')[0],
}: {
    locale: string;
    title: string;
    description: string;
    url: string;
    datePublished?: string;
    dateModified?: string;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description,
        url,
        inLanguage: locale,
        datePublished,
        dateModified,
        author: generateOrganizationSchema(),
        publisher: generateOrganizationSchema(),
        image: {
            '@type': 'ImageObject',
            url: `${siteConfig.url}/images/og-journey.jpg`,
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': url,
        },
    };
}

// CollectionPage Schema for Hadith page
export function generateCollectionPageSchema({
    locale,
    title,
    description,
    url,
    itemCount,
}: {
    locale: string;
    title: string;
    description: string;
    url: string;
    itemCount: number;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url,
        inLanguage: locale,
        numberOfItems: itemCount,
        publisher: generateOrganizationSchema(),
        mainEntity: {
            '@type': 'ItemList',
            numberOfItems: itemCount,
            itemListElement: [], // Will be populated with hadith items
        },
    };
}

// BreadcrumbList Schema
export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.url,
        })),
    };
}

// Place Schema for Map locations
export function generatePlaceSchema({
    name,
    description,
    latitude,
    longitude,
    url,
}: {
    name: string;
    description: string;
    latitude: number;
    longitude: number;
    url: string;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Place',
        name,
        description,
        geo: {
            '@type': 'GeoCoordinates',
            latitude,
            longitude,
        },
        url,
    };
}

// WebPage Schema for general pages
export function generateWebPageSchema({
    locale,
    title,
    description,
    url,
}: {
    locale: string;
    title: string;
    description: string;
    url: string;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        description,
        url,
        inLanguage: locale,
        isPartOf: {
            '@type': 'WebSite',
            name: 'Siyer-i Nebi',
            url: siteConfig.url,
        },
        publisher: generateOrganizationSchema(),
    };
}
