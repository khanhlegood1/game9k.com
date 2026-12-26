import type { NewsArticle } from '@/src/lib/news/types';

const article: NewsArticle = {
    game: 'g9k-chip-family-tree-18',
    topic: 'puzzle',
    date: '2026-12-25T19:15',
    chipOnCover: 'shown',
    shots: [
        {
            from: 'docs/nghiep-vu/anh/chip-family-tree-18/1-home-1440x900.webp',
            crop: [540, 0, 900],
            vi: 'Màn đầu cây gia đình với đèn từ tổ tiên tới con cháu và các chặng để chọn.',
            en: 'The family-tree home screen with lanterns from ancestors to descendants and the stages to choose.',
        },
        {
            from: 'docs/nghiep-vu/anh/chip-family-tree-18/2-study-1440x900.webp',
            crop: [540, 0, 900],
            vi: 'Ôn trên cây: mọi đèn đều sáng, chạm từng tên để đọc quan hệ và cách gọi theo vùng.',
            en: 'Look around the tree: every lantern is lit; tap each name to read its relationship and regional wording.',
        },
        {
            from: 'docs/nghiep-vu/anh/chip-family-tree-18/4-hang-a-name-1440x900.webp',
            crop: [540, 60, 840],
            vi: 'Câu “Tên này treo ở đèn nào?” với tên và các đèn còn tắt; trả lời đúng làm đèn sáng.',
            en: 'The question “Which lantern is this name for?” shows a name and dark lanterns; a correct answer lights one.',
        },
    ],
    vi: {
        title: 'Chip Tập Gọi Tên Gia Phả 18 Đời: treo tên vào đúng đèn',
        dek: 'Đi từ chín đời trên tới chín đời dưới bạn, học tên gọi theo vùng và chữ Hán qua sáu chặng và chế độ leo 48 câu.',
        story: [
            'Chip đứng ở giữa cây gia đình. Phía trên là cha mẹ, ông bà rồi các đời tổ tiên xa hơn; phía dưới là con, cháu và các đời con cháu sau này.',
            'Bạn không tính vào 18 đời: cây có chín đời phía trên bạn và chín đời phía dưới. Mỗi tên có đèn riêng, còn tên Hán Việt được viết kèm chữ Hán.',
            'Sau khi treo tên vào đúng đèn, Chip mở sổ tên gọi. Ở đó ghi rõ những cách gọi khác nhau giữa vùng và giữa các sách.',
        ],
        steps: [
            'Chọn “Tập gọi tên” để ôn, một trong sáu chặng đã mở hoặc “Leo cây 18 đời”. Trước mỗi chặng, bạn có thể nhìn cây sáng đèn bao lâu tuỳ thích rồi tự tắt.',
            'Chặng một là nhà mình, rồi Bắc và Nam, lên ngọn cây, xuống gốc cây, chữ Hán và đủ 18 đời. Xong chặng trước mới mở chặng sau.',
            'Khi câu hỏi hiện “Tên này treo ở đèn nào?”, chạm đúng đèn hoặc chọn một trong bốn đáp án. Trên bàn phím dùng mũi tên, Enter và phím 1 tới 4.',
            'Ở chặng thường, sai lần đầu Chip nói cao hơn hay thấp hơn và cho thử lại. Sai lần hai, đèn đúng tự sáng và Chip kể tên.',
            'Ở chế độ leo, có 48 câu và ba đèn; mỗi lần sai tắt một đèn. Cứ sáu câu là sang cây mới, từ tên thường ngày tới tên Hán Việt, hai bậc và hỏi ngược.',
            'Hết lượt, xem điểm và sao: ba sao khi không sai, hai sao khi sai tối đa hai lần, còn lại một sao. Sổ tên gọi lưu những tên đã gặp.',
        ],
        tips: [
            'Bắt đầu từ tên bạn nhớ chắc nhất rồi đếm lên hoặc xuống từng bậc. Không cần nhập chữ; chỉ cần chọn tên trên cây hoặc đáp án.',
            'Hãy để ý chữ “tổ” ở phía tổ tiên và chữ “tôn” ở phía con cháu. Tên có chữ Hán còn giúp nhận ra quan hệ.',
            'Chú ý cách gọi theo vùng: ông cố có thể là cụ, ông sơ là kị; chút và chít có nơi được dùng khác nhau trong sách.',
            'Dùng Chip gợi ý khi kẹt: nó hỏi để bạn tự đếm, không đưa đáp án ngay. Sổ tên gọi giữ các tên bạn đã gặp.',
        ],
        facts: [
            'Cây có 19 vị trí gồm bạn ở giữa, chín đời phía trên và chín đời phía dưới; bạn không nằm trong 18 đời được tính.',
            'Tên các đời giữ tiếng Việt ở mọi ngôn ngữ giao diện của game, vì đó là điều game dạy; tên Hán Việt có chữ Hán đi kèm.',
            'Có sự khác nhau giữa vùng và giữa sách về một số tên, ví dụ cụ và cố, kị và ông sơ, chút và chít. Game ghi chú thay vì chọn một cách duy nhất.',
            'Điểm đúng ngay là 100, thêm 20 cho mỗi câu đúng liền trước tối đa 200; đúng ở lần thử lại là 40. Leo hết 48 câu không sai được 9.300 điểm.',
        ],
        who: 'Hợp với các bạn học Ngữ văn, thích ghi nhớ quan hệ gia đình và cả gia đình muốn cùng ôn tên gọi các thế hệ.',
        time: 'Sáu chặng và chế độ leo 48 câu, không đếm giờ. Game lưu sao, kỷ lục và sổ tên; lượt đang chơi dở không được lưu.',
        dare: 'Chip đang treo tên “thiên tổ”. Bạn có tìm đúng đèn của nó không?',
        share: {
            question: 'Vì sao có nhiều cách gọi ông cố, ông sơ và chít',
            topic: 'cách gọi các thế hệ trong gia phả',
            subject: 'Văn hóa và ngôn ngữ',
        },
        note: 'Tên gọi có thể khác nhau giữa vùng và giữa các sách; game ghi chú khi có cách gọi khác, không thay thế gia phả thật của gia đình bạn.',
    },
    en: {
        title: 'Chip Names 18 Generations: hang each name on the right lantern',
        dek: 'Travel from nine generations above you to nine below, learning regional names and Chinese characters through six stages and a 48-question climb.',
        story: [
            'Chip stands in the middle of a family tree. Above are parents, grandparents and more distant ancestors; below are children, grandchildren and later descendants.',
            'You are not one of the 18 generations: the tree has nine generations above you and nine below. Every name has its own lantern, with Chinese characters beside Sino-Vietnamese names.',
            'After hanging names on the right lanterns, Chip opens the name notebook, which records wording that differs between regions and books.',
        ],
        steps: [
            'Choose “Practise” to review, one of the unlocked stages or “Climb all 18”. Before each stage, look at the lit tree for as long as you like, then turn the lights off yourself.',
            'Stages are close family, North and South, up the tree, down the tree, characters and all eighteen. Each stage unlocks after the previous one is done.',
            'When the question says “Which lantern is this name for?”, tap the right lantern or choose one of four answers. On a keyboard use the arrows, Enter and keys 1 to 4.',
            'In a normal stage, a first mistake makes Chip say higher or lower and gives one retry. A second mistake lights the correct lantern and Chip tells the name.',
            'In the climb there are 48 questions and three lamps; each mistake puts one out. Every six questions brings a new tree, moving from everyday names to Sino-Vietnamese, two steps and reverse questions.',
            'At the end, see points and stars: three with no mistakes, two with at most two, otherwise one. The name notebook keeps the names you have met.',
        ],
        tips: [
            'Start with a name you know well and count up or down one step at a time. You never type: just choose a name on the tree or an answer.',
            'Notice “tổ” on the ancestor side and “tôn” on the descendant side. Chinese characters can also help identify a relationship.',
            'Watch regional wording: ông cố may be cụ, ông sơ is kị; chút and chít are used differently in some books.',
            'Use Chip’s hint when stuck: it asks you to count rather than giving the answer. The notebook keeps names you have met.',
        ],
        facts: [
            'The tree has 19 positions: you in the middle, nine generations above and nine below. You are not counted among the 18.',
            'Generation names stay Vietnamese in every game interface language because they are what the game teaches; Sino-Vietnamese names also have Chinese characters.',
            'Wording differs between regions and books for some names, such as cụ and cố, kị and ông sơ, and chút and chít. The game notes this instead of choosing one version.',
            'A first-try correct answer earns 100, plus 20 for each previous consecutive correct answer up to 200; a retry earns 40. A mistake-free 48-question climb earns 9,300 points.',
        ],
        who: 'Great for students of language, players who enjoy remembering family relationships and families reviewing generation names together.',
        time: 'Six stages and a 48-question climb, with no timer. The game saves stars, records and the notebook; an unfinished round is not saved.',
        dare: 'Chip is hanging the name “thiên tổ”. Can you find its lantern?',
        share: {
            question: 'Why are there several names for ông cố, ông sơ and chít',
            topic: 'naming generations in a family tree',
            subject: 'culture and language',
        },
        note: 'Names can differ between regions and books; the game notes alternative wording and does not replace your own family records.',
    },
    cards: {
        zh: '从你上方九代到下方九代，通过六关和48题学习家族称谓与汉字。',
        es: 'Viaja de nueve generaciones sobre ti a nueve debajo y aprende nombres familiares y caracteres chinos.',
        hi: 'आपसे नौ पीढ़ियाँ ऊपर से नौ नीचे तक जाकर परिवार के नाम और चीनी अक्षर सीखें।',
        ar: 'من تسع أجيال فوقك إلى تسع أجيال تحتك، وتعلّم أسماء العائلة والحروف الصينية.',
        fr: 'De neuf générations au-dessus de vous à neuf en dessous, apprenez les noms de famille et les caractères chinois.',
        pt: 'De nove gerações acima de você a nove abaixo, aprenda nomes de família e caracteres chineses.',
        ru: 'От девяти поколений над вами до девяти ниже изучайте имена родни и китайские иероглифы.',
        ja: 'あなたより9世代上から9世代下まで、家族の呼び名と漢字を学ぼう。',
        ko: '나보다 9대 위에서 9대 아래까지 가족 호칭과 한자를 배워 보세요.',
        it: 'Da nove generazioni sopra di te a nove sotto, impara i nomi di famiglia e i caratteri cinesi.',
    },
};

export default article;
