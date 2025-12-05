'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';

export default function Hero() {
    const t = useTranslations('home.hero');
    const locale = useLocale();
    const localePath = locale === 'tr' ? '' : `/${locale}`;

    return (
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-[#0d1b2a]">
            {/* Background */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-b from-[#0d1b2a] via-[#0d1b2a] to-[#1a3a5c]" />

                {/* Stars effect */}
                <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle at 20% 30%, rgba(255,255,255,0.1) 1px, transparent 1px),
                                      radial-gradient(circle at 80% 20%, rgba(255,255,255,0.08) 1px, transparent 1px),
                                      radial-gradient(circle at 40% 70%, rgba(255,255,255,0.06) 1px, transparent 1px)`,
                    backgroundSize: '100px 100px'
                }} />
            </div>

            <div className="container relative z-10 text-center px-4 py-16">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30">
                    <span className="w-2 h-2 rounded-full bg-[#d4af37]" />
                    <span className="text-[#d4af37] text-sm font-medium">Siyer-i Nebi</span>
                </div>

                {/* Title */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                    {t('title')}
                </h1>

                {/* Subtitle */}
                <p className="text-lg md:text-xl text-gray-300 mb-4 max-w-2xl mx-auto">
                    {t('subtitle')}
                </p>

                {/* Description */}
                <p className="text-base text-gray-400 mb-10 max-w-xl mx-auto">
                    {t('description')}
                </p>

                {/* CTA Button */}
                <Link
                    href={`${localePath}/yolculuk`}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-[#10b981] hover:bg-[#059669] text-white font-semibold rounded-full transition-colors"
                >
                    <span>{t('cta')}</span>
                    <svg className="w-5 h-5 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </Link>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500">
                    <span className="text-xs uppercase tracking-wider">Keşfet</span>
                    <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </div>
        </section>
    );
}
