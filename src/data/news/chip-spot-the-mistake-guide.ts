import type { NewsArticle } from '@/src/lib/news/types';

const article: NewsArticle = {
    game: 'g9k-chip-spot-the-mistake',
    topic: 'puzzle',
    date: '2026-12-25T19:20',
    chipOnCover: 'shown',
    shots: [
        {
            from: 'docs/nghiep-vu/anh/chip-spot-the-mistake/1-home-1440x900.webp',
            crop: [0, 0, 900],
            vi: 'Mô hình gà rừng trên bệ trong màn đầu Chip soi chỗ sai; xoay và phóng để tìm chỗ sai.',
            en: 'A jungle fowl model on its platform in Chip Spots the Mistake; rotate and zoom to find the mistakes.',
        },
        {
            from: 'docs/nghiep-vu/anh/chip-spot-the-mistake/2-saola-1440x900.webp',
            crop: [300, 0, 900],
            vi: 'Mô hình sao la với hai chỗ sai còn lại: kéo để xoay, chụm để phóng và chạm vào chi tiết.',
            en: 'The saola model with two mistakes left: drag to rotate, pinch to zoom and tap a detail.',
        },
        {
            from: 'docs/nghiep-vu/anh/chip-spot-the-mistake/4-hint-1440x900.webp',
            crop: [350, 0, 900],
            vi: 'Nút gợi ý xoay mô hình và làm sáng chỗ sai; chạm vào phần đang sáng để mở thẻ giải thích.',
            en: 'The hint turns the model and lights a mistake; tap the glowing part to open its explanation.',
        },
    ],
    vi: {
        title: 'Chip Soi Chỗ Sai: xoay 10 mô hình loài và tìm 30 thẻ sai',
        dek: 'Xoay và phóng mô hình 3D của nhện, sao la, cá voi và các loài khác để tìm chi tiết vẽ sai, rồi đọc thẻ có nguồn.',
        story: [
            'Chip mang tới những mô hình nhện, ong, gà rừng, cá voi, sao la và các loài khác. Mỗi mô hình có những chi tiết được vẽ sai có chủ đích.',
            'Bạn phải xoay ra phía sau, đếm chân, đếm cánh và nghĩ xem loài thuộc nhóm nào. Chạm vào chỗ đúng sẽ hiện thẻ giải thích và nguồn.',
            'Sau khi tìm đủ chỗ sai, Chip mở sổ loài với mô hình đúng và các thẻ đã gặp. Những loài chưa gặp vẫn được giữ kín để không lộ đáp án.',
        ],
        steps: [
            'Bấm “Bắt đầu soi” cho lượt thường hoặc “Đề của ngày” để cùng một đề. “Soi cả 10 loài” mở khi bạn đã gặp đủ mười loài trong sổ.',
            'Kéo một ngón để xoay mô hình; chụm hai ngón hoặc bấm nút phóng to, thu nhỏ để nhìn kỹ. Trên bàn phím dùng mũi tên và phím + hoặc -.',
            'Chạm vào chi tiết bạn nghi là sai. Chạm nhầm không mất lượt và không thua; chạm đúng làm chỗ sai co lại và mở thẻ hai câu có tên nguồn, link.',
            'Bấm “Gợi ý” nếu kẹt: mô hình tự xoay và chỗ sai sáng lên. Không giới hạn gợi ý, nhưng chỗ sai được gợi ý được tính 40 điểm.',
            'Xong một loài thì bấm “Loài tiếp theo”. Lượt thường và đề ngày có năm loài, mười chỗ sai; chế độ cả mười loài có 20 chỗ sai.',
            'Hết lượt, xem điểm, số chỗ đã tìm, số chạm nhầm và kỷ lục. Trong sổ, loài đã gặp có mô hình đúng và các thẻ đã mở.',
        ],
        tips: [
            'Xoay ra phía sau trước khi kết luận. Đếm chân và cánh: côn trùng có sáu chân, nhện có tám chân và không có râu hay cánh.',
            'Hãy nghĩ loài thuộc nhóm nào: thú, chim, bò sát, ếch nhái, cá, cây hay nấm. Mỗi nhóm có những bộ phận riêng để so.',
            'Chạm trời hoặc mặt đất không tính, nhưng cũng không giúp tìm chỗ sai. Đọc kỹ thẻ sau mỗi lần đúng để nhớ đặc điểm của loài.',
            'Đừng hái nấm dại để ăn: nhiều loài độc trông rất giống nấm ăn được. Thẻ nấm trong game cũng nhắc điều này.',
        ],
        facts: [
            'Game có mười loài và 30 thẻ chỗ sai. Mỗi loài có ba khả năng sai, còn một lượt chỉ chọn một phần trong số đó.',
            'Nhện có tám chân, không râu và không cánh; ong là côn trùng có sáu chân, bốn cánh và hút mật bằng vòi.',
            'Cá voi là thú thở bằng phổi, có đuôi nằm ngang; cá thở bằng mang và quẫy đuôi sang hai bên. Đây là những khác biệt dễ quan sát trên mô hình.',
            'Nấm không có diệp lục, lá hay hoa và sinh sản bằng bào tử. Game nhắc không ăn nấm dại vì nhiều loài độc trông giống nấm ăn được.',
        ],
        who: 'Hợp với các bạn học Sinh học về phân loại và giải phẫu loài, thích quan sát hình và cả gia đình muốn cùng tìm điểm khác.',
        time: 'Một lượt thường có năm loài và mười chỗ sai. Game lưu thẻ đã mở, kỷ lục và lượt dở trên máy.',
        dare: 'Chip đang chỉ vào một chỗ sai trên sao la. Bạn có tìm ra nó không?',
        share: {
            question: 'Làm sao phân biệt nhện với côn trùng và cá voi với cá',
            topic: 'giải phẫu và phân loại các loài',
            subject: 'Sinh học',
        },
        note: 'Hình trong game được đơn giản hoá. Đừng hái nấm dại để ăn vì nhiều loài độc trông rất giống nấm ăn được.',
    },
    en: {
        title: 'Chip Spots the Mistake: rotate 10 species models and find 30 wrong cards',
        dek: 'Rotate and zoom 3D models of spiders, saola, whales and other species to find wrong details, then read sourced cards.',
        story: [
            'Chip brings models of spiders, bees, junglefowl, whales, saola and other species. Each model has deliberately drawn wrong details.',
            'You must turn to the back, count legs and wings and think about the species’ group. Tapping the right detail opens an explanatory card and its source.',
            'After finding all the mistakes, Chip opens the species book with the correct model and unlocked cards. Species you have not met stay hidden so answers are not revealed.',
        ],
        steps: [
            'Press “Start spotting” for a normal round or “Daily set” for the same set as everyone else. “Spot all 10 species” unlocks after you have met all ten in the book.',
            'Drag one finger to rotate; pinch two fingers or use the zoom buttons to look closely. On a keyboard use the arrows and + or -.',
            'Tap a detail you think is wrong. A wrong tap costs no turn and does not make you lose; a correct tap shrinks the mistake and opens a two-sentence card with its source and link.',
            'Press “Hint” if stuck: the model turns and a mistake glows. Hints are unlimited, but a hinted mistake is worth only 40 points.',
            'After a species, press “Next species”. Normal and daily rounds have five species and ten mistakes; the all-species mode has 20 mistakes.',
            'At the end, see points, mistakes found, wrong taps and best score. In the book, met species have the correct model and unlocked cards.',
        ],
        tips: [
            'Turn to the back before deciding. Count legs and wings: insects have six legs, spiders have eight and have neither antennae nor wings.',
            'Think about the species’ group: mammal, bird, reptile, amphibian, fish, plant or fungus. Each group has its own parts to compare.',
            'Tapping sky or ground does not count, but it does not help find a mistake either. Read each card after a correct tap to remember the species’ features.',
            'Never pick wild mushrooms to eat: many toxic species look like edible ones. The mushroom card in the game also warns about this.',
        ],
        facts: [
            'The game has ten species and 30 mistake cards. Each species has three possible mistakes, but a round selects only some of them.',
            'Spiders have eight legs and neither antennae nor wings; bees are insects with six legs, four wings and a proboscis for drinking nectar.',
            'Whales are mammals that breathe with lungs and have horizontal tails; fish breathe with gills and move their tails side to side. These differences are easy to spot on the models.',
            'Fungi have no chlorophyll, leaves or flowers and reproduce by spores. The game warns against eating wild mushrooms because many toxic species look edible.',
        ],
        who: 'Great for students learning species classification and anatomy, players who enjoy looking at models and families spotting differences together.',
        time: 'A normal round has five species and ten mistakes. The game saves unlocked cards, best scores and your unfinished round on your device.',
        dare: 'Chip is pointing at a mistake on the saola. Can you find it?',
        share: {
            question: 'How do you tell spiders from insects and whales from fish',
            topic: 'anatomy and classification of species',
            subject: 'biology',
        },
        note: 'The models are simplified. Never pick wild mushrooms to eat because many toxic species look like edible ones.',
    },
    cards: {
        zh: '旋转并放大10种动物和植物模型，找出30张错误卡片，并阅读带来源的说明。',
        es: 'Gira y amplía modelos de 10 especies, encuentra 30 tarjetas erroneous y lee las explicaciones con fuentes.',
        hi: '10 प्रजातियों के मॉडल घुमाएँ और बड़ा करें, 30 गलत कार्ड खोजें और स्रोत सहित समझाएँ।',
        ar: 'دوّر نماذج 10 أنواع وكبّرها، وابحث عن 30 بطاقة خاطئة واقرأ الشرح مع المصادر.',
        fr: 'Faites tourner et zoomez sur les modèles de 10 espèces, trouvez 30 cartes erronées et lisez les sources.',
        pt: 'Gire e aproxime modelos de 10 espécies, encontre 30 cards errados e leia as explicações com fontes.',
        ru: 'Поворачивайте и приближайте модели 10 видов, находите 30 ошибочных карточек и читайте пояснения с источниками.',
        ja: '10種の模型を回して拡大し、30枚の誤りカードを見つけて出典付きの説明を読もう。',
        ko: '10종 모델을 돌리고 확대해 30개의 오류 카드를 찾고 출처와 함께 설명을 읽어 보세요.',
        it: 'Ruota e ingrandisci i modelli di 10 specie, trova 30 schede errate e leggi le spiegazioni con le fonti.',
    },
};

export default article;
