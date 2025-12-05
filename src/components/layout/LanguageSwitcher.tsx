'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { locales, localeNames, type Locale } from '@/i18n/routing';

export default function LanguageSwitcher() {
    const t = useTranslations('language');
    const locale = useLocale() as Locale;
    const pathname = usePathname();
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const switchLocale = (newLocale: Locale) => {
        // Remove current locale from pathname and add new one
        let newPath = pathname;

        // Remove current locale prefix if exists
        for (const loc of locales) {
            if (pathname.startsWith(`/${loc}/`) || pathname === `/${loc}`) {
                newPath = pathname.slice(loc.length + 1) || '/';
                break;
            }
        }

        // Add new locale prefix (except for default 'tr')
        if (newLocale === 'tr') {
            router.push(newPath);
        } else {
            router.push(`/${newLocale}${newPath === '/' ? '' : newPath}`);
        }

        setIsOpen(false);
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium hover:bg-[var(--color-muted)] transition-colors"
                aria-label={t('select')}
            >
                <span className="text-lg">🌐</span>
                <span className="hidden sm:inline">{localeNames[locale]}</span>
                <svg
                    className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl glass shadow-lg overflow-hidden z-50">
                    <div className="py-2">
                        {locales.map((loc) => (
                            <button
                                key={loc}
                                onClick={() => switchLocale(loc)}
                                className={`w-full px-4 py-2 text-left text-sm font-medium transition-colors ${locale === loc
                                        ? 'bg-[var(--color-primary)] text-[var(--color-primary-foreground)]'
                                        : 'hover:bg-[var(--color-muted)]'
                                    }`}
                            >
                                {localeNames[loc]}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
