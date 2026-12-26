import type { NewsArticle } from '@/src/lib/news/types';

const article: NewsArticle = {
    game: 'g9k-tide-maze',
    topic: 'arcade',
    date: '2026-12-25T18:35',
    chipOnCover: 'shown',
    shots: [
        {
            from: 'docs/nghiep-vu/anh/tide-maze/1-home-1440x900.webp',
            crop: [160, 0, 900],
            vi: 'Màn đầu với chòi mái cam, các gò cao và vòng tròn để trồng trụ mầm.',
            en: 'The home screen with an orange-roofed hut, high mounds and rings for planting young trees.',
        },
        {
            from: 'docs/nghiep-vu/anh/tide-maze/3-where-will-it-flood-1440x900.webp',
            crop: [160, 100, 800],
            vi: 'Bấm “Nước tới đâu?” để nhìn các ô sẽ chìm trong mười giây tới; bọt nước báo chỗ sắp ngập.',
            en: 'Press “Where will it flood?” to see plots that will submerge in ten seconds; bubbles warn of flooding.',
        },
        {
            from: 'docs/nghiep-vu/anh/tide-maze/4-high-tide-1440x900.webp',
            crop: [540, 100, 800],
            vi: 'Lúc nước cao nhất, chỉ gò và chòi còn khô; Chip cần về chỗ cao trước khi đường thấp chìm.',
            en: 'At the highest tide only mounds and huts stay dry; Chip must reach high ground before low paths vanish.',
        },
    ],
    vi: {
        title: 'Chip Và Con Nước: nhặt rác, trồng đước và về chòi trước thủy triều',
        dek: 'Đi trong mê cung đổi hình theo mực nước. Ba con nước mỗi lượt, sáu món trong giỏ và một đường về chỗ cao.',
        story: [
            'Chip đứng ở chòi mái cam trong rừng ngập mặn. Xung quanh là rác nhựa, trụ mầm và những ô bùn thấp sẽ chìm khi nước lên.',
            'Chip nhặt được mấy món rồi chợt thấy bọt nước ở mép đường. Lúc này không phải cứ nhặt thêm là tốt; phải nghĩ tới đường về chòi.',
            'Khi bị nước đuổi kịp, Chip ngồi lên phao và trôi về gò gần nhất. Đồ trong giỏ rơi lại xuống bãi, nhưng Chip không chết và điểm đã có vẫn giữ.',
        ],
        steps: [
            'Chọn “Chuyến chung” để mọi người cùng một bản đồ, “Chuyến hôm nay” cho đề theo ngày, hoặc “Chơi theo mã” với mã bảy ký tự.',
            'Chạm một ô để Chip tự đi, hoặc kéo để lái. Trên bàn phím dùng mũi tên hoặc WASD; phím cách mở “Nước tới đâu?”.',
            'Đi qua rác để nhặt. Giỏ chứa sáu món; khi đầy, Chip báo “Giỏ đầy rồi, về chòi thôi”.',
            'Mang rác về chòi mái cam để đổ. Đi qua vòng tròn có hình cây với trụ mầm trong giỏ để trồng; cả bản đồ có sáu chỗ trồng.',
            'Quan sát thanh nước và bọt ở mép ô. Bấm “Nước tới đâu?” để tô vùng sẽ chìm trong mười giây tới, dùng thoải mái không trừ điểm.',
            'Về gò cỏ hoặc chòi trước lúc nước cao nhất. Hết ba con nước, game hiện điểm, rác đã dọn, cây đã trồng và số lần ở chỗ cao.',
        ],
        tips: [
            'Trước khi nhặt thêm, hãy nhìn đường về chòi gần nhất. Một giỏ đầy ở xa chòi có thể khiến bạn về muộn.',
            'Ưu tiên trụ mầm khi đi qua vòng tròn có hình cây. Trồng xong mới quay lại nhặt rác nếu đường còn khô.',
            'Dùng “Nước tới đâu?” mỗi khi đổi hướng. Nút này không trừ điểm, nên hãy xem trước thay vì đoán.',
            'Nếu lên phao, hãy đợi trôi về gò rồi tính đường mới. Đồ đã rơi xuống bãi có thể nhặt lại khi nước rút.',
        ],
        facts: [
            'Thủy triều lên xuống theo lịch dự đoán được, khác với lũ bất ngờ. Game chọn thủy triều để người chơi nhìn trước được nước.',
            'Rừng ngập mặn có rễ đan vào bùn, giữ đất và là nơi nhiều loài sinh sống. Đây là hệ sinh thái cần được bảo vệ.',
            'Rác nhựa trên bãi bồi có thể trôi theo nước và làm hại sinh vật nếu không được thu gom đúng cách.',
            'Độ cao ô, thời gian mỗi con nước và số món là quy tắc của game, không phải số đo của một bãi bồi thật.',
        ],
        who: 'Hợp với các bạn thích mê cung, tính đường và cả gia đình muốn nói về rừng ngập mặn Cần Giờ.',
        time: 'Mỗi lượt kéo dài 150 giây cho ba con nước. Rời tab thì game tạm dừng; mã bảy ký tự giúp mở lại cùng một bản đồ.',
        dare: 'Chip vừa nhặt sáu món và còn phải về chòi. Bạn có về kịp trước nước lên không?',
        share: {
            question: 'Làm sao để về chòi kịp khi nước đang lên trong rừng ngập mặn',
            topic: 'rừng ngập mặn và thủy triều',
            subject: 'Khoa học tự nhiên',
        },
        note: 'Ngoài đời, đừng tự ra bãi bồi khi nước đang lên. Game chỉ là mô hình đơn giản.',
    },
    en: {
        title: 'Chip and the Tide: collect litter, plant mangroves and reach the hut in time',
        dek: 'Explore a maze that changes with the water. Three tides a round, six items in the basket and one route to high ground.',
        story: [
            'Chip stands at an orange-roofed hut in the mangroves. Around are plastic litter, young trees and low mud plots that will submerge as the water rises.',
            'Chip has picked up a few items when bubbles appear at the edge of the path. Now collecting more is not always best; you must think about the route back to the hut.',
            'When the water catches up, Chip sits on a float and drifts to the nearest mound. The basket drifts back onto the mud, but Chip does not die and keeps the points already earned.',
        ],
        steps: [
            'Choose “Shared trip” for everyone’s map, “Today’s trip” for the daily set, or “Play by code” with a seven-character code.',
            'Tap a plot for Chip to walk there, or drag to steer. On a keyboard use arrows or WASD; Space opens “Where will it flood?”.',
            'Walk over litter to pick it up. The basket holds six items; when full, Chip says “The basket is full, back to a hut”.',
            'Take litter to an orange-roofed hut to unload it. Walk over a ring with a little tree while carrying a young tree to plant it; there are six planting places on the map.',
            'Watch the water gauge and bubbles at plot edges. Press “Where will it flood?” to highlight plots that will submerge in ten seconds; it costs no points.',
            'Reach a grassy mound or hut before the highest tide. After three tides, see points, litter cleared, trees planted and times on high ground.',
        ],
        tips: [
            'Before picking up another item, look for the nearest route back to a hut. A full basket far from a hut can make you late.',
            'Prioritize young trees when passing a ring with a tree symbol. Plant first, then collect litter if the path stays dry.',
            'Use “Where will it flood?” whenever you change direction. It costs no points, so look before guessing.',
            'If you reach the float, wait to drift to a mound and plan a new route. Items dropped into the mud can be collected again when the water goes down.',
        ],
        facts: [
            'Tides follow a predictable schedule, unlike a sudden flood. The game uses tides so players can see the water coming.',
            'Mangrove roots interlock in mud, hold soil and provide habitat for many species. This ecosystem needs protection.',
            'Plastic litter on mudflats can drift with water and harm wildlife if it is not collected properly.',
            'Plot heights, tide duration and item counts are game rules, not measurements of a real mudflat.',
        ],
        who: 'Great for players who enjoy mazes, route planning and families learning about the Can Gio mangroves.',
        time: 'Each round lasts 150 seconds for three tides. Leaving the tab pauses the game; a seven-character code reopens the same map.',
        dare: 'Chip has six items and still has to reach the hut. Can you get back before the water rises?',
        share: {
            question: 'How do you reach the hut in time while the tide rises in a mangrove forest',
            topic: 'mangroves and tides',
            subject: 'science',
        },
        note: 'In real life, never walk out on mudflats on your own while the tide is rising. The game is a simple model.',
    },
    cards: {
        zh: '在随潮水变化的迷宫中捡垃圾、种树苗，并在水涨前回到草屋。',
        es: 'Explora un laberinto que cambia con el agua, recoge basura y planta antes de volver al refugio.',
        hi: 'जलस्तर के साथ बदलने वाले भूलभुलैया में कचरा उठाएं, पौधे लगाएं और ज्वार से पहले आश्रय लौटें।',
        ar: 'استكشف متاهة تتغير مع الماء، واجمع القمامة وازرع قبل عودة المد إلى الملجأ.',
        fr: 'Explore un labyrinthe qui change avec l’eau, ramasse les déchets et plante avant de revenir au refuge.',
        pt: 'Explore um labirinto que muda com a água, colete lixo e plante antes de voltar ao refúgio.',
        ru: 'Исследуйте лабиринт, меняющийся с водой, собирайте мусор и сажайте, пока не вернулись в укрытие.',
        ja: '水位で形が変わる迷路を進み、ゴミを拾って苗を植え、満ちる前に小屋へ戻ろう。',
        ko: '물높이에 따라 바뀌는 미로를 탐험하고 쓰레기를 수집하며 묘목을 심은 뒤 대피소로 돌아오세요.',
        it: 'Esplora un labirinto che cambia con l’acqua, raccogli i rifiuti e pianta prima di tornare al rifugio.',
    },
};

export default article;
