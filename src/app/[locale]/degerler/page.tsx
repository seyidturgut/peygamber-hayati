import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

type Props = {
    params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return {
        title: locale === 'tr' ? 'Değerler - Siyer-i Nebi' : 'Values - Seerah',
        description: locale === 'tr'
            ? 'Peygamber Efendimiz\'in örnek ahlakından dersler'
            : 'Lessons from the exemplary character of the Prophet ﷺ',
    };
}

const values = [
    {
        id: 'sidik',
        title: 'Sıdk (Doğruluk)',
        description: 'Peygamberimiz "el-Emin" (güvenilir) lakabıyla anılırdı. Hayatı boyunca doğruluktan ayrılmadı.',
        icon: '✓',
        color: 'from-emerald-500 to-emerald-600'
    },
    {
        id: 'emanet',
        title: 'Emanet',
        description: 'En büyük düşmanları bile emanetlerini O\'na teslim ederdi.',
        icon: '🔐',
        color: 'from-blue-500 to-blue-600'
    },
    {
        id: 'merhamet',
        title: 'Merhamet',
        description: 'Alemlere rahmet olarak gönderildi. Hayvanlara bile merhametle davranırdı.',
        icon: '❤️',
        color: 'from-rose-500 to-rose-600'
    },
    {
        id: 'tevazu',
        title: 'Tevazu',
        description: 'Yamalı elbise giyer, kendi işini kendisi görür, ashabıyla birlikte çalışırdı.',
        icon: '🌙',
        color: 'from-purple-500 to-purple-600'
    },
    {
        id: 'sabir',
        title: 'Sabır',
        description: 'Taif\'te taşlandığında bile beddua etmedi, af diledi.',
        icon: '⚖️',
        color: 'from-amber-500 to-amber-600'
    },
    {
        id: 'adalet',
        title: 'Adalet',
        description: '"Kızım Fatıma da olsa, hırsızlık yapsa elini keserdim" buyurarak adaletten ayrılmayacağını gösterdi.',
        icon: '⚖',
        color: 'from-indigo-500 to-indigo-600'
    },
    {
        id: 'sukur',
        title: 'Şükür',
        description: 'Her nimete şükreder, zorluklarda bile hamd ederdi.',
        icon: '🤲',
        color: 'from-teal-500 to-teal-600'
    },
    {
        id: 'comuertluk',
        title: 'Cömertlik',
        description: 'Elinde ne varsa paylaşır, yarını için biriktirmezdi.',
        icon: '🎁',
        color: 'from-orange-500 to-orange-600'
    },
];

export default async function ValuesPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);

    return (
        <div className="min-h-screen">
            {/* Hero */}
            <section className="section hero-bg">
                <div className="container text-center">
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
                        <span className="gradient-text">Ahlak ve Değerler</span>
                    </h1>
                    <p className="text-lg text-[var(--color-muted-foreground)] max-w-2xl mx-auto">
                        Peygamber Efendimiz&apos;in (s.a.v.) örnek ahlakından hayatımıza ışık tutan değerler.
                    </p>
                </div>
            </section>

            {/* Values Grid */}
            <section className="section">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value, index) => (
                            <div
                                key={value.id}
                                className="card glass p-6 text-center group hover:scale-105 transition-transform"
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                {/* Icon */}
                                <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center text-2xl text-white mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                                    {value.icon}
                                </div>

                                {/* Title */}
                                <h3 className="text-xl font-semibold mb-3 group-hover:text-[var(--color-primary)] transition-colors">
                                    {value.title}
                                </h3>

                                {/* Description */}
                                <p className="text-sm text-[var(--color-muted-foreground)] leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quote */}
            <section className="section pt-0">
                <div className="container">
                    <div className="card glass p-8 md:p-12 text-center max-w-3xl mx-auto">
                        <div className="text-5xl text-[var(--color-primary)] mb-4 opacity-50">"</div>
                        <p className="text-xl md:text-2xl font-medium mb-6 leading-relaxed">
                            Ben güzel ahlakı tamamlamak için gönderildim.
                        </p>
                        <p className="text-[var(--color-muted-foreground)]">
                            — Hz. Muhammed (s.a.v.)
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
