import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';

export default function Footer() {
    const t = useTranslations('footer');
    const tNav = useTranslations('navigation');
    const locale = useLocale();
    const localePath = locale === 'tr' ? '' : `/${locale}`;

    const footerLinks = [
        { key: 'about', href: '/hakkinda' },
        { key: 'contact', href: '/iletisim' },
    ];

    return (
        <footer className="border-t border-[var(--color-border)] bg-[var(--color-muted)]">
            <div className="container py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div>
                        <Link
                            href={`${localePath}/`}
                            className="flex items-center gap-2 font-display text-xl font-bold mb-4"
                        >
                            <span className="text-2xl">☪</span>
                            <span className="gradient-text">Siyer-i Nebi</span>
                        </Link>
                        <p className="text-sm text-[var(--color-muted-foreground)]">
                            Hz. Muhammed&apos;in (s.a.v.) nurlu hayatını keşfedin.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold mb-4">Hızlı Bağlantılar</h3>
                        <ul className="space-y-2">
                            {footerLinks.map((link) => (
                                <li key={link.key}>
                                    <Link
                                        href={`${localePath}${link.href}`}
                                        className="text-sm text-[var(--color-muted-foreground)] hover:text-[var(--color-primary)] transition-colors"
                                    >
                                        {tNav(link.key)}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link
                                    href={`${localePath}/hakkinda#kaynaklar`}
                                    className="text-sm text-[var(--color-muted-foreground)] hover:text-[var(--color-primary)] transition-colors"
                                >
                                    {t('sources')}
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Social / Contact */}
                    <div>
                        <h3 className="font-semibold mb-4">İletişim</h3>
                        <p className="text-sm text-[var(--color-muted-foreground)]">
                            Sorularınız ve önerileriniz için bizimle iletişime geçebilirsiniz.
                        </p>
                    </div>
                </div>

                {/* Copyright */}
                <div className="mt-8 pt-8 border-t border-[var(--color-border)] text-center">
                    <p className="text-sm text-[var(--color-muted-foreground)]">
                        {t('copyright')}
                    </p>
                </div>
            </div>
        </footer>
    );
}
