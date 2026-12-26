import type { NewsArticle } from '@/src/lib/news/types';

const article: NewsArticle = {
    game: 'g9k-chip-tallest-tower',
    topic: 'arcade',
    date: '2026-12-25T19:10',
    chipOnCover: 'shown',
    shots: [
        {
            from: 'docs/nghiep-vu/anh/chip-tallest-tower/1-home-1440x900.webp',
            crop: [0, 0, 880],
            vi: 'Màn đầu công trường với toà tháp cao và đội công nhân; sáu chặng bắt đầu từ đây.',
            en: 'The construction-site home screen with a tall tower and the work crew; the six stages begin here.',
        },
        {
            from: 'docs/nghiep-vu/anh/chip-tallest-tower/2-piles-1440x900.webp',
            crop: [540, 0, 900],
            vi: 'Chặng móng: cọc khoan và ba lớp đất; giữ nút khoan rồi thả khi sức bám vào vùng xanh.',
            en: 'The foundation stage: piles, drilling and three soil layers; hold the drill and release when grip enters the green zone.',
        },
        {
            from: 'docs/nghiep-vu/anh/chip-tallest-tower/5-wind-1440x900.webp',
            crop: [430, 0, 900],
            vi: 'Chặng chống gió: chọn hình vuông hoặc ba cánh, đổi bề ngang năm đoạn và kéo thanh gió.',
            en: 'The wind stage: choose square or three-wing, change the width of five tiers and drag the wind slider.',
        },
    ],
    vi: {
        title: 'Chip Chinh Phục Tháp Cao Nhất Thế Giới: sáu chặng xây dựng',
        dek: 'Khoan cọc, xếp lõi ba cánh, chống gió, bơm bê tông, chọn đá lạnh và giữ chóp thẳng qua sáu chặng.',
        story: [
            'Chip đứng trên công trường trước một toà tháp cao như Burj Khalifa. Mỗi chặng là một việc kỹ sư phải làm, từ móng tới chóp.',
            'Chip không để tháp sập hay ai bị thương. Làm ẩu thì tháp lắc nhiều hơn, bơm chậm hơn hoặc chóp lên chậm; không có đồng hồ đếm ngược.',
            'Sau sáu chặng, Chip cộng điểm từng phần và mở sổ kỹ sư. Ở đó giải thích vì sao móng, lõi, gió, bê tông và chóp đều quan trọng.',
        ],
        steps: [
            'Bắt đầu lượt sáu chặng theo thứ tự: móng, lõi ba cánh, chống gió, bơm bê tông, trời nóng và chóp. Mỗi chặng được từ 100 tới 1.000 điểm.',
            'Ở chặng móng, giữ nút khoan cho năm cọc rồi thả khi sức bám vào vùng xanh. Sau đó bật dòng điện chống gỉ và xem cốt thép qua nhiều năm.',
            'Ở chặng lõi, chạm một cánh hoặc dùng nút để đặt 12 khối vào ba cánh. Giữ bọt nước ở giữa vòng tròn để tải trọng cân hơn.',
            'Ở chặng chống gió, chọn hình vuông hoặc ba cánh, đổi bề ngang năm đoạn và kéo thanh gió từ 0 tới 240 km/h để xem đồ thị độ lắc.',
            'Ở chặng bơm, giữ và thả để kim nằm trong vùng xanh đang dâng theo độ cao. Ở chặng trời nóng, chọn ngày hay đêm và số kg đá cho năm xe.',
            'Ở chặng chóp, đẩy trái hoặc phải để giữ chóp thẳng khi gió đổi. Hết chặng sáu, xem tổng điểm tối đa 6.000, sao và sổ kỹ sư.',
        ],
        tips: [
            'Ở chặng móng, nhìn thanh sức bám chứ không chỉ nhìn độ sâu. Thả khi kim vào vùng xanh để cọc giữ chắc hơn.',
            'Ở chặng lõi, phân bố khối đều giữa ba cánh và theo dõi bọt nước. Cách xếp cân sẽ cho điểm cao hơn.',
            'Ở chặng gió, thử vài bề ngang rồi kéo thanh gió. Đoạn rộng và đoạn hẹp có xoáy gió không cùng nhịp; đồ thị giúp so sánh.',
            'Ở chặng trời nóng, đá thay một phần nước và tan để lấy nhiệt. Với chóp, đẩy nhẹ và sửa sớm khi tháp bắt đầu lệch.',
        ],
        facts: [
            'Dữ liệu trong game ghi Burj Khalifa cao 828 m, 163 tầng và khánh thành năm 2010, tính tới năm 2026. Đây là số liệu của toà nhà, không phải điểm của game.',
            'Cọc trong mô hình có độ sâu khoảng 43–50 m. Số liệu này là cách game chọn tình huống, không phải hướng dẫn khoan cho mọi công trình.',
            'Bơm bê tông lên cao cần giữ áp lực trong vùng phù hợp; vùng này thay đổi theo độ cao trong game.',
            'Đá lạnh thay một phần nước và tan để lấy nhiệt. Sổ kỹ sư cũng nhắc không tự leo nhà cao tầng hoặc giàn giáo.',
        ],
        who: 'Hợp với các bạn thích kỹ thuật, xếp hình và cả gia đình muốn tìm hiểu vì sao một toà tháp cao cần nhiều bộ phận cùng làm việc.',
        time: 'Sáu chặng, mỗi chặng tối đa 1.000 điểm. Game lưu lượt dở sau mỗi chặng và kỷ lục trên máy.',
        dare: 'Chip mới xong chặng móng. Bạn có giữ được tháp thẳng qua sáu chặng không?',
        share: {
            question: 'Vì sao tháp cao cần móng, lõi ba cánh và cách chống gió',
            topic: 'kỹ thuật xây tháp cao',
            subject: 'Khoa học tự nhiên',
        },
        note: 'Đây là mô hình chơi, không phải hướng dẫn khoan, bơm bê tông hay leo tháp. Không tự leo nhà cao tầng hoặc giàn giáo.',
    },
    en: {
        title: 'Chip Conquers the World’s Tallest Tower: six construction stages',
        dek: 'Drill piles, balance a three-wing core, fight wind, pump concrete, choose ice and keep the spire straight through six stages.',
        story: [
            'Chip stands at a construction site before a tall tower like the Burj Khalifa. Each stage is a job an engineer must do, from the foundation to the spire.',
            'Chip does not let the tower collapse or anyone get hurt. Poor choices make it sway more, pumping slower or the spire rise more slowly; there is no countdown.',
            'After six stages, Chip adds the points for each part and opens the engineer’s notebook, explaining why foundation, core, wind, concrete and spire all matter.',
        ],
        steps: [
            'Start a six-stage round in order: foundation, three-wing core, wind resistance, concrete pumping, hot weather and spire. Each stage earns 100 to 1,000 points.',
            'In the foundation stage, hold the drill for five piles and release when grip enters the green zone. Then switch on rust protection and watch the rebar over the years.',
            'In the core stage, tap a wing or use a button to place 12 blocks among three wings. Keep the bubble in the centre circle for better balance.',
            'In the wind stage, choose square or three-wing, change the width of five tiers and drag the wind slider from 0 to 240 km/h to see the sway graph.',
            'In the pumping stage, hold and release to keep the needle in the green band rising with height. In the hot-weather stage, choose day or night and kilograms of ice for five trucks.',
            'In the spire stage, push left or right to keep it straight as gusts change. After stage six, see the total of up to 6,000 points, stars and the engineer’s notebook.',
        ],
        tips: [
            'In the foundation stage, watch the grip meter rather than depth alone. Release in the green zone for firmer piles.',
            'In the core stage, distribute blocks evenly among the three wings and watch the bubble. A balanced arrangement scores higher.',
            'In the wind stage, try several widths and drag the slider. Wide and narrow tiers have vortices out of phase; the graph helps compare them.',
            'In the hot-weather stage, ice replaces some water and absorbs heat as it melts. For the spire, make small corrections early when it starts to lean.',
        ],
        facts: [
            'The game data records the Burj Khalifa at 828 m, 163 floors and opened in 2010, as of 2026. These are building facts, not game points.',
            'The model’s piles are about 43–50 m deep. This is how the game chooses situations, not drilling instructions for every project.',
            'Pumping concrete high requires pressure in a suitable band; that band changes with height in the game.',
            'Ice replaces some water and absorbs heat as it melts. The engineer’s notebook also warns against climbing tall buildings or scaffolding yourself.',
        ],
        who: 'Great for players who enjoy engineering and spatial puzzles and families discovering how many parts work together in a tall tower.',
        time: 'Six stages, each worth up to 1,000 points. The game saves your unfinished round after each stage and your record on your device.',
        dare: 'Chip has just finished the foundation stage. Can you keep the tower straight through all six stages?',
        share: {
            question: 'Why do tall towers need a foundation, a three-wing core and wind resistance',
            topic: 'engineering a tall tower',
            subject: 'science',
        },
        note: 'This is a play model, not instructions for drilling, pumping concrete or climbing a tower. Never climb tall buildings or scaffolding yourself.',
    },
    cards: {
        zh: '通过六个建造阶段：打桩、平衡三翼核心、抵抗风、泵送混凝土、选择冰块并保持塔尖稳定。',
        es: 'Supera seis etapas de construcción: pilotes, núcleo de tres alas, viento, hormigón, hielo y la aguja.',
        hi: 'छह निर्माण चरण पूरे करें: पाइल, तीन विंग कोर, हवा, कंक्रीट, बर्फ और टावर की चोटी।',
        ar: 'أكمل ست مراحل بناء: الأساسات والقلب ثلاثي الأذرع والرياح والخرسانة والثلج وقمة البرج.',
        fr: 'Réussissez six étapes de construction : pieux, noyau à trois ailes, vent, béton, glace et flèche.',
        pt: 'Complete seis etapas de construção: estacas, núcleo de três asas, vento, concreto, gelo e a agulha.',
        ru: 'Пройдите шесть этапов строительства: сваи, трёхлопастное ядро, ветер, бетон, лёд и шпиль.',
        ja: '6つの建設ステージを進み、パイル、3翼コア、風対策、コンクリート、氷、塔の頂部を操作しよう。',
        ko: '기초, 3익 코어, 바람, 콘크리트, 얼음과 첨탑을 다룬 여섯 건설 단계를 완료하세요.',
        it: 'Completa sei fasi edili: pali, nucleo a tre ali, vento, calcestruzzo, ghiaccio e guglia.',
    },
};

export default article;
