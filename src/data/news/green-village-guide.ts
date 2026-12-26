import type { NewsArticle } from '@/src/lib/news/types';

const article: NewsArticle = {
    game: 'g9k-green-village',
    topic: 'puzzle',
    date: '2026-12-25T18:45',
    chipOnCover: 'shown',
    shots: [
        {
            from: 'docs/nghiep-vu/anh/green-village/1-home-1440x900.webp',
            crop: [500, 0, 900],
            vi: 'Bản đồ làng với sông, đường và ô đất; bên phải là danh sách mười hai làng để chọn.',
            en: 'The village map with a river, roads and empty plots; twelve villages to choose from are on the right.',
        },
        {
            from: 'docs/nghiep-vu/anh/green-village/3-day-10-1440x900.webp',
            crop: [0, 0, 900],
            vi: 'Ngày 10: đặt cây làm mát ô quanh, nối nhà với đường và đọc “Việc của làng”.',
            en: 'Day 10: plant trees to cool nearby plots, connect houses to roads and read “Village tasks”.',
        },
        {
            from: 'docs/nghiep-vu/anh/green-village/9-result-1440x900.webp',
            crop: [450, 180, 650],
            vi: 'Hết 30 ngày: điểm, số người ở chỗ sạch và số nhà có bóng mát hiện trên một thẻ.',
            en: 'After 30 days: points, residents in clean areas and homes with shade appear on one card.',
        },
    ],
    vi: {
        title: 'Chip Xây Làng Xanh: 30 ngày trồng cây, nối đường và giữ không khí sạch',
        dek: 'Đặt nhà, đường, cây, cửa hàng và trạm xe buýt trên bản đồ có sông. Mẹo để dân cư đông mà điểm vẫn cao.',
        story: [
            'Chip nhận một mảnh đất còn trống bên dòng sông. Ban đầu Chip chỉ nghĩ tới những ngôi nhà thật cao, nhưng rồi phát hiện nhà không nối đường thì không có người tới ở.',
            'Chip trồng thêm cây quanh nhà. Những ô xung quanh mát hơn, nhưng khói từ xưởng vẫn lan sang ô khác; cây không phải chiếc quạt khổng lồ.',
            'Sau ba mươi ngày, Chip đếm dân cư, bóng mát và không khí sạch. Một bản đồ đẹp không chỉ là nhiều nhà cao.',
        ],
        steps: [
            'Chọn một trong mười hai làng, hoặc “Làng hôm nay” để mọi người cùng xây một bản đồ. Mỗi làng có sông, đồi và đường vào riêng.',
            'Chọn “Đường” rồi chạm ô để nối các công trình ra cổng làng. Nhà, cửa hàng, xưởng và trạm xe buýt đều cần đường nối.',
            'Chọn “Nhà” để thêm dân cư, “Cây” để làm mát tám ô quanh, “Cửa hàng” để thu gạch và “Xưởng” để có nhiều gạch hơn nhưng khói lan hai ô.',
            'Bấm “Cho ngày trôi” để làng trải qua một ngày. Đọc “Việc của làng” để biết mục tiêu nào đã xong và mục tiêu nào còn thiếu.',
            'Dùng “Xem làng” để đổi cách nhìn giữa không khí, bóng mát và giao thông. Khi hết ngày 30, xem điểm và số sao.',
        ],
        tips: [
            'Nối đường trước khi đặt thật nhiều nhà. Một ngôi nhà bên đường đông dân sẽ đóng góp nhiều hơn một ngôi nhà cô lập.',
            'Cây chỉ làm mát, không xoá khói. Muốn không khí sạch hơn, hãy dời xưởng ra xa nhà hoặc bớt xưởng.',
            'Cửa hàng cần người trong hai ô quanh nó. Đặt cửa hàng gần cụm nhà trước, rồi mới nghĩ tới xưởng.',
            'Trạm xe buýt bớt nửa số xe trong hai ô. Đặt trạm ở đoạn đường đông trước khi tăng số nhà.',
        ],
        facts: [
            'Trong game, mỗi cây làm mát tám ô quanh nó. Đây là luật trò chơi, không phải số đo ở mọi thành phố.',
            'Khói từ xưởng lan hai ô trong game. Cây không xoá khói, nên dời xưởng ra xa là cách rõ ràng hơn.',
            'Một xe buýt chở được nhiều người hơn ô tô riêng. Trạm trong game chỉ bớt nửa số xe trên hai ô, không hứa hết kẹt đường.',
            'Mặt bê tông có thể giữ nóng tới buổi tối. Vì vậy trồng cây và giảm bề mặt bê tông đều có ích cho một đô thị mát hơn.',
        ],
        who: 'Hợp với các bạn thích xếp hình, quy hoạch và cả gia đình muốn cùng nghĩ về một ngôi làng dễ sống.',
        time: 'Khoảng 10–15 phút cho một làng 30 ngày. Game tự lưu bản đang xây trên máy.',
        dare: 'Chip đã có 146 người trong làng và 9 nhà có bóng mát. Làng của bạn đông dân hơn không?',
        share: {
            question: 'Cây trong làng chỉ làm mát hay còn xoá được khói từ xưởng',
            topic: 'cách quy hoạch một ngôi làng xanh',
            subject: 'Khoa học tự nhiên',
        },
        note: 'Số dân, gạch và điểm là quy tắc của game, không phải số liệu dự báo cho một ngôi làng ngoài đời.',
    },
    en: {
        title: 'Chip Builds a Green Village: 30 days of trees, roads and clean air',
        dek: 'Place homes, roads, trees, shops and bus stops on a map with a river. Tips for a busy village that still scores well.',
        story: [
            'Chip receives an empty plot beside a river. At first Chip only thinks about tall houses, but then discovers that homes not connected to a road get no residents.',
            'Chip plants more trees around the homes. The surrounding plots get cooler, but smoke from a workshop still spreads; a tree is not a giant fan.',
            'After thirty days, Chip counts residents, shade and clean air. A beautiful village is not just many tall houses.',
        ],
        steps: [
            'Choose one of twelve villages, or “Village of the day” so everyone builds the same map. Each village has its own river, hills and entrance road.',
            'Choose “Road” and tap a plot to connect buildings to the village gate. Homes, shops, workshops and bus stops all need a road connection.',
            'Choose “Home” for residents, “Tree” to cool eight surrounding plots, “Shop” to earn bricks and “Workshop” for more bricks but smoke across two plots.',
            'Press “Let the day pass”. Read “Village tasks” to see which goals are complete and which still need work.',
            'Use “View village” to switch between air, shade and traffic. After day 30, see your points and stars.',
        ],
        tips: [
            'Connect roads before placing lots of homes. A busy house beside a road contributes more than an isolated one.',
            'Trees only cool; they do not remove smoke. To get cleaner air, move workshops away from homes or use fewer workshops.',
            'Shops need people in the two plots around them. Put a shop near a cluster of homes before thinking about workshops.',
            'A bus stop halves the cars in two plots. Put one on a busy road before adding more homes.',
        ],
        facts: [
            'In the game, each tree cools eight surrounding plots. This is a game rule, not a measurement for every city.',
            'Workshop smoke spreads across two plots in the game. Trees do not remove it, so moving workshops away is a clearer solution.',
            'One bus carries more people than a private car. The in-game stop only halves cars on two plots; it does not promise an end to traffic jams.',
            'Concrete can hold heat into the evening. That is why planting trees and reducing concrete surfaces can help make a city cooler.',
        ],
        who: 'Great for players who enjoy spatial puzzles, planning and families thinking together about an easier-to-live-in village.',
        time: 'About 10–15 minutes for one 30-day village. The game saves your unfinished village on your device.',
        dare: 'Chip has 146 residents and 9 homes with shade. Does your village have more people?',
        share: {
            question: 'Do trees in a village only cool or can they also remove workshop smoke',
            topic: 'how to plan a green village',
            subject: 'science',
        },
        note: 'Population, bricks and points are game rules, not forecasts for a real village.',
    },
    cards: {
        zh: '在有河流的地图上建造房屋、道路、树木和公交站，用 30 天打造宜居绿村。',
        es: 'Construye casas, caminos, árboles, tiendas y paradas de autobús en un mapa con río durante 30 días.',
        hi: 'नदी वाले नक्शे पर घर, रास्ते, पेड़, दुकान और बस स्टॉप बनाएं और 30 दिनों में हरा गांव तैयार करें।',
        ar: 'ابن المنازل والطرق والأشجار والمتاجر ومحطات الحافلات على خريطة بها نهر خلال 30 يومًا.',
        fr: 'Construis maisons, routes, arbres, magasins et arrêts de bus sur une carte avec une rivière pendant 30 jours.',
        pt: 'Construa casas, estradas, árvores, lojas e paradas de ônibus em um mapa com rio durante 30 dias.',
        ru: 'Стройте дома, дороги, деревья, магазины и остановки автобусов на карте с рекой в течение 30 дней.',
        ja: '川のある地図に家、道、木、店、バス停を置き、30日で緑豊かな村を作ろう。',
        ko: '강이 있는 지도에 집, 도로, 나무, 가게, 버스 정류장을 놓고 30일 동안 녹색 마을을 만들어 보세요.',
        it: 'Costruisci case, strade, alberi, negozi e fermate dell’autobus su una mappa con un fiume per 30 giorni.',
    },
};

export default article;
