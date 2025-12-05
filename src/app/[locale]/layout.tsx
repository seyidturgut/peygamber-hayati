import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Inter, Outfit, Amiri } from 'next/font/google';
import { routing, isRtl, type Locale } from '@/i18n/routing';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

// Font configurations with proper fallbacks
const inter = Inter({
    subsets: ['latin', 'latin-ext'],
    variable: '--font-inter',
    display: 'swap',
    preload: true,
    fallback: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
});

const outfit = Outfit({
    subsets: ['latin', 'latin-ext'],
    variable: '--font-outfit',
    display: 'swap',
    preload: true,
    fallback: ['system-ui', 'sans-serif'],
});

const amiri = Amiri({
    subsets: ['arabic', 'latin'],
    weight: ['400', '700'],
    variable: '--font-amiri',
    display: 'swap',
    preload: true,
    fallback: ['Georgia', 'Times New Roman', 'serif'],
});

type Props = {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props) {
    const { locale } = await params;
    const messages = await getMessages({ locale });
    const metadata = (messages as any).metadata;

    return {
        title: metadata?.title || 'Siyer-i Nebi',
        description: metadata?.description || "Hz. Muhammed'in (s.a.v.) Hayatı",
        alternates: {
            canonical: locale === 'tr' ? '/' : `/${locale}`,
            languages: {
                'tr': '/',
                'en': '/en',
                'ar': '/ar',
                'fr': '/fr',
                'de': '/de',
            },
        },
        openGraph: {
            title: metadata?.title,
            description: metadata?.description,
            locale: locale,
            type: 'website',
        },
    };
}

export default async function LocaleLayout({ children, params }: Props) {
    const { locale } = await params;

    if (!hasLocale(routing.locales, locale)) {
        notFound();
    }

    setRequestLocale(locale);

    const messages = await getMessages();
    const dir = isRtl(locale as Locale) ? 'rtl' : 'ltr';
    const isArabic = locale === 'ar';

    return (
        <html lang={locale} dir={dir} suppressHydrationWarning>
            <body
                className={`
                    ${inter.variable} 
                    ${outfit.variable} 
                    ${amiri.variable}
                    font-sans
                    antialiased
                    min-h-screen
                    bg-[var(--color-background)]
                    text-[var(--color-foreground)]
                    ${isArabic ? 'font-amiri' : ''}
                `}
                suppressHydrationWarning
            >
                <ThemeProvider
                    attribute="class"
                    defaultTheme="dark"
                    enableSystem={false}
                    disableTransitionOnChange={false}
                >
                    <NextIntlClientProvider locale={locale} messages={messages}>
                        <div className="flex min-h-screen flex-col">
                            <Header />
                            <main className="flex-1">
                                {children}
                            </main>
                            <Footer />
                        </div>
                    </NextIntlClientProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
