import { MetadataRoute } from 'next';
import { locales } from '@/i18n/routing';

const baseUrl = 'https://siyerinebi.com';

const routes = [
    '',
    '/yolculuk',
    '/harita',
    '/sahneler',
    '/hadisler',
    '/degerler',
    '/cocuklar',
    '/hakkinda',
    '/iletisim',
];

export default function sitemap(): MetadataRoute.Sitemap {
    const entries: MetadataRoute.Sitemap = [];

    for (const route of routes) {
        for (const locale of locales) {
            const localePath = locale === 'tr' ? '' : `/${locale}`;

            entries.push({
                url: `${baseUrl}${localePath}${route}`,
                lastModified: new Date(),
                changeFrequency: route === '' ? 'weekly' : 'monthly',
                priority: route === '' ? 1.0 : 0.8,
                alternates: {
                    languages: {
                        tr: `${baseUrl}${route}`,
                        en: `${baseUrl}/en${route}`,
                        ar: `${baseUrl}/ar${route}`,
                        fr: `${baseUrl}/fr${route}`,
                        de: `${baseUrl}/de${route}`,
                    },
                },
            });
        }
    }

    return entries;
}
