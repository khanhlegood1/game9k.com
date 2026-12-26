import type { NewsArticle } from '@/src/lib/news/types';

const article: NewsArticle = {
    game: 'g9k-color-lab',
    topic: 'chemistry',
    date: '2026-12-25T18:40',
    chipOnCover: 'shown',
    shots: [
        {
            from: 'docs/nghiep-vu/anh/color-lab/1-home-1440x900.webp',
            crop: [360, 80, 720],
            vi: 'Màn đầu Phòng màu: chọn Bắt đầu, Màu của ngày hoặc Nhập mã, và bật Đọc màu bằng chữ.',
            en: 'The Color Lab home screen: start, choose the daily colors or enter a code, and turn on reading colors in words.',
        },
        {
            from: 'docs/nghiep-vu/anh/color-lab/2-lamps-1440x900.webp',
            crop: [540, 0, 900],
            vi: 'Phòng đèn: chọn mức 0–5 cho đỏ, lục và lam, rồi bấm Pha để so màu vừa pha với màu đích.',
            en: 'The lamp room: choose levels 0–5 for red, green and blue, then press Mix to compare with the target color.',
        },
        {
            from: 'docs/nghiep-vu/anh/color-lab/7-inks-1440x900.webp',
            crop: [540, 0, 900],
            vi: 'Phòng mực: lơ, sen và vàng cũng có sáu mức; mỗi giọt làm màu tối đi theo mô hình của game.',
            en: 'The ink room: cyan, magenta and yellow also have six levels; each drop darkens the color in the game’s model.',
        },
    ],
    vi: {
        title: 'Phòng màu của Chip: pha đèn, pha mực và đọc màu bằng chữ',
        dek: 'Ghép tám màu đích bằng ba đèn hoặc ba lọ mực. Mẹo đổi từng thứ một và dùng chữ khi khó phân biệt màu.',
        story: [
            'Chip bật ba ngọn đèn đỏ, lục và lam. Mỗi đèn có sáu mức, từ tắt tới sáng nhất. Chip muốn bạn đoán màu trước khi bấm Pha.',
            'Sang phòng mực, ba lọ lơ, sen và vàng cũng có sáu mức. Cùng hai màu lơ và vàng, nhưng đèn thì sáng lên còn mực thì tối đi.',
            'Giữa lượt, Chip mở cầu nối để so ánh sáng với mực và giải thích lăng kính. Cuối lượt, bạn xem điểm và các thẻ đã mở trong sổ phòng màu.',
        ],
        steps: [
            'Bấm Bắt đầu cho lượt thường, hoặc Màu của ngày để cùng đề với mọi người. Nút Nhập mã dùng đề bạn bè gửi.',
            'Ở Phòng đèn, chọn mức cho đỏ, lục và lam. Hai ô Màu đích và Bạn vừa pha nằm cạnh nhau để so.',
            'Bấm Pha. Thanh Gần đúng và số phần trăm cho biết màu vừa pha còn xa hay đã gần đích.',
            'Mỗi màu có tối đa sáu lần pha. Hết sáu lần, Chip cho xem công thức rồi sang màu tiếp theo; không có đồng hồ đếm.',
            'Sau bốn màu đầu là Phòng mực. Chọn số giọt lơ, sen và vàng, rồi bấm Pha như ở phòng đèn.',
            'Bật Đọc màu bằng chữ ở màn đầu nếu muốn thấy thiếu, đủ hay thừa từng thành phần thay vì chỉ nhìn màu.',
        ],
        tips: [
            'Giữ nguyên hai thành phần và chỉ đổi một. So lần pha trước với lần sau để biết nên thêm hay bớt.',
            'Muốn màu sáng hơn ở phòng đèn, tăng mức đèn; muốn màu tối đi ở phòng mực, tăng số giọt.',
            'Đọc màu bằng chữ không trừ điểm. Mỗi đèn và lọ còn có tên, ký hiệu và số mức để không phụ thuộc vào màu.',
            'Nếu kẹt, xem công thức của Chip rồi thử lại đề mới. Chơi lại đề đã gặp vẫn được, nhưng lượt đó không gửi điểm.',
        ],
        facts: [
            'Đèn đỏ, lục và lam là ba thành phần ánh sáng mà màn hình dùng để tạo nhiều màu.',
            'Mực giữ lại một phần ánh sáng và phản xạ phần còn lại; mô hình mực trong game đơn giản hơn mực thật.',
            'Lăng kính làm ánh sáng trắng tách thành dải màu. Đây là mô phỏng, không phải phép đo màu của mực thật.',
            'Game so hai màu bằng khoảng cách ΔEOK. Màn hình mỗi máy có thể hiện màu hơi khác nhau.',
        ],
        who: 'Hợp với các bạn học Khoa học tự nhiên, thích màu sắc và cả những ai muốn một cách chơi không chỉ dựa vào mắt.',
        time: 'Khoảng 3–5 phút cho tám màu. Game lưu lượt đang chơi và lựa chọn đọc màu bằng chữ trên máy.',
        dare: 'Chip đã pha tám màu. Bạn có thể tìm công thức màu đầu tiên ngay lần đầu không?',
        share: {
            question: 'Thêm đèn thì màu sáng lên còn thêm mực thì màu tối đi vì sao',
            topic: 'pha màu ánh sáng và mực',
            subject: 'Khoa học tự nhiên',
        },
        note: 'Màu và công thức trong game là mô hình để chơi, không phải hướng dẫn pha sơn hay mực ngoài đời.',
    },
    en: {
        title: 'Chip’s Color Lab: mix lamps, mix inks and read colors in words',
        dek: 'Match eight target colors with three lamps or three inks. Tips for changing one thing at a time and using words.',
        story: [
            'Chip switches on red, green and blue lamps. Each lamp has six levels, from off to brightest. Chip wants you to guess the color before pressing Mix.',
            'In the ink room, cyan, magenta and yellow also have six levels. With the same cyan and yellow, lamps get brighter while ink gets darker.',
            'Partway through a round, Chip opens a bridge to compare light with ink and explain the prism. At the end, see your score and the notes you have unlocked.',
        ],
        steps: [
            'Press Start for a normal round, or Color of the day to play the same set as everyone else. Enter a code uses a friend’s set.',
            'In the lamp room, choose levels for red, green and blue. Target and Your mix sit side by side for comparison.',
            'Press Mix. The Nearly right bar and percentage show how far your color is from the target.',
            'Each color allows up to six mixes. After six, Chip shows the recipe and moves on; there is no countdown.',
            'After the first four colors comes the ink room. Choose drops of cyan, magenta and yellow, then press Mix as in the lamp room.',
            'Turn on Read colors in words on the home screen if you want to see missing, enough or too much of each component instead of only colors.',
        ],
        tips: [
            'Keep two components unchanged and change only one. Compare the previous mix with the next to see whether to add or remove.',
            'To make a lamp color brighter, raise its level; to make an ink color darker, add drops.',
            'Reading colors in words costs no points. Every lamp and bottle also has a name, symbol and level number.',
            'If you get stuck, see Chip’s recipe and try a new set. Replaying a set you have met is allowed, but that round sends no score.',
        ],
        facts: [
            'Red, green and blue lamps are the three light components screens use to make many colors.',
            'Ink absorbs some light and reflects the rest. The game’s ink model is simpler than real ink.',
            'A prism separates white light into a band of colors. This is a simulation, not a measurement of real ink color.',
            'The game compares colors using ΔEOK distance. Each screen may show colors slightly differently.',
        ],
        who: 'Great for students of science, color lovers and anyone who wants a game that does not rely only on eyesight.',
        time: 'About 3–5 minutes for eight colors. The game saves the unfinished round and your word-reading choice on your device.',
        dare: 'Chip has mixed eight colors. Can you find the first recipe on your first try?',
        share: {
            question: 'Why do lamps make a color brighter while ink makes it darker',
            topic: 'mixing light and ink',
            subject: 'science',
        },
        note: 'Colors and recipes in the game are a play model, not instructions for mixing paint or ink in real life.',
    },
    cards: {
        zh: '用三盏灯或三瓶墨水混合颜色，匹配八个目标色，并可用文字读出颜色。',
        es: 'Mezcla tres lámparas o tres tintas para lograr ocho colores objetivo y leer los colores con palabras.',
        hi: 'तीन लैंप या तीन स्याही मिलाकर आठ लक्ष्य रंग मिलाएं और रंगों को शब्दों में पढ़ें।',
        ar: 'امزج ثلاثة مصابيح أو ثلاثة أحبار لتحقيق ثمانية ألوان مستهدفة وقراءة الألوان بالكلمات.',
        fr: 'Mélange trois lampes ou trois encres pour obtenir huit couleurs cibles et lire les couleurs en mots.',
        pt: 'Misture três lâmpadas ou três tintas para alcançar oito cores-alvo e leia as cores com palavras.',
        ru: 'Смешивайте три лампы или три чернила, чтобы получить восемь целевых цветов и читать цвета словами.',
        ja: '3つのライトや3つのインクを混ぜて8つの目標色を合わせ、色を言葉で読み取ろう。',
        ko: '조명 세 개나 잉크 세 개를 섞어 여덟 가지 목표 색을 맞추고 색을 글자로 읽어 보세요.',
        it: 'Mescola tre lampade o tre inchios per ottenere otto colori bersaglio e leggere i colori con le parole.',
    },
};

export default article;
