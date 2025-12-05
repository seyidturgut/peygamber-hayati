import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

type Props = {
    params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return {
        title: locale === 'tr' ? 'İletişim - Siyer-i Nebi' : 'Contact - Seerah',
        description: locale === 'tr'
            ? 'Bizimle iletişime geçin'
            : 'Contact us',
    };
}

export default async function ContactPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);

    return (
        <div className="min-h-screen">
            {/* Hero */}
            <section className="section hero-bg">
                <div className="container text-center">
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
                        <span className="gradient-text">İletişim</span>
                    </h1>
                    <p className="text-lg text-[var(--color-muted-foreground)] max-w-2xl mx-auto">
                        Sorularınız, önerileriniz veya geri bildirimleriniz için bizimle iletişime geçebilirsiniz.
                    </p>
                </div>
            </section>

            {/* Contact Form */}
            <section className="section">
                <div className="container max-w-2xl">
                    <div className="card glass p-8">
                        <form className="space-y-6">
                            {/* Name */}
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium mb-2">
                                    Adınız Soyadınız
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    className="w-full px-4 py-3 rounded-xl bg-[var(--color-muted)] border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none transition-all"
                                    placeholder="Adınızı girin"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium mb-2">
                                    E-posta Adresiniz
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    className="w-full px-4 py-3 rounded-xl bg-[var(--color-muted)] border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none transition-all"
                                    placeholder="ornek@email.com"
                                />
                            </div>

                            {/* Subject */}
                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                                    Konu
                                </label>
                                <select
                                    id="subject"
                                    name="subject"
                                    className="w-full px-4 py-3 rounded-xl bg-[var(--color-muted)] border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none transition-all"
                                >
                                    <option value="">Konu seçin</option>
                                    <option value="feedback">Geri Bildirim</option>
                                    <option value="suggestion">Öneri</option>
                                    <option value="error">Hata Bildirimi</option>
                                    <option value="collaboration">İş Birliği</option>
                                    <option value="other">Diğer</option>
                                </select>
                            </div>

                            {/* Message */}
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium mb-2">
                                    Mesajınız
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={5}
                                    className="w-full px-4 py-3 rounded-xl bg-[var(--color-muted)] border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none transition-all resize-none"
                                    placeholder="Mesajınızı buraya yazın..."
                                />
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                className="btn btn-primary w-full text-lg py-4"
                            >
                                Gönder
                                <svg className="w-5 h-5 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </button>
                        </form>
                    </div>

                    {/* Alternative contact */}
                    <div className="mt-8 text-center">
                        <p className="text-[var(--color-muted-foreground)]">
                            Ayrıca bize e-posta ile de ulaşabilirsiniz:
                        </p>
                        <a
                            href="mailto:info@siyerinebi.com"
                            className="text-[var(--color-primary)] font-medium hover:underline"
                        >
                            info@siyerinebi.com
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
