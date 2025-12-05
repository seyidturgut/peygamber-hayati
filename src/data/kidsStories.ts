export interface KidsStory {
    id: string;
    title: string;
    emoji: string;
    story: string;
    lesson: string;
    color: string;
}

export const kidsStories: KidsStory[] = [
    {
        id: 'birth',
        title: 'Peygamberimizin Doğumu',
        emoji: '⭐',
        story: 'Çok çok uzun zaman önce, bir gece Mekke şehrinde çok özel bir bebek dünyaya geldi. O gece gökyüzü yıldızlarla parladı ve herkes çok mutlu oldu. Bu bebek, büyüyünce herkese iyilik ve sevgi öğretecek olan Hz. Muhammed\'di.',
        lesson: 'Her insan özeldir ve dünyaya bir iyilik getirmek için gelir.',
        color: 'bg-gradient-to-br from-yellow-300 to-amber-400',
    },
    {
        id: 'kindness',
        title: 'Güvenilir Muhammed',
        emoji: '🤝',
        story: 'Peygamberimiz genç bir adam olduğunda, herkes ona "Emin" derdi. Bu, "Güvenilir" demektir. Çünkü O hiç yalan söylemezdi, sözünde dururdu ve emanetlere çok iyi bakardı. İnsanlar en değerli eşyalarını bile O\'na emanet ederdi.',
        lesson: 'Doğru söylemek ve güvenilir olmak en güzel özelliklerdir.',
        color: 'bg-gradient-to-br from-emerald-300 to-teal-400',
    },
    {
        id: 'mercy',
        title: 'Kediye Merhamet',
        emoji: '🐱',
        story: 'Bir gün sahabelerden biri namaz kılacaktı. Ama kedi onun cübbesinin üzerinde uyuyordu! Adam kediyi uyandırmamak için cübbesinin o kısmını kesip namaza öyle gitti. Peygamberimiz de hayvanlara çok iyi davranırdı.',
        lesson: 'Hayvanlara da insanlara olduğu gibi nazik davranmalıyız.',
        color: 'bg-gradient-to-br from-pink-300 to-rose-400',
    },
    {
        id: 'smile',
        title: 'Gülümsemenin Gücü',
        emoji: '😊',
        story: 'Peygamberimiz herkese güler yüzle davranırdı. Bir gün "Kardeşinin yüzüne gülümsemen sadakadır" buyurdu. Yani gülümseyerek bile iyilik yapabilirsiniz! Gülümsemek hem sizi hem başkalarını mutlu eder.',
        lesson: 'Bir gülümseme güneş gibidir - etrafınızdaki herkesi aydınlatır.',
        color: 'bg-gradient-to-br from-orange-300 to-yellow-400',
    },
    {
        id: 'neighbor',
        title: 'Komşuya İyilik',
        emoji: '🏡',
        story: 'Peygamberimiz komşulara çok önem verirdi. "Cebrail bana komşu hakkını o kadar tavsiye etti ki, onu mirasçı yapacak sandım" buyurdu. Bu demek ki komşularımıza ailemiz gibi iyi davranmalıyız.',
        lesson: 'Komşularımızla paylaşmak ve onlara yardım etmek çok güzel bir davranıştır.',
        color: 'bg-gradient-to-br from-blue-300 to-indigo-400',
    },
];
