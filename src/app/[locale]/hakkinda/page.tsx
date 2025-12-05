import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

type Props = {
    params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return {
        title: locale === 'tr' ? 'Hakkında - Siyer-i Nebi' : 'About - Seerah',
        description: locale === 'tr'
            ? 'Proje hakkında, kaynaklar ve ilmî güvence'
            : 'About the project, sources and scholarly references',
    };
}

const sources = [
    { id: 1, title: "İbn Hişam - Sîretü'n-Nebeviyye", type: 'Klasik' },
    { id: 2, title: "İbn İshak - El-Meğâzî", type: 'Klasik' },
    { id: 3, title: "İmam Buhârî - Sahîh", type: 'Hadis' },
    { id: 4, title: "İmam Müslim - Sahîh", type: 'Hadis' },
    { id: 5, title: "İbn Kesîr - El-Bidâye ve'n-Nihâye", type: 'Tarih' },
    { id: 6, title: "Kadı İyaz - Şifâ-i Şerîf", type: 'Siyer' },
];

export default async function AboutPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);

    return (
        <div className="min-h-screen">
            {/* Hero */}
            <section className="section hero-bg">
                <div className="container text-center">
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
                        <span className="gradient-text">Proje Hakkında</span>
                    </h1>
                    <p className="text-lg text-[var(--color-muted-foreground)] max-w-2xl mx-auto">
                        Siyer-i Nebi projesinin amacı, vizyonu ve kaynakları.
                    </p>
                </div>
            </section>

            {/* Mission */}
            <section className="section">
                <div className="container max-w-4xl">
                    <div className="card glass p-8 md:p-12 mb-12">
                        <h2 className="text-2xl font-semibold mb-6">Misyonumuz</h2>
                        <p className="text-lg text-[var(--color-muted-foreground)] leading-relaxed mb-6">
                            Siyer-i Nebi, Peygamber Efendimiz Hz. Muhammed&apos;in (s.a.v.) mübarek hayatını modern ve etkileşimli bir deneyimle sunmayı amaçlayan bir projedir.
                        </p>
                        <p className="text-lg text-[var(--color-muted-foreground)] leading-relaxed mb-6">
                            Amacımız, gençlere ve yetişkinlere Siyer-i Nebi&apos;yi ilgi çekici, görsel açıdan zengin ve ilmî açıdan güvenilir bir şekilde ulaştırmaktır.
                        </p>
                        <p className="text-lg text-[var(--color-muted-foreground)] leading-relaxed">
                            İslami geleneklere uygun olarak, Peygamber Efendimiz ve sahabilerin tasvirleri yerine soyut şekiller, ışık efektleri, hat sanatı motifleri ve manzaralar kullanılmaktadır.
                        </p>
                    </div>

                    {/* Sources */}
                    <div id="kaynaklar" className="scroll-mt-24">
                        <h2 className="text-2xl font-semibold mb-6">Kaynaklar ve İlmî Güvence</h2>
                        <p className="text-[var(--color-muted-foreground)] mb-8">
                            İçeriklerimiz, İslam alimlerinin güvenilir eserlerine dayanmaktadır:
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {sources.map((source) => (
                                <div key={source.id} className="card glass p-4 flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-medium">{source.title}</h3>
                                        <span className="text-sm text-[var(--color-muted-foreground)]">{source.type}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="section pt-0">
                <div className="container max-w-4xl">
                    <div className="card glass p-8 text-center">
                        <h2 className="text-2xl font-semibold mb-4">Ekip</h2>
                        <p className="text-[var(--color-muted-foreground)]">
                            Bu proje, siyer ilmine gönül vermiş bir ekip tarafından geliştirilmektedir.
                            İlmî danışmanlık için uzman hocalarımızla çalışmaktayız.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
