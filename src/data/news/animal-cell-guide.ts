import type { NewsArticle } from '@/src/lib/news/types';

const article: NewsArticle = {
    game: 'g9k-animal-cell',
    topic: 'microbes',
    date: '2026-12-25T18:52',
    shots: [
        {
            from: 'docs/nghiep-vu/anh/animal-cell/1-home-1440x900.webp',
            crop: [70, 0, 900],
            vi: 'Toàn cảnh tế bào động vật với nhân tím, ty thể cam và các bào quan nhiều màu.',
            en: 'The whole animal cell, with a purple nucleus, orange mitochondria and many coloured organelles.',
        },
        {
            from: 'docs/nghiep-vu/anh/animal-cell/2-membrane-1440x900.webp',
            crop: [0, 0, 900],
            vi: 'Màng tế bào hiện hai hàng hạt vàng ở mép lát cắt; nhãn chỉ đúng lớp kép phospholipid.',
            en: 'Two rows of gold beads show the membrane at the cut edge; the label identifies the phospholipid bilayer.',
        },
        {
            from: 'docs/nghiep-vu/anh/animal-cell/4-quiz-1440x900.webp',
            crop: [540, 0, 900],
            vi: 'Câu hỏi truy tìm bào quan: chạm vào mô hình hoặc chọn một nút chữ cái để trả lời.',
            en: 'The organelle hunt: tap the model or choose a lettered button to answer.',
        },
    ],
    vi: {
        title: 'Chip Cắt Lát Tế Bào: xoay mô hình 3D và truy tìm 14 bào quan',
        dek: 'Kéo để xoay tế bào, mở lát cắt và ghé từng bào quan. Mẹo chơi Truy tìm bào quan để đúng ngay và lấy ba sao.',
        story: [
            'Chip thu nhỏ lại và đứng ngay trước một tế bào động vật khổng lồ. Nhân tím ở giữa, những viên nang cam xếp quanh, còn màng tế bào vàng óng như một chiếc vỏ bao ngoài.',
            'Chip kéo thanh “Lát cắt” để nhìn sâu vào bên trong. Mỗi phần đều có một thẻ riêng: tên, kích thước thật và cách nhận ra trong mô hình.',
            'Sau chuyến tham quan, Chip thách bạn tìm lại các bào quan theo câu hỏi. Lần này không còn thẻ giải thích ngay bên cạnh đâu!',
        ],
        steps: [
            'Bấm “Tham quan cùng Chip”, rồi bấm “Tiếp” để đi qua từng trạm. Bạn cũng có thể chạm trực tiếp vào tên một phần ở danh sách bên phải.',
            'Kéo chuột để xoay tế bào; chụm hai ngón hoặc dùng bánh xe để phóng to. Dùng thanh “Lát cắt” để đóng mở lớp vỏ và nhìn rõ hơn các cấu trúc bên trong.',
            'Chạm vào một phần trên mô hình để mở thẻ của nó. Nút “Tên” hiện nhãn cho mọi phần; nút “Dừng” giữ mô hình đứng yên khi bạn đọc.',
            'Đọc “Kích thước thật” và “Trong mô hình” để không nhầm kích thước phóng đại với kích thước ngoài đời.',
            'Bấm “Chơi: Truy tìm bào quan” để bắt đầu sáu câu hỏi. Chạm vào phần đúng trên mô hình hoặc chọn nút chữ cái tương ứng.',
            'Trả lời sai không mất lượt: hãy thử lại. Nếu bị kẹt, bấm “Chỉ cho mình” để xem đáp án, rồi bấm “Câu tiếp”.',
        ],
        tips: [
            'Xoay mô hình trước khi trả lời, nhất là với lưới nội chất và khung xương tế bào nằm phía sau nhân.',
            'Nhớ màu và hình dạng: ty thể là viên nang cam có nếp gấp, còn bộ máy Golgi là chồng túi hồng cong.',
            'Dùng nút “Dừng” khi cần đọc kỹ thẻ. Mô hình vẫn giữ nguyên vị trí để bạn so sánh các phần.',
            'Muốn ba sao, trả lời đúng ngay cả sáu câu. Điểm thưởng cho câu trả lời nhanh, nhưng không bắt bạn phải vội.',
        ],
        facts: [
            'Màng tế bào là lớp kép phospholipid có protein gắn vào; nó kiểm soát những chất được đi vào và ra khỏi tế bào.',
            'Nhân giữ phần lớn DNA trong một màng kép có lỗ. RNA được tạo ở đây rồi đi qua các lỗ để chỉ đạo việc tạo protein.',
            'Ty thể tạo ra phần lớn ATP. Màng trong của nó gấp thành các mào, và ty thể còn có một vòng DNA nhỏ của riêng mình.',
            'Lysosome là những túi chứa enzyme hoạt động tốt trong môi trường axit, phân huỷ các bộ phận đã cũ để tái sử dụng.',
        ],
        who: 'Hợp với các bạn học Sinh học về tế bào và cả những ai muốn nhìn lại cấu trúc một tế bào động vật.',
        time: 'Khoảng 8–12 phút cho cả chuyến tham quan và một lượt sáu câu. Game ghi lại điểm cao nhất trên máy.',
        dare: 'Chip vừa hỏi nơi tạo ra phần lớn ATP. Bạn có tìm ra ty thể trước Chip không?',
        share: {
            question: 'Bào quan nào tạo ra phần lớn ATP của tế bào',
            topic: 'cấu trúc một tế bào động vật',
            subject: 'Sinh học',
        },
        note: 'Mô hình trong game được đơn giản hoá để minh hoạ, không đúng tỉ lệ và không thay thế sách giáo khoa.',
    },
    en: {
        title: 'Chip Slices a Cell: rotate the 3D model and hunt for 14 organelles',
        dek: 'Drag to turn the cell, open a slice and visit each organelle. Tips for the organelle hunt, first-try answers and three stars.',
        story: [
            'Chip shrinks down and stands before a giant animal cell. A purple nucleus sits in the middle, orange capsules gather around it, and the golden membrane wraps the whole cell like a shell.',
            'Chip pulls the “Slice” slider to look inside. Every part has its own card with a name, its real size and how to recognise it in the model.',
            'After the tour, Chip challenges you to find the organelles from questions. This time there is no explanatory card waiting beside you!',
        ],
        steps: [
            'Press “Tour with Chip”, then “Next” to visit each stop. You can also tap a part’s name in the list on the right.',
            'Drag with a mouse to turn the cell; pinch with two fingers or use the wheel to zoom. Move the “Slice” slider to open the outer layer and see the structures inside.',
            'Tap a part in the model to open its card. “Labels” shows every name; “Pause” keeps the model still while you read.',
            'Read “Real size” and “In the model” so you do not confuse the enlarged model with the size outside the game.',
            'Press “Play: Organelle hunt” to start six questions. Tap the right part in the model or choose its lettered button.',
            'A wrong answer costs no turn: try again. If you are stuck, press “Show me” to see the answer, then “Next question”.',
        ],
        tips: [
            'Turn the model before answering, especially for the endoplasmic reticulum and cytoskeleton behind the nucleus.',
            'Remember shapes and colours: mitochondria are orange capsules with folds, while the Golgi apparatus is a stack of curved pink sacs.',
            'Use “Pause” when you need to read a card carefully. The model stays in place so you can compare parts.',
            'For three stars, answer all six questions correctly on the first try. Speed adds points, but you never have to rush.',
        ],
        facts: [
            'The cell membrane is a phospholipid bilayer with proteins embedded in it. It controls which substances enter and leave the cell.',
            'The nucleus keeps most DNA inside a double membrane with pores. RNA is made there and leaves through the pores to direct protein building.',
            'Mitochondria make most of the cell’s ATP. Their inner membrane folds into cristae, and they also carry a small loop of their own DNA.',
            'Lysosomes are bags of enzymes that work best in acid. They break down worn-out parts so the building blocks can be reused.',
        ],
        who: 'Great for students learning about cells and anyone who wants to revisit the structure of an animal cell.',
        time: 'About 8–12 minutes for the tour and one six-question round. The game keeps your best score on your device.',
        dare: 'Chip just asked where most ATP is made. Can you find the mitochondrion before Chip does?',
        share: {
            question: 'Which organelle makes most of the cell’s ATP',
            topic: 'the structure of an animal cell',
            subject: 'biology',
        },
        note: 'The model is simplified for illustration, is not to scale and does not replace a textbook.',
    },
    cards: {
        zh: '旋转 3D 动物细胞模型，打开切片，寻找 14 个细胞器，挑战三星。',
        es: 'Gira la célula animal en 3D, abre un corte y busca 14 orgánulos para conseguir tres estrellas.',
        hi: '3D animal cell को घुमाएँ, स्लाइस खोलें और तीन सितारे पाने के लिए 14 अंगाणु खोजें।',
        ar: 'دوّر خلية الحيوان ثلاثية الأبعاد، افتح شريحة وابحث عن 14 عضوية للحصول على ثلاث نجوم.',
        fr: 'Tourne la cellule animale en 3D, ouvre une coupe et trouve 14 organites pour obtenir trois étoiles.',
        pt: 'Gire a célula animal em 3D, abra um corte e encontre 14 organelas para ganhar três estrelas.',
        ru: 'Поверните животную клетку в 3D, откройте срез и найдите 14 органелл для трёх звёзд.',
        ja: '動物細胞の3Dモデルを回してスライスを開き、14個の細胞小器官を見つけて三つ星を目指そう。',
        ko: '동물 세포 3D 모델을 돌리고 절단면을 열어 14개 세포 소기관을 찾아 별 세 개를 노려보세요.',
        it: 'Gira la cellula animale in 3D, apri una sezione e trova 14 organelli per ottenere tre stelle.',
    },
};

export default article;
