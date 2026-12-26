import type { NewsArticle } from '@/src/lib/news/types';

const article: NewsArticle = {
    game: 'g9k-rice-breeder',
    topic: 'plants',
    date: '2026-12-25T19:25',
    chipOnCover: 'shown',
    shots: [
        {
            from: 'docs/nghiep-vu/anh/rice-breeder/3-parents-1440x900.webp',
            crop: [350, 160, 730],
            vi: 'Chọn hai giống bố mẹ để lai: tám cây con, mỗi chỗ khác nhau thì bốn cây theo bố và bốn cây theo mẹ.',
            en: 'Choose two parents to cross: eight offspring, with four taking after each parent wherever their traits differ.',
        },
        {
            from: 'docs/nghiep-vu/anh/rice-breeder/4b-two-traits-1440x900.webp',
            crop: [360, 0, 900],
            vi: 'Tám cây con sau khi xem DNA: mỗi thanh là một nhiễm sắc thể, màu cho biết đoạn đến từ giống nào.',
            en: 'Eight offspring after reading DNA: each bar is a chromosome and its colours show which variety each piece came from.',
        },
        {
            from: 'docs/nghiep-vu/anh/rice-breeder/7-flood-drought-salt-1440x900.webp',
            crop: [360, 200, 690],
            vi: 'Các ruộng gặp thời tiết khác nhau: hạn lúc làm bông và mặn lúc cây mạ; mỗi ruộng còn báo mùa sau.',
            en: 'Fields face different weather: drought at ear time and salt on seedlings; each also shows the next season.',
        },
    ],
    vi: {
        title: 'Chip Lai Giống Lúa: chọn giống chịu ngập, mặn và hạn qua tám mùa',
        dek: 'Ba ruộng, năm giống lúa có thật và tám mùa. Lai cây con, đọc DNA và chọn giống cho từng thời tiết để được nhiều giạ.',
        story: [
            'Chip đứng giữa ba ruộng lúa: vùng trũng, xa kênh và ven biển. Mỗi bao giống mang tên một giống lúa có thật và một số nền để so.',
            'Mỗi ruộng báo thời tiết mùa này và mùa sau. Dấu trên ruộng khớp dấu trên bao thì giống đó có đoạn DNA giúp cây lúc ấy; nhưng mỗi kiểu stress cần một cách khác.',
            'Chip có thể lai hai giống để được tám cây con, xem DNA rồi giữ một cây làm giống. Sau một mùa, dòng mới đủ hạt cho cả ba ruộng.',
        ],
        steps: [
            'Chọn “Tám mùa” cho lượt chính, “Đề hôm nay” để cùng một đề hoặc “Mùa nối mùa” để đi tới khi kho thóc cạn. Mỗi lượt có ba ruộng.',
            'Đọc thời tiết hiện tại và mùa sau trên từng ruộng. Chọn một bao giống để gieo, hoặc cho ruộng nghỉ, thả cá để chắc chắn được 22 giạ.',
            'Dùng “Gieo sớm” để né mặn lúc lúa trổ, nhưng bị bớt 12% giạ. Dòng mới chỉ có một bao, đủ một ruộng; sau một mùa thì đủ cho cả ba.',
            'Bấm “Lai giống”, chọn hai giống khác nhau. Bạn được tám cây con; ở mỗi đặc tính mà bố mẹ khác nhau, đúng bốn cây theo mỗi bên.',
            'Nhìn bằng mắt chỉ đoán được nền. Dùng “Xem DNA” với bộ kit để thấy Sub1, Saltol, đoạn chống hạn và 12 nhiễm sắc thể tô màu theo giống gốc; rồi giữ một cây hoặc không giữ cây nào.',
            'Gieo từng ruộng và đọc số giạ thu được. Sau tám mùa, xem tổng sản lượng, dòng tốt nhất và các trang sổ đã mở.',
        ],
        tips: [
            'Đối dấu thời tiết với dấu trên bao trước khi gieo. Sub1 giúp khi nước chìm rồi rút, không phải khi nước đọng lưng chừng cây nhiều tuần.',
            'Saltol giúp cây mạ chịu mặn, chưa chắc giúp lúc lúa trổ. Với mặn lúc trổ, gieo sớm để lúa chín trước.',
            'Nhìn dấu nhỏ báo mùa sau và lai sớm. Dòng mới chỉ có một bao, nên gieo trước một mùa để sau đó đủ giống cho cả ba ruộng.',
            'Chọn giống nhờ chỉ thị DNA vẫn là lai rồi chọn cây con; đó khác với đưa gen vào trong phòng thí nghiệm. Sổ giống lúa tách rõ ba cách.',
        ],
        facts: [
            'Năm giống gốc là AS996, OM6976, IR64-Sub1, FL478 và Way Rarem. Số nền và số giạ là quy tắc của game, không phải số liệu khảo nghiệm.',
            'Sub1A-1 giúp lúa chịu ngập chìm khoảng hai tuần. Ngập lâu hơn hoặc nước đọng lưng chừng là trường hợp khác; Sub1 không cứu được mọi mùa lũ.',
            'Saltol là một vùng gen trên nhiễm sắc thể số 1, giúp cây mạ chịu mặn tốt hơn. Khả năng chịu mặn lúc mạ và lúc trổ không đi cùng nhau.',
            'Một đoạn trên nhiễm sắc thể số 12 của Way Rarem giúp lúa giữ năng suất khi hạn đúng lúc làm bông. Game ghi rõ đây là mô hình, không phải kết quả khảo nghiệm.',
        ],
        who: 'Hợp với các bạn học Sinh học về di truyền và nông nghiệp, thích lai giống và cả gia đình muốn cùng tìm hiểu lúa ở đồng bằng sông Cửu Long.',
        time: 'Chế độ chính có tám mùa; game lưu các bước đã đi và tám cây con đang xem trên máy.',
        dare: 'Chip vừa lai AS996 với IR64-Sub1. Bạn có giữ được cây con mang Sub1 và nền cao không?',
        share: {
            question: 'Sub1 và Saltol giúp lúa qua ngập và mặn lúc nào',
            topic: 'di truyền và chọn giống lúa',
            subject: 'Sinh học',
        },
        note: 'Tên giống và đoạn DNA là có thật; số nền, giạ và thời tiết là mô hình của game, không phải số khảo nghiệm.',
    },
    en: {
        title: 'Chip’s Rice Breeders: choose flood, salt and drought tolerance through eight seasons',
        dek: 'Three fields, five real rice varieties and eight seasons. Cross offspring, read DNA and choose lines for each weather to harvest more baskets.',
        story: [
            'Chip stands between three rice fields: a low field, a field far from the canal and one by the sea. Each seed bag names a real rice variety and a base number to compare.',
            'Every field forecasts this season and the next. When the field’s sign matches a bag’s sign, that line has the DNA that helps at that time; each kind of stress needs a different response.',
            'Chip can cross two varieties to get eight offspring, read their DNA and keep one as seed. After one season, the new line has enough seed for all three fields.',
        ],
        steps: [
            'Choose “Eight seasons” for the main round, “Today’s fields” for the same set as everyone else or “Season after season” to continue until the store runs empty. Every round has three fields.',
            'Read current and next-season weather on each field. Choose a seed bag to sow, or let the field rest with fish for a sure 22 baskets.',
            'Use “Sow early” to avoid salt at flowering, but lose 12% of the harvest. A new line has one bag, enough for one field; after a season it has enough for all three.',
            'Press “Cross”, choose two different varieties and get eight offspring. Wherever the parents differ in a trait, exactly four offspring take after each side.',
            'Looking by eye only estimates the base. Use “Read the DNA” with a kit to see Sub1, Saltol, the drought segment and 12 chromosomes coloured by their original variety; then keep one plant or none.',
            'Sow each field and read the harvest. After eight seasons, see total baskets, the best line and the notebook pages you have unlocked.',
        ],
        tips: [
            'Match the weather sign to a bag’s sign before sowing. Sub1 helps when water covers the plant and then leaves, not when water stays halfway up for weeks.',
            'Saltol helps seedlings stand salt, but is not certain to help at flowering. For salt at flowering, sow early so rice ripens before it arrives.',
            'Look at the small sign for next season and start crossing early. A new line has one bag, so sow it a season ahead to have seed for all three fields.',
            'Choosing with DNA markers still means crossing and selecting offspring; it differs from inserting a gene in a laboratory. The rice notebook separates the three approaches.',
        ],
        facts: [
            'The five founder varieties are AS996, OM6976, IR64-Sub1, FL478 and Way Rarem. Base numbers and baskets are game rules, not trial data.',
            'Sub1A-1 helps rice survive about two weeks of complete submergence. Longer flooding or water halfway up is different; Sub1 does not save every flood.',
            'Saltol is a region on chromosome 1 that helps seedlings stand salt. Salt tolerance in seedlings and in flower do not necessarily go together.',
            'A segment on chromosome 12 of Way Rarem helps rice keep yield during drought at ear time. The game presents this as a model, not trial results.',
        ],
        who: 'Great for students of genetics and agriculture, players who enjoy breeding and families learning about rice in the Mekong Delta together.',
        time: 'The main mode has eight seasons; the game saves your steps and the eight offspring you are viewing on your device.',
        dare: 'Chip has just crossed AS996 with IR64-Sub1. Can you keep an offspring with Sub1 and a high base?',
        share: {
            question: 'When do Sub1 and Saltol help rice through flooding and salt',
            topic: 'rice genetics and breeding',
            subject: 'biology',
        },
        note: 'Variety names and DNA segments are real; base numbers, baskets and weather are the game’s model, not trial data.',
    },
    cards: {
        zh: '在三块稻田种植五个真实稻种，通过八个季节杂交、读取DNA并选择抗淹、抗盐和抗旱的品种。',
        es: 'Siembra cinco variedades reales de arroz en tres campos durante ocho estaciones, cruza y lee el ADN.',
        hi: 'तीन धान खेतों में पाँच वास्तविक किस्में बोएँ, आठ मौसम में संकरण करें और DNA पढ़ें।',
        ar: 'ازرع خمسة أنواع حقيقية من الأرز في ثلاث حقول خلال ثمانية مواسم، واعبرها واقرأ الحمض النووي.',
        fr: 'Semez cinq variétés réelles de riz sur trois parcelles pendant huit saisons, croisez et lisez l’ADN.',
        pt: 'Plante cinco variedades reais de arroz em três campos durante oito estações, cruze e leia o DNA.',
        ru: 'Посейте пять настоящих сортов риса на трёх полях за восемь сезонов, скрещивайте и читайте ДНК.',
        ja: '3つの水田に5つの実在する稲品種を植え、8季節で交配とDNA読取りをして選抜しよう。',
        ko: '세 논에 다섯 가지 실제 벼 품종을 심고 여덟 계절 동안 교배하고 DNA를 읽어 보세요.',
        it: 'Semenate cinque varietà reali di riso in tre campi per otto stagioni, incrociatele e leggete il DNA.',
    },
};

export default article;
