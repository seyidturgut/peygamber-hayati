'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from '@/components/ui/ThemeToggle';

const navigation = [
    { key: 'home', href: '' },
    { key: 'journey', href: '/yolculuk' },
    { key: 'map', href: '/harita' },
    { key: 'scenes', href: '/sahneler' },
    { key: 'hadith', href: '/hadisler' },
    { key: 'values', href: '/degerler' },
    { key: 'kids', href: '/cocuklar' },
    { key: 'about', href: '/hakkinda' },
    { key: 'contact', href: '/iletisim' },
];

export default function Header() {
    const t = useTranslations('navigation');
    const locale = useLocale();
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const localePath = locale === 'tr' ? '' : `/${locale}`;

    return (
        <header className="sticky top-0 z-50 glass border-b border-[var(--glass-border)]">
            <nav className="container">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link
                        href={`${localePath}/`}
                        className="flex items-center gap-2 font-display text-xl font-bold"
                    >
                        <span className="text-2xl">☪</span>
                        <span className="gradient-text">Siyer-i Nebi</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-6">
                        {navigation.slice(0, 6).map((item) => {
                            const href = `${localePath}${item.href || '/'}`;
                            const isActive = pathname === href || (item.href === '' && pathname === `${localePath}/`);

                            return (
                                <Link
                                    key={item.key}
                                    href={href}
                                    className={`text-sm font-medium transition-colors hover:text-[var(--color-primary)] ${isActive ? 'text-[var(--color-primary)]' : 'text-[var(--color-muted-foreground)]'
                                        }`}
                                >
                                    {t(item.key)}
                                </Link>
                            );
                        })}

                        {/* More dropdown would go here */}
                        <div className="flex items-center gap-3 ml-4 pl-4 border-l border-[var(--color-border)]">
                            <ThemeToggle />
                            <LanguageSwitcher />
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="lg:hidden p-2 rounded-lg hover:bg-[var(--color-muted)]"
                        aria-label="Toggle menu"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="lg:hidden py-4 border-t border-[var(--color-border)]">
                        <div className="flex flex-col gap-2">
                            {navigation.map((item) => {
                                const href = `${localePath}${item.href || '/'}`;
                                const isActive = pathname === href;

                                return (
                                    <Link
                                        key={item.key}
                                        href={href}
                                        onClick={() => setIsMenuOpen(false)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive
                                                ? 'bg-[var(--color-primary)] text-[var(--color-primary-foreground)]'
                                                : 'hover:bg-[var(--color-muted)]'
                                            }`}
                                    >
                                        {t(item.key)}
                                    </Link>
                                );
                            })}

                            <div className="flex items-center gap-3 mt-4 pt-4 px-4 border-t border-[var(--color-border)]">
                                <ThemeToggle />
                                <LanguageSwitcher />
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}
