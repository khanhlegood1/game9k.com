import type { WikiPage } from '@/src/lib/wiki/types';

export default {
    category: 'games',
    slug: 'g9k-chip-garden-design',
    text: {
        vi: {
            title: 'Chip thiết kế vườn',
            summary: 'Chip thiết kế vườn là game làm vườn: xếp 19 loài cây trên 5 mảnh đất, qua ba mùa mưa, khô, nóng.',
            body: `Chip thiết kế vườn là game làm vườn và thiết kế không gian. Chip đứng ở vườn ven sông với năm mảnh đất khác nhau. Bạn xếp 19 loài cây và đồ làm vườn lên các ô, rồi xem cả khu vườn sống qua ba mùa.

## Cách chơi

Mọi thao tác đều là bấm, trên máy tính hay điện thoại cũng vậy.

- Chọn một trong năm mảnh đất, "Vườn của ngày" hoặc "Trồng tự do". Bạn có thể bắt đầu từ đất trống hoặc một mẫu gợi ý còn thiếu vài thứ.
- Chọn cây hoặc đồ làm vườn rồi chạm ô đất. Mỗi món tốn "công"; nút "Xem đất" hiện nắng, ngập, mặn và khô.
- Đặt lối đi, ao, giàn, mô đất hoặc phủ rơm theo nhu cầu. Sen cần ao, cây leo cần giàn; lối đi phải nối cổng với cửa hoặc sân.
- Bấm nút cho từng mùa về. Trước mùa khô và mùa nóng, chọn mức tưới: không tưới, tưới vừa hoặc tưới nhiều.
- Sau mỗi mùa, Chip chỉ ra tối đa ba cây đang mệt, lý do và cách sửa. Hết mùa nóng, bạn nhận sao theo cây khoẻ, bóng mát, ong bướm, nước và lời nhờ.

## Mẹo cho người mới

- **Xem lớp đất trước khi trồng.** Một cây ưa nắng đặt dưới tán lớn có thể thiếu sáng; cây ưa bóng thì hợp chỗ râm.
- **Dùng đúng đồ làm vườn.** Cây lớn che mát ô cạnh; ao giảm khô và mặn quanh nó; mô đất giảm ngập; phủ rơm giữ ấm ẩm.
- **Ở mùa mặn, cẩn thận với nước.** Tưới nhiều có thể làm đất mặn thêm trừ khi có ao trữ nước ngọt bên cạnh.
- **Đọc báo cáo để sửa từ nguyên nhân.** Chip luôn chỉ ra lý do cây mệt, không chỉ nói kết quả.

## Cây độc và an toàn

Game có 19 loài cây, mỗi cây có tên khoa học và ghi chú nguồn trong sổ vườn. Một vài cây trong game cũng có họ hàng độc ngoài đời, như trúc đào và khoai môn sống. Sổ vườn nhắc không trồng cây độc gần trẻ nhỏ và không đốt lá cành.

Nhiều cây cảnh trong nhà cũng độc với chó mèo. Xem [Cây trong nhà](/wiki/life/houseplants) để biết cây nào an toàn, và [Chó mèo trong nhà](/wiki/life/pets-at-home) nếu nhà có thú nuôi. Một số loài độc quen thuộc:

- [Lưỡi hổ](/wiki/life/snake-plant) – độc với chó mèo nếu gặm phải.
- [Lan ý](/wiki/life/peace-lily) – độc, ưa bóng râm.
- [Vạn niên thanh](/wiki/life/dumb-cane) – độc, gây rát miệng.

Trước khi trồng thật, hãy hỏi người lớn và cán bộ nông nghiệp ở địa phương.

## Học được gì

Bạn thấy một khu vườn không chỉ là cây đứng riêng lẻ: cây lớn tạo bóng, ao điều hoà nước và mặn, mô đất giữ đất khi ngập. Ba mùa mưa, khô, nóng giúp so sánh nhu cầu của từng loài. Muốn hiểu cây lấy năng lượng ra sao, xem [quang hợp](/wiki/life/photosynthesis).

## Dành cho ai

Hợp với các bạn học Sinh học về cây trồng, thích thiết kế không gian, và cả gia đình muốn cùng lập một khu vườn an toàn.

## Câu hỏi thường gặp

**Kết quả có quyết định thắng thua không?** Không. "Trồng tự do" không giới hạn công và không tính điểm; bạn chơi để thử nghiệm.

**Tại sao có ô tím trên bản vẽ?** Đó là mức mặn. Nơi màu tím cần cây chịu mặn hoặc một ao ngọt bên cạnh.
`,
            infobox: { 'Chế độ': '1 người', 'Loài cây': '19', 'Mùa': '3' },
            quiz: [
                {
                    ask: 'Trong game, cây lớn giúp gì cho ô đất bên cạnh?',
                    options: ['Tạo bóng mát', 'Làm đất mặn hơn', 'Hút hết nước ao', 'Làm cây cạnh thiếu nắng'],
                    answer: 0,
                    why: 'Cây lớn che mát các ô xung quanh, giúp chỗ râm cho cây ưa bóng.',
                },
                {
                    ask: 'Ở mùa mặn, tưới nhiều có thể gây gì nếu không có ao ngọt bên cạnh?',
                    options: ['Đất mặn thêm', 'Cây tự bớt mặn', 'Hoa nở sớm hơn', 'Không ảnh hưởng'],
                    answer: 0,
                    why: 'Tưới nhiều khi không có ao trữ nước ngọt có thể làm đất mặn thêm; hãy đọc báo cáo để sửa từ nguyên nhân.',
                },
                {
                    ask: 'Loài cây nào dưới đây độc với chó mèo nếu gặm phải?',
                    options: ['Lưỡi hổ', 'Lan hồ điệp', 'Cau tiểu trâm', 'Dây nhện'],
                    answer: 0,
                    why: 'Lưỡi hổ (snake plant) độc với chó mèo nếu gặm phải; xem trang Cây trong nhà để biết thêm.',
                },
            ],
        },
        en: {
            title: 'Chip Designs a Garden',
            summary: 'Chip Designs a Garden is a gardening game: place 19 plants on five plots through rainy, dry and hot seasons.',
            body: `Chip Designs a Garden is a game of gardening and spatial design. Chip stands in a riverbank garden with five different plots. You place 19 plants and garden tools on the plots, then watch the whole garden live through three seasons.

## How to play

Everything is done by tapping, on a computer or a phone alike.

- Choose one of five plots, "Garden of the day" or "Free planting". Start from empty soil or one of two sketches that still need a few things.
- Choose a plant or garden tool and tap a soil plot. Each item costs "work"; "View soil" shows sun, flooding, salinity and dryness.
- Place a path, pond, frame, mound or mulch as needed. Lotus needs a pond, climbing plants need a frame; paths must link the gate to a door or patio.
- Press the button for each season. Before the dry and hot seasons, choose no watering, moderate watering or plenty of water.
- After each season, Chip points out up to three tired plants, the reason and a fix. After the hot season, you earn stars for plant health, shade, pollinators, water saving and requests.

## Tips for new players

- **View the soil layer before planting.** A sun-loving plant under a large tree may lack light; a shade-loving plant may suit that spot.
- **Use each garden tool in the right place.** Large trees make shade, ponds reduce dryness and salinity nearby, mounds reduce flooding and mulch holds moisture.
- **In the saline season, be careful with water.** Heavy watering can make soil saltier unless there is a nearby pond storing fresh water.
- **Read the report to fix the cause.** Chip always shows why a plant is tired, not just the result.

## Toxic plants and safety

The game has 19 plants, each with a scientific name and sourced notes in the garden notebook. A few in-game plants have toxic relatives in real life, such as oleander and raw taro. The notebook warns against planting toxic plants near children and against burning leaves or branches.

Many houseplants are also toxic to dogs and cats. See [Houseplants](/wiki/life/houseplants) for the safer ones, and [Dogs and cats at home](/wiki/life/pets-at-home) if you have pets. A few common toxic plants:

- [Snake plant](/wiki/life/snake-plant) – toxic to pets if chewed.
- [Peace lily](/wiki/life/peace-lily) – toxic, likes shade.
- [Dumb cane](/wiki/life/dumb-cane) – toxic, burns the mouth.

Before planting for real, ask an adult and your local agricultural officer.

## What you can learn

You see a garden is not just lone plants: large trees make shade, ponds balance water and salt, mounds hold soil against flooding. The rainy, dry and hot seasons help you compare what each species needs. To see how plants make energy, read about [photosynthesis](/wiki/life/photosynthesis).

## Who is it for?

Students learning about crops, players who enjoy spatial design, and families planning a safe garden together.

## Common questions

**Do the results decide whether I win?** No. "Free planting" has unlimited work and no score; you play to experiment.

**Why are some plots shaded purple on the plan?** That is the salt level. Purple plots need salt-tolerant plants or a nearby fresh pond.
`,
            infobox: { Modes: '1 player', Plants: '19', Seasons: '3' },
            quiz: [
                {
                    ask: 'In the game, what does a large tree do for the plots next to it?',
                    options: ['Shades them', 'Makes soil saltier', 'Drains the pond', 'Blocks their need for light'],
                    answer: 0,
                    why: 'Large trees shade neighbouring plots, giving a cool spot for shade-loving plants.',
                },
                {
                    ask: 'In the saline season, heavy watering without a nearby fresh pond can…',
                    options: ['Make soil saltier', 'Lower the salt', 'Bloom flowers early', 'Do nothing'],
                    answer: 0,
                    why: 'Without a nearby pond storing fresh water, heavy watering can make soil saltier; read the report to fix the cause.',
                },
                {
                    ask: 'Which of these is toxic to dogs and cats if chewed?',
                    options: ['Snake plant', 'Moth orchid', 'Parlor palm', 'Spider plant'],
                    answer: 0,
                    why: 'The snake plant is toxic to pets if chewed; see Houseplants for more.',
                },
            ],
        },
    },
    gameIds: ['g9k-chip-garden-design'],
    related: ['life/houseplants', 'life/pets-at-home', 'life/snake-plant', 'life/peace-lily', 'life/dumb-cane'],
    newsSlugs: ['chip-garden-design-guide'],
    sources: [
        { title: 'ASPCA Poison Control, Toxic and Non-Toxic Plants', url: 'https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants', accessed: '2026-12-26' },
        { title: 'NC State Extension Gardener Plant Toolbox', url: 'https://plants.ces.ncsu.edu/', accessed: '2026-12-26' },
    ],
    updated: '2026-12-26',
} satisfies WikiPage;
