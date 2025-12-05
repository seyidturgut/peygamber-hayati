import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

type Props = {
    params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return {
        title: locale === 'tr' ? 'Sahneler - Siyer-i Nebi' : 'Scenes - Seerah',
        description: locale === 'tr'
            ? "Peygamber Efendimiz'in hayatından önemli sahneler"
            : 'Important scenes from the life of the Prophet ﷺ',
    };
}

const scenes = [
    {
        id: 'first-revelation',
        title: 'İlk Vahiy',
        description: "Hira Mağarası'nda Cebrail (a.s.) ile ilk karşılaşma ve 'Oku!' emri.",
        visual: 'mountain-light'
    },
    {
        id: 'isra-miraj',
        title: 'İsra ve Miraç',
        description: "Mescid-i Haram'dan Mescid-i Aksa'ya ve yedi kat göklere yolculuk.",
        visual: 'night-sky'
    },
    {
        id: 'hijrah',
        title: 'Hicret',
        description: "Mekke'den Medine'ye kutlu göç ve Sevr Mağarası.",
        visual: 'desert-path'
    },
    {
        id: 'badr',
        title: 'Bedir Savaşı',
        description: 'İslam\'ın ilk büyük zaferi ve meleklerin yardımı.',
        visual: 'battlefield'
    },
    {
        id: 'conquest',
        title: 'Mekke\'nin Fethi',
        description: "Kan dökmeden kazanılan zafer ve Kabe'nin putlardan temizlenmesi.",
        visual: 'kaaba-light'
    },
    {
        id: 'farewell',
        title: 'Veda Hutbesi',
        description: 'Son hac ve tüm insanlığa hitap eden tarihi konuşma.',
        visual: 'arafat'
    },
];

export default async function ScenesPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);

    return (
        <div className="min-h-screen">
            {/* Hero */}
            <section className="section hero-bg">
                <div className="container text-center">
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
                        <span className="gradient-text">Siyer Sahneleri</span>
                    </h1>
                    <p className="text-lg text-[var(--color-muted-foreground)] max-w-2xl mx-auto">
                        Peygamber Efendimiz&apos;in hayatından önemli anları görsel bir deneyimle keşfedin.
                    </p>
                </div>
            </section>

            {/* Scenes Grid */}
            <section className="section">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {scenes.map((scene, index) => (
                            <div
                                key={scene.id}
                                className="group cursor-pointer"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="card glass overflow-hidden">
                                    {/* Visual placeholder */}
                                    <div className="aspect-[4/3] bg-gradient-to-br from-neutral-800 to-neutral-900 relative overflow-hidden">
                                        {/* Abstract visual elements */}
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-500/30 to-secondary-500/30 blur-2xl group-hover:scale-150 transition-transform duration-700" />
                                        </div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <svg className="w-16 h-16 text-white/30 group-hover:text-white/50 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        </div>

                                        {/* Light rays effect */}
                                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-40 bg-gradient-to-b from-transparent via-white/20 to-transparent rotate-45" />
                                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-40 bg-gradient-to-b from-transparent via-white/20 to-transparent -rotate-45" />
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <h3 className="text-xl font-semibold mb-2 group-hover:text-[var(--color-primary)] transition-colors">
                                            {scene.title}
                                        </h3>
                                        <p className="text-sm text-[var(--color-muted-foreground)] leading-relaxed">
                                            {scene.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Note about visuals */}
            <section className="section pt-0">
                <div className="container">
                    <div className="card glass p-6 text-center max-w-2xl mx-auto">
                        <p className="text-sm text-[var(--color-muted-foreground)]">
                            <strong>Not:</strong> İslami geleneklere uygun olarak, Peygamber Efendimiz ve sahabilerin tasvirleri yerine soyut şekiller, ışık efektleri ve manzaralar kullanılmaktadır.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
