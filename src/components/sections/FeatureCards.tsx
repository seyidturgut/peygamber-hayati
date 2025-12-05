'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';

const features = [
    {
        key: 'journey',
        href: '/yolculuk',
        icon: '🌙',
        color: 'bg-emerald-600',
    },
    {
        key: 'map',
        href: '/harita',
        icon: '🗺️',
        color: 'bg-amber-600',
    },
    {
        key: 'values',
        href: '/degerler',
        icon: '💎',
        color: 'bg-rose-600',
    },
];

export default function FeatureCards() {
    const t = useTranslations('home.sections');
    const locale = useLocale();
    const localePath = locale === 'tr' ? '' : `/${locale}`;

    return (
        <section className="py-16 bg-[#0d1b2a]">
            <div className="container px-4">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <span className="inline-block px-3 py-1 mb-4 text-sm font-medium text-[#d4af37] bg-[#d4af37]/10 rounded-full">
                        Keşfet
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                        Siyer Yolculuğunuza Başlayın
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        Peygamber Efendimizin hayatını farklı perspektiflerden keşfedin.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    {features.map((feature) => (
                        <Link
                            key={feature.key}
                            href={`${localePath}${feature.href}`}
                            className="group block"
                        >
                            <div className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-6 text-center transition-all hover:-translate-y-1">
                                {/* Icon */}
                                <div className="text-4xl mb-4">{feature.icon}</div>

                                {/* Icon Circle */}
                                <div className={`w-14 h-14 mx-auto rounded-xl ${feature.color} flex items-center justify-center mb-4`}>
                                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>

                                {/* Title */}
                                <h3 className="text-lg font-semibold text-white mb-2">
                                    {t(`${feature.key}.title`)}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-400 text-sm">
                                    {t(`${feature.key}.description`)}
                                </p>

                                {/* Arrow on hover */}
                                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="text-emerald-400 text-sm font-medium">
                                        Keşfet →
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
