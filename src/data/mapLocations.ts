export type LocationCategory = 'revelation' | 'hijrah' | 'battle' | 'sacred' | 'farewell';

export interface MapLocation {
    id: string;
    name: string;
    arabicName: string;
    coordinates: { x: number; y: number }; // Percentage based (0-100)
    shortSummary: string;
    detailedDescription: string;
    relatedEvents: string[];
    category: LocationCategory;
    year?: string;
    icon: 'mosque' | 'mountain' | 'cave' | 'marker' | 'tent' | 'kaaba';
    lessons: string[];
    relatedHadith?: string;
    relatedVerses?: string;
}

export const mapLocations: MapLocation[] = [
    {
        id: 'makkah',
        name: 'Mekke-i Mükerreme',
        arabicName: 'مكة المكرمة',
        coordinates: { x: 50, y: 65 },
        shortSummary: "Kâbe'nin bulunduğu, Peygamberimizin doğduğu kutsal şehir.",
        detailedDescription: "Mekke, İslam'ın en kutsal şehridir. Kâbe'nin bulunduğu Mescid-i Haram burada yer alır. Peygamber Efendimiz (s.a.v.) burada doğmuş, ilk vahyi almış ve 13 yıl boyunca İslam'ı tebliğ etmiştir. Müslümanların kıblesi olan Kâbe, Hz. İbrahim ve oğlu Hz. İsmail tarafından inşa edilmiştir.",
        relatedEvents: [
            "Peygamberimizin doğumu (570)",
            "İlk vahiy (610)",
            "Gizli davet dönemi",
            "Açık davet ve zulüm",
            "Mekke'nin fethi (630)"
        ],
        category: 'sacred',
        year: '570-630',
        icon: 'kaaba',
        lessons: [
            "Sabır ve metanetin önemi",
            "Zulme karşı direnişin nasıl olacağı",
            "Affetmenin büyüklüğü (Mekke'nin fethi)"
        ],
        relatedVerses: "Fetih Suresi 1-3",
    },
    {
        id: 'madinah',
        name: 'Medine-i Münevvere',
        arabicName: 'المدينة المنورة',
        coordinates: { x: 55, y: 25 },
        shortSummary: "Hicret sonrası İslam devletinin kurulduğu nur şehri.",
        detailedDescription: "Medine, Hicret'ten sonra İslam devletinin merkezi olmuştur. Mescid-i Nebevi burada inşa edilmiş, Peygamberimiz burada vefat etmiş ve defnedilmiştir. Muhacirlerin ve Ensarın kardeş ilan edildiği, İslam toplumunun şekillendiği kutsal şehirdir.",
        relatedEvents: [
            "Hicret ve karşılama (622)",
            "Mescid-i Nebevi'nin inşası",
            "Medine Vesikası",
            "İslam devletinin kuruluşu",
            "Peygamberimizin vefatı (632)"
        ],
        category: 'hijrah',
        year: '622-632',
        icon: 'mosque',
        lessons: [
            "Kardeşlik ve dayanışmanın gücü",
            "Farklı toplulukların barış içinde yaşaması",
            "Kurumsallaşmanın önemi"
        ],
        relatedHadith: "Medine haramdır, kutludur.",
    },
    {
        id: 'hira',
        name: 'Hira Mağarası',
        arabicName: 'غار حراء',
        coordinates: { x: 45, y: 58 },
        shortSummary: "İlk vahyin indiği, 'Oku!' emrinin geldiği mübarek mağara.",
        detailedDescription: "Hira Mağarası, Mekke yakınlarındaki Nur Dağı'nda bulunur. Peygamber Efendimiz (s.a.v.) peygamberliğinden önce burada tefekkür ve ibadet ederdi. 610 yılında Ramazan ayında burada ilk vahiy olan Alak Suresi'nin ilk ayetleri inmiştir. 'Oku!' emri burada verilmiştir.",
        relatedEvents: [
            "Tefekkür ve ibadet dönemi",
            "Cebrail'in ilk gelişi",
            "Alak Suresi'nin ilk ayetlerinin inişi",
            "İlim ve okumanın farz kılınması"
        ],
        category: 'revelation',
        year: '610',
        icon: 'cave',
        lessons: [
            "Tefekkür ve yalnızlığın değeri",
            "İlmin ve okumanın önemi",
            "Vahye hazırlanma süreci"
        ],
        relatedVerses: "Alak Suresi 1-5",
    },
    {
        id: 'sevr',
        name: 'Sevr Mağarası',
        arabicName: 'غار ثور',
        coordinates: { x: 48, y: 72 },
        shortSummary: "Hicret yolculuğunda 3 gün gizlenilen mağara.",
        detailedDescription: "Sevr Mağarası, Mekke'nin güneyinde Sevr Dağı'nda bulunur. Peygamberimiz (s.a.v.) ve Hz. Ebubekir, Hicret yolculuğunda Kureyş'in takibinden kurtulmak için burada 3 gün gizlendiler. 'Üzülme, Allah bizimle beraberdir' ayeti burada inmiştir.",
        relatedEvents: [
            "Hicret kararı ve hazırlıklar",
            "Kureyş'in suikast planı",
            "3 günlük gizlenme",
            "Örümcek ve güvercin mucizesi"
        ],
        category: 'hijrah',
        year: '622',
        icon: 'cave',
        lessons: [
            "Tevekkül ve Allah'a güven",
            "Dostluğun en güzel örneği",
            "Planlama ve tedbir"
        ],
        relatedVerses: "Tevbe Suresi 40",
    },
    {
        id: 'badr',
        name: 'Bedir',
        arabicName: 'بدر',
        coordinates: { x: 35, y: 40 },
        shortSummary: "İslam'ın ilk büyük zaferi, 313 kişilik ordunun 1000 kişiyi yenmesi.",
        detailedDescription: "Bedir, Medine ile Mekke arasında yer alır. 624 yılında burada İslam tarihinin ilk büyük savaşı gerçekleşti. 313 kişilik İslam ordusu, 1000 kişilik Kureyş ordusunu yendi. Meleklerin yardım ettiği ve Allah'ın zafer bahşettiği bu gün, 'Furkan Günü' olarak anılır.",
        relatedEvents: [
            "Ticaret kervanı olayı",
            "Ordunun hazırlanması",
            "Bedir Savaşı (17 Ramazan 2 H.)",
            "Büyük zafer ve esirler"
        ],
        category: 'battle',
        year: '624',
        icon: 'tent',
        lessons: [
            "Sayı değil, iman önemlidir",
            "Allah'ın yardımına güvenmek",
            "Şûra ve istişarenin değeri"
        ],
        relatedVerses: "Enfal Suresi 9-10",
    },
    {
        id: 'uhud',
        name: 'Uhud Dağı',
        arabicName: 'جبل أحد',
        coordinates: { x: 60, y: 22 },
        shortSummary: "Okçuların emre itaatsizliğinin öğretildiği savaşın yaşandığı yer.",
        detailedDescription: "Uhud, Medine'nin kuzeyinde yer alan bir dağdır. 625 yılında burada Uhud Savaşı yaşandı. Başlangıçta kazanılan zafer, okçuların yerlerini terk etmesiyle tersine döndü. Peygamberimiz yaralandı, amcası Hz. Hamza şehit oldu. Bu savaş, itaat ve disiplinin önemini öğretti.",
        relatedEvents: [
            "Kureyş'in intikam hazırlığı",
            "Savaş stratejisi ve okçular",
            "Başlangıçtaki zafer",
            "Okçuların hatası ve sonuçları",
            "Hz. Hamza'nın şehadeti"
        ],
        category: 'battle',
        year: '625',
        icon: 'mountain',
        lessons: [
            "Emirlere itaatin önemi",
            "Dünyevi hırstan kaçınmak",
            "Musibetlerde sabır"
        ],
        relatedVerses: "Âl-i İmran Suresi 121-129",
    },
    {
        id: 'khandaq',
        name: 'Hendek Bölgesi',
        arabicName: 'الخندق',
        coordinates: { x: 58, y: 28 },
        shortSummary: "Selman-ı Farisi'nin önerisiyle kazılan hendeğin bulunduğu savunma hattı.",
        detailedDescription: "Hendek (Ahzab) Savaşı, 627 yılında Medine kuşatması sırasında yaşandı. Selman-ı Farisi'nin önerisiyle şehrin etrafına derin bir hendek kazıldı. 10.000 kişilik düşman ordusu bu savunmayı aşamadı. Allah'ın gönderdiği rüzgar ve soğuk, düşmanı geri çekilmek zorunda bıraktı.",
        relatedEvents: [
            "Kureyş ve müttefiklerinin toplandığı büyük ordu",
            "Hendek kazılması fikri",
            "27 günlük kuşatma",
            "Allah'ın yardımı: fırtına",
            "Düşmanın dağılması"
        ],
        category: 'battle',
        year: '627',
        icon: 'tent',
        lessons: [
            "Farklı kültürlerden öğrenmek",
            "Savunma stratejisi",
            "Birlik ve dayanışma"
        ],
        relatedVerses: "Ahzab Suresi 9-11",
    },
    {
        id: 'hudaybiyyah',
        name: 'Hudeybiye',
        arabicName: 'الحديبية',
        coordinates: { x: 40, y: 60 },
        shortSummary: "Fethin başlangıcı olan barış antlaşmasının imzalandığı yer.",
        detailedDescription: "Hudeybiye, Mekke yakınında bir köydür. 628 yılında burada Müslümanlar ile Kureyş arasında barış antlaşması imzalandı. İlk bakışta aleyhte görünen şartlar, aslında İslam'ın yayılmasına kapı açtı. Kur'an bu antlaşmayı 'apaçık fetih' olarak niteledi.",
        relatedEvents: [
            "Umre niyetiyle yola çıkış",
            "Kureyş'in engeli",
            "Rıdvan Biatı",
            "Antlaşma müzakereleri",
            "10 yıllık barış"
        ],
        category: 'sacred',
        year: '628',
        icon: 'marker',
        lessons: [
            "Stratejik düşünme",
            "Sabır ve uzun vadeli bakış",
            "Barışın değeri"
        ],
        relatedVerses: "Fetih Suresi 1",
    },
    {
        id: 'arafat',
        name: 'Arafat',
        arabicName: 'عرفات',
        coordinates: { x: 52, y: 70 },
        shortSummary: "Veda Hutbesi'nin irad edildiği, hacın en önemli rüknünün yapıldığı yer.",
        detailedDescription: "Arafat, Mekke'nin doğusunda kutsal bir alandır. Hac ibadetinin en önemli rüknü olan 'vakfe' burada yapılır. 632 yılında Peygamberimiz (s.a.v.) Veda Haccı'nda burada 100.000'den fazla Müslümana tarihi Veda Hutbesi'ni irad etmiştir. İnsan hakları, kadın hakları ve eşitlik ilkeleri burada ilan edilmiştir.",
        relatedEvents: [
            "Veda Haccı (10 H.)",
            "100.000+ Müslümanla hac",
            "Veda Hutbesi",
            "Dinin tamamlandığı ayet",
            "Son hac"
        ],
        category: 'farewell',
        year: '632',
        icon: 'marker',
        lessons: [
            "İnsan hakları evrenseldir",
            "Irk ayrımı yoktur",
            "Kadınlara iyi davranmak"
        ],
        relatedVerses: "Maide Suresi 3",
        relatedHadith: "Hac Arafat'tır.",
    },
];

export const categoryColors: Record<LocationCategory, { bg: string; border: string; text: string }> = {
    revelation: { bg: 'bg-purple-500', border: 'border-purple-400', text: 'text-purple-400' },
    hijrah: { bg: 'bg-emerald-500', border: 'border-emerald-400', text: 'text-emerald-400' },
    battle: { bg: 'bg-amber-500', border: 'border-amber-400', text: 'text-amber-400' },
    sacred: { bg: 'bg-primary-500', border: 'border-primary-400', text: 'text-primary-400' },
    farewell: { bg: 'bg-rose-500', border: 'border-rose-400', text: 'text-rose-400' },
};

export const categoryNames: Record<LocationCategory, string> = {
    revelation: 'Vahiy',
    hijrah: 'Hicret',
    battle: 'Gazve',
    sacred: 'Kutsal Mekan',
    farewell: 'Veda',
};
