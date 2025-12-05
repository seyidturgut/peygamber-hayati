export type HadithCategory = 'ahlak' | 'merhamet' | 'sabir' | 'adalet' | 'tebessüm' | 'komsuluk' | 'ilim' | 'ibadet';

export interface Hadith {
    id: string;
    category: HadithCategory;
    title: string;
    text: string;
    source: string;
    narrator?: string;
}

export const hadithList: Hadith[] = [
    {
        id: 'hadith-1',
        category: 'ahlak',
        title: 'Güzel Ahlak',
        text: 'Sizin en hayırlınız, ahlakça en güzel olanınızdır.',
        source: 'Buhari',
        narrator: 'Hz. Abdullah bin Amr',
    },
    {
        id: 'hadith-2',
        category: 'merhamet',
        title: 'Merhamet Göstermek',
        text: 'Merhamet etmeyene merhamet edilmez.',
        source: 'Buhari, Müslim',
        narrator: 'Hz. Cerir bin Abdullah',
    },
    {
        id: 'hadith-3',
        category: 'tebessüm',
        title: 'Gülümsemenin Değeri',
        text: 'Kardeşinin yüzüne gülümsemen sadakadır.',
        source: 'Tirmizi',
        narrator: 'Hz. Ebu Zer',
    },
    {
        id: 'hadith-4',
        category: 'komsuluk',
        title: 'Komşu Hakkı',
        text: 'Cebrail bana komşu hakkını o kadar çok tavsiye etti ki, neredeyse komşuyu mirasçı kılacak sandım.',
        source: 'Buhari, Müslim',
        narrator: 'Hz. Aişe',
    },
    {
        id: 'hadith-5',
        category: 'sabir',
        title: 'Sabır ve Şükür',
        text: 'Müminin hali ne güzeldir! Her hali hayırdır. Sevinirse şükreder, bu onun için hayır olur. Sıkıntı çekerse sabreder, bu da onun için hayır olur.',
        source: 'Müslim',
        narrator: 'Hz. Suheyb',
    },
    {
        id: 'hadith-6',
        category: 'adalet',
        title: 'Adalette Özenli Olmak',
        text: 'Allah\'ın kullarına kolaylık gösterin, zorlaştırmayın. Müjdeleyin, nefret ettirmeyin.',
        source: 'Buhari, Müslim',
        narrator: 'Hz. Enes',
    },
    {
        id: 'hadith-7',
        category: 'ilim',
        title: 'İlim Öğrenmek',
        text: 'Kim ilim öğrenmek için bir yola girerse, Allah ona cennetin yolunu kolaylaştırır.',
        source: 'Müslim',
        narrator: 'Hz. Ebu Hureyre',
    },
    {
        id: 'hadith-8',
        category: 'ibadet',
        title: 'Amellerin En Sevimlisi',
        text: 'Amellerin Allah\'a en sevimlisi, az da olsa sürekli yapılanıdır.',
        source: 'Buhari, Müslim',
        narrator: 'Hz. Aişe',
    },
];

export const categoryInfo: Record<HadithCategory, { name: string; icon: string; color: string }> = {
    ahlak: { name: 'Ahlak', icon: '✨', color: 'bg-purple-500' },
    merhamet: { name: 'Merhamet', icon: '💕', color: 'bg-rose-500' },
    sabir: { name: 'Sabır', icon: '🌿', color: 'bg-emerald-500' },
    adalet: { name: 'Adalet', icon: '⚖️', color: 'bg-blue-500' },
    tebessüm: { name: 'Tebessüm', icon: '😊', color: 'bg-amber-500' },
    komsuluk: { name: 'Komşuluk', icon: '🏡', color: 'bg-teal-500' },
    ilim: { name: 'İlim', icon: '📚', color: 'bg-indigo-500' },
    ibadet: { name: 'İbadet', icon: '🕌', color: 'bg-cyan-500' },
};
