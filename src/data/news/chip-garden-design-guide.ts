import type { NewsArticle } from '@/src/lib/news/types';
import { GAME_QUIZZES } from '@/src/data/quiz/games';

const article: NewsArticle = {
    game: 'g9k-chip-garden-design',
    topic: 'plants',
    date: '2026-12-25T19:00',
    chipOnCover: 'shown',
    shots: [
        {
            from: 'docs/nghiep-vu/anh/chip-garden-design/4-garden-1440x900.webp',
            crop: [260, 0, 860],
            vi: 'Danh sách cây và bản vẽ ô đất của vườn ven sông; cảnh 3D cho thấy cách xếp cây.',
            en: 'The plant list and plot plan for the riverbank garden, with a 3D view of the planting layout.',
        },
        {
            from: 'docs/nghiep-vu/anh/chip-garden-design/6-salt-map-1440x900.webp',
            crop: [260, 0, 860],
            vi: 'Bấm “Xem đất” để tô mức mặn lên bản vẽ; các ô tím cho biết nơi cần cây chịu mặn hoặc ao bên cạnh.',
            en: 'Press “View soil” to shade the salt level on the plan; purple plots show where salt-tolerant plants or a nearby pond help.',
        },
        {
            from: 'docs/nghiep-vu/anh/chip-garden-design/13-year-1440x900.webp',
            crop: [540, 0, 900],
            vi: 'Hết một năm: vườn, số sao và điểm chia theo cây khoẻ, bóng mát, ong bướm, nước và lời nhờ.',
            en: 'After a year: the garden, its stars and points split into plant health, shade, pollinators, water and requests.',
        },
    ],
    vi: {
        title: 'Chip Thiết Kế Vườn: trồng 19 loài cây qua ba mùa',
        dek: 'Xếp 19 loài cây và đồ làm vườn trên năm mảnh đất, rồi xem cả khu vườn sống qua mùa mưa, mùa khô và mùa nóng.',
        story: [
            'Chip đứng ở vườn ven sông với năm mảnh đất khác nhau. Mỗi loài cây có nhu cầu về nắng, nước và độ mặn; chọn cây chỉ vì đẹp chưa đủ.',
            'Cây lớn che mát các ô xung quanh, ao trữ nước ngọt, mô đất giảm ngập và phủ rơm giữ ẩm. Người chơi phải nghĩ tới cả những tác động qua lại này.',
            'Sau một năm, Chip mở kết quả và sổ vườn. Ở đó có tên khoa học, nguồn kiến thức và lời nhắc với những cây độc.',
        ],
        steps: [
            'Chọn một trong năm mảnh đất, “Vườn của ngày” hoặc “Trồng tự do”. Bạn có thể bắt đầu từ đất trống hoặc hai mẫu gợi ý còn thiếu vài thứ.',
            'Chọn cây hoặc đồ làm vườn rồi chạm ô đất. Mỗi món tốn “công”; nút “Xem đất” hiện nắng, ngập, mặn và khô.',
            'Đặt lối đi, ao, giàn, mô đất hoặc phủ rơm theo nhu cầu. Sen cần ao, cây leo cần giàn; lối đi phải nối cổng với cửa hoặc sân.',
            'Bấm nút cho từng mùa về. Trước mùa khô và mùa nóng, chọn mức tưới: không tưới, tưới vừa hoặc tưới nhiều.',
            'Đọc báo cáo sau mỗi mùa: Chip chỉ ra tối đa ba cây đang mệt, lý do và cách sửa. Giữa hai mùa, bạn được thêm sáu công.',
            'Hết mùa nóng, xem điểm theo cây khoẻ, bóng mát, ong bướm, tiết kiệm nước và lời nhờ, rồi nhận sao. Trồng tự do không giới hạn công và không tính điểm.',
        ],
        tips: [
            'Xem lớp đất trước khi trồng. Một cây ưa nắng đặt dưới tán lớn có thể thiếu sáng, còn cây ưa bóng lại hợp chỗ râm.',
            'Cây lớn tạo bóng, ao làm các ô quanh bớt khô và bớt mặn, mô đất giảm ngập; phủ rơm giúp giữ nước. Hãy dùng chúng đúng chỗ.',
            'Ở mùa mặn, tưới nhiều có thể làm đất mặn thêm trừ khi có ao trữ nước ngọt bên cạnh. Đọc báo cáo để sửa từ nguyên nhân.',
            'Kiểm tra lời nhờ của mảnh đất và các cây độc như trúc đào, khoai môn. Sổ vườn có nguồn và lời nhắc an toàn.',
        ],
        facts: [
            'Game có 19 loài cây với tên khoa học và ghi chú nguồn. Thang nắng, ngập, mặn và công là quy tắc để chơi, không phải số đo của mọi khu vườn.',
            'Trong game, cây lớn che mát ô cạnh; ao giảm khô và mặn quanh nó; mô đất giảm ngập; phủ rơm giữ ẩm cho đất.',
            'Một năm trong game gồm mùa mưa, mùa khô và mùa nóng. Ba mùa này giúp người chơi so sánh nhu cầu cây, không phải lịch thời tiết chung cho mọi nơi.',
            'Trúc đào rất độc với người và động vật; khoai môn sống có thể gây bỏng rát miệng. Game nhắc không trồng gần trẻ nhỏ và không đốt lá cành.',
        ],
        who: 'Hợp với các bạn học Sinh học về cây trồng, thích thiết kế không gian và cả gia đình muốn cùng lập một khu vườn an toàn.',
        time: 'Một năm có ba mùa và mỗi mùa có một báo cáo. Game lưu vườn đang làm, kỷ lục và sổ vườn trên máy.',
        dare: 'Chip đã trồng 14 cây ở vườn ven sông. Bạn có giữ được cả vườn qua mùa mặn không?',
        share: {
            question: 'Cây che mát, ao và mô đất giúp vườn qua các mùa như thế nào',
            topic: 'trồng cây theo nắng, nước và độ mặn',
            subject: 'Sinh học',
        },
        note: 'Mức nắng, ngập, mặn và công là thang của game. Trước khi trồng thật, hãy hỏi người lớn và cán bộ nông nghiệp ở địa phương.',
        quiz: GAME_QUIZZES['g9k-chip-garden-design'].vi,
    },
    en: {
        title: 'Chip Designs a Garden: grow 19 plants through three seasons',
        dek: 'Place 19 plants and garden tools on five plots, then watch the whole garden through rainy, dry and hot seasons.',
        story: [
            'Chip stands in a riverbank garden with five different plots. Every plant has needs for light, water and salinity; choosing only for looks is not enough.',
            'Large trees shade nearby plots, ponds store fresh water, mounds reduce flooding and mulch holds moisture. Players must consider these effects on one another.',
            'After a year, Chip opens the results and garden notebook. It contains scientific names, sources and warnings about toxic plants.',
        ],
        steps: [
            'Choose one of five plots, “Garden of the day” or “Free planting”. Start from empty soil or one of two sketches that still need a few things.',
            'Choose a plant or garden tool and tap a soil plot. Each item costs “work”; “View soil” shows sun, flooding, salinity and dryness.',
            'Place a path, pond, frame, mound or mulch as needed. Lotus needs a pond, climbing plants need a frame; paths must link the gate to a door or patio.',
            'Press the button for each season. Before the dry and hot seasons, choose no watering, moderate watering or plenty of water.',
            'Read the report after each season: Chip points out up to three tired plants, the reason and a fix. You receive six more work between seasons.',
            'After the hot season, see points for plant health, shade, pollinators, water saving and requests, then earn stars. Free planting has unlimited work and no score.',
        ],
        tips: [
            'View the soil layer before planting. A sun-loving plant under a large tree may lack light, while a shade-loving plant may suit that spot.',
            'Large trees make shade, ponds reduce dryness and salinity nearby, mounds reduce flooding and mulch holds water. Use each tool in the right place.',
            'In the saline season, heavy watering can make soil saltier unless there is a nearby pond storing fresh water. Read the report to fix the cause.',
            'Check the plot requests and toxic plants such as oleander and taro. The notebook includes sources and safety reminders.',
        ],
        facts: [
            'The game has 19 plants with scientific names and sourced notes. Its light, flooding, salinity and work levels are play rules, not measurements for every garden.',
            'In the game, large trees shade neighbouring plots; ponds reduce dryness and salinity around them; mounds reduce flooding; mulch retains soil moisture.',
            'A game year has rainy, dry and hot seasons. These let players compare plant needs; they are not a weather calendar for everywhere.',
            'Oleander is highly toxic to people and animals; raw taro can cause a burning mouth. The game warns against planting near children and burning leaves or branches.',
        ],
        who: 'Great for students learning about crops, players who enjoy spatial design and families planning a safe garden together.',
        time: 'A year has three seasons and a report after each one. The game saves your garden, records and notebook on your device.',
        dare: 'Chip has planted 14 plants in the riverbank garden. Can you keep the whole garden through the saline season?',
        share: {
            question: 'How do shade trees, ponds and mounds help a garden through the seasons',
            topic: 'growing plants for sun, water and salinity',
            subject: 'biology',
        },
        note: 'Light, flooding, salinity and work are game levels. Before planting for real, ask an adult and your local agricultural officer.',
        quiz: GAME_QUIZZES['g9k-chip-garden-design'].en,
    },
    cards: {
        zh: '在五块地块上种植 19 种植物和园艺工具，体验雨季、旱季和热季的变化。',
        es: 'Planta 19 especies y herramientas en cinco parcelas y observa el jardín durante tres estaciones.',
        hi: 'पाँच भूखंडों में 19 पौधे और बागवानी उपकरण लगाकर तीन मौसमों में बगीचे की देखभाल करें।',
        ar: 'ازرع 19 نوعًا من النباتات وأدوات البستنة في خمس قطع أرض واتبع فصول السنة الثلاثة.',
        fr: 'Plantez 19 espèces et des outils de jardinage sur cinq parcelles pendant trois saisons.',
        pt: 'Plante 19 espécies e ferramentas de jardinagem em cinco canteiros ao longo de três estações.',
        ru: 'Посадите 19 видов растений и садовый инвентарь на пяти участках и пройдите три сезона.',
        ja: '5つの区画に19種の植物と園芸道具を配置し、雨季・乾季・暑季の庭を育てよう。',
        ko: '다섯 구역에 19종 식물과 정원 도구를 심고 세 계절의 정원을 가꿔 보세요.',
        it: 'Pianta 19 specie e attrezzi da giardino in cinque appezzamenti attraverso tre stagioni.',
    },
};

export default article;
