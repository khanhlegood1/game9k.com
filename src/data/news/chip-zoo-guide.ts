import type { NewsArticle } from '@/src/lib/news/types';

const article: NewsArticle = {
    game: 'g9k-chip-zoo',
    topic: 'arcade',
    date: '2026-12-25T19:05',
    chipOnCover: 'shown',
    shots: [
        {
            from: 'docs/nghiep-vu/anh/chip-zoo/1-home-1440x900.webp',
            crop: [540, 0, 900],
            vi: 'Màn đầu Tìm Chip trong vườn thú với đám đông, các chuồng thú và nút bắt đầu tìm.',
            en: 'The Find Chip at the Zoo home screen with the crowd, animal enclosures and the start button.',
        },
        {
            from: 'docs/nghiep-vu/anh/chip-zoo/4-hint-1440x900.webp',
            crop: [540, 0, 900],
            vi: 'Nút “Gợi ý +10 giây” chiếu một vòng sáng quanh Chip đang nấp sau bụi tre.',
            en: 'The “Hint +10 s” button lights a circle around Chip hiding behind bamboo.',
        },
        {
            from: 'docs/nghiep-vu/anh/chip-zoo/5-found-1-1440x900.webp',
            crop: [540, 0, 900],
            vi: 'Tìm thấy Chip: thẻ gấu trúc lớn có tên khoa học, điều thú vị về “ngón cái” và nguồn.',
            en: 'Chip found: a giant panda card with its scientific name, a fact about its extra thumb and a source.',
        },
    ],
    vi: {
        title: 'Tìm Chip trong vườn thú: năm khu, 21 loài và đồng hồ tính giây',
        dek: 'Tìm Chip ẩn giữa đám đông ở năm vùng, rồi đọc thẻ về động vật. Ít giây hơn là tốt hơn; chạm nhầm và gợi ý đều cộng thời gian.',
        story: [
            'Chip đang trốn trong đám khách tham quan ở vườn thú. Xung quanh là gấu trúc, hươu cao cổ, chim cánh cụt và những người mặc áo màu cam dễ nhầm.',
            'Ở mỗi khu, Chip chỉ nấp ở lối đi, không vào chuồng. Đồng hồ vẫn chạy khi bạn tìm; chạm nhầm thêm ba giây, nhờ gợi ý thêm mười giây.',
            'Sau khi tìm ra Chip ở cả năm khu, game hiện thời gian, số lần chạm nhầm và thẻ loài đã mở. Sổ loài giữ những điều bạn đã gặp.',
        ],
        steps: [
            'Bấm “Bắt đầu tìm” cho lượt thường, “Đề của ngày” để cùng một đề, hoặc “Nhập mã” với mã bảy ký tự của bạn bè.',
            'Quan sát lối đi và những chỗ Chip có thể nấp. Trên bàn phím, mũi tên di chuyển điểm nhìn; Space hoặc Enter để chạm khi đã nhắm.',
            'Chạm đúng Chip để mở thẻ loài. Chạm nhầm không mất lượt nhưng cộng ba giây; nút “Gợi ý +10 giây” chiếu vòng sáng quanh Chip.',
            'Đọc tên, tên khoa học, điều thú vị và nguồn trên thẻ, rồi bấm “Khu tiếp theo”. Mỗi lượt có năm khu theo thứ tự của đề.',
            'Hết khu thứ năm, xem thời gian nguyên giây, số chạm nhầm, số gợi ý và kỷ lục. Điểm là số giây, ít hơn là tốt hơn; ba sao từ 45 giây, hai sao từ 100 giây.',
            'Ở kết quả, bấm “Thách bạn” để lấy mã bảy ký tự chứa đề và thời gian. Chơi lại đề đã biết chỗ nấp vẫn được, nhưng lượt đó không tính kỷ lục.',
        ],
        tips: [
            'Đi mắt theo từng lối, từ trái sang phải rồi xuống lối dưới. Tìm chóp tai nâu và một nửa khuôn mặt sau biển báo, quầy kem hoặc lưng người khác.',
            'Màu cam chưa chắc là Chip: áo mưa, bóng bay và ô che nắng cũng có màu ấy. Hãy tìm khăn xanh và chóp đuôi trắng.',
            'Khi kẹt, dùng gợi ý thay vì tiếp tục đoán. Gợi ý cộng mười giây nhưng không làm bạn thua; đồng hồ dừng khi bạn rời tab.',
            'Đọc thẻ và nguồn sau mỗi khu. Những loài chưa gặp vẫn khoá trong sổ để không lộ trước đáp án.',
        ],
        facts: [
            'Game có 21 loài chia thành năm vùng: đồng cỏ Đông Phi, rừng châu Á, Bắc Cực, Nam Cực và rừng Amazon. Mỗi khu chỉ có loài của vùng mình.',
            'Chip có thể nấp sau đá, bụi cây, ghế dài, thùng rác, quầy kem, biển báo, ô che nắng, bóng bay và cây. Không phải mọi vật giống nhau đều che được Chip.',
            'Người mặc áo cam là những người đánh lạc hướng. Chip ở lối đi, không vào chuồng; đây là quy tắc riêng của game.',
            'Ba giây cho mỗi chạm nhầm và mười giây cho mỗi gợi ý là luật tính điểm. Chúng không phải thời gian tham quan thật ở vườn thú.',
        ],
        who: 'Hợp với các bạn thích quan sát chi tiết, nhận biết động vật và cả gia đình muốn cùng tìm kiếm trong một vườn thú đông người.',
        time: 'Mỗi lượt có năm khu và đồng hồ tính giây, dừng khi rời tab. Game lưu lượt dở, thẻ loài và kỷ lục trên máy.',
        dare: 'Chip đang nấp trong một khu vườn thú đông người. Bạn có tìm ra trong 45 giây không?',
        share: {
            question: 'Làm sao tìm Chip giữa đám đông mà không tốn thêm giây',
            topic: 'quan sát động vật và nhận biết chi tiết',
            subject: 'Khoa học tự nhiên',
        },
        note: 'Thời gian và số giây cộng thêm là luật của game, không phải thời gian tham quan thật.',
    },
    en: {
        title: 'Find Chip at the Zoo: five areas, 21 animals and a timer',
        dek: 'Find Chip hiding in a crowd across five regions, then read animal cards. Fewer seconds are better; wrong taps and hints add time.',
        story: [
            'Chip is hiding among zoo visitors. Around are giant pandas, giraffes, penguins and people in orange clothes who are easy to mistake for Chip.',
            'In each area Chip hides on paths, never inside a pen. The timer keeps running: a wrong tap adds three seconds and a hint adds ten.',
            'After finding Chip in all five areas, the game shows the time, wrong taps and unlocked animal cards. The animal book keeps what you have met.',
        ],
        steps: [
            'Press “Start looking” for a normal round, “Today’s zoo” for the same set as everyone else, or “Enter a code” with a friend’s seven-character code.',
            'Look along paths and places where Chip can hide. On a keyboard, use the arrow keys to move the aim and Space or Enter to tap when aimed.',
            'Tap Chip to open an animal card. A wrong tap costs no turn but adds three seconds; “Hint +10 s” lights a circle around Chip.',
            'Read the name, scientific name, interesting fact and source on the card, then press “Next area”. Each round has five areas in the set’s order.',
            'After area five, see the whole-second time, wrong taps, hints and best time. The score is seconds, so lower is better; three stars at 45 seconds or less, two at 100 or less.',
            'On the result screen, press “Challenge a friend” for a seven-character code containing the set and time. Replaying a set you know does not count as a record.',
        ],
        tips: [
            'Follow one path at a time, left to right, then move to the next. Look for brown ear tips and half a face behind signs, carts or someone’s back.',
            'Orange is not always Chip: raincoats, balloons and sunshades are orange too. Look for the blue scarf and white tail tip.',
            'When stuck, use a hint instead of more guessing. It adds ten seconds but does not make you lose; the timer pauses when you leave the tab.',
            'Read each card and its source. Animals you have not met stay locked in the book so the answer is not revealed early.',
        ],
        facts: [
            'The game has 21 animals in five regions: the East African savanna, Asian forests, the Arctic, Antarctica and the Amazon. Each area contains only its region’s animals.',
            'Chip can hide behind rocks, bushes, benches, bins, carts, signs, sunshades, balloons and trees. Not every similar object can hide Chip.',
            'People in orange are decoys. Chip stays on paths and never enters a pen; these are rules of the game.',
            'Three seconds per wrong tap and ten seconds per hint are scoring rules. They are not the time of a real zoo visit.',
        ],
        who: 'Great for players who enjoy close observation, animal identification and families searching a busy zoo together.',
        time: 'Each round has five areas and a timer that stops when you leave the tab. The game saves your unfinished round, animal cards and best time on your device.',
        dare: 'Chip is hiding in a busy zoo area. Can you find him within 45 seconds?',
        share: {
            question: 'How do you find Chip in a crowd without losing extra seconds',
            topic: 'observing animals and noticing details',
            subject: 'science',
        },
        note: 'The time and added seconds are game rules, not the duration of a real zoo visit.',
    },
    cards: {
        zh: '在五个区域的游人群中寻找 Chip，用更少秒数完成，并阅读 21 种动物卡片。',
        es: 'Encuentra a Chip entre la multitud en cinco zonas, con menos segundos y tarjetas de 21 animales.',
        hi: 'पाँच क्षेत्रों की भीड़ में Chip खोजें, कम सेकंड में पूरा करें और 21 जानवरों के कार्ड पढ़ें।',
        ar: 'ابحث عن Chip بين الحشود في خمس مناطق بأقل عدد من الثواني واقرأ بطاقات 21 حيوانًا.',
        fr: 'Trouvez Chip dans la foule de cinq zones en moins de secondes et lisez les cartes de 21 animaux.',
        pt: 'Encontre o Chip na multidão de cinco áreas com menos segundos e leia os cards de 21 animais.',
        ru: 'Найдите Chip в толпе пяти зон за меньшее время и прочитайте карточки 21 животного.',
        ja: '5つの区域の人混みからChipを探し、より少ない秒数で21種の動物カードを読もう。',
        ko: '다섯 구역의 군중에서 Chip을 찾아 더 적은 초로 21종 동물 카드를 읽어 보세요.',
        it: 'Trova Chip tra la folla di cinque aree in meno secondi e leggi le schede di 21 animali.',
    },
};

export default article;
