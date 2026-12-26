import type { WikiQuestion } from '@/src/lib/wiki/types';

/**
 * "Chip đố bạn" (doc 118) questions for our own games, in the two languages a
 * page is written in. Shared by the game's wiki page, its news article and its
 * play page, so all three show the same quiz: one source, nothing to keep in
 * sync by hand. Nothing is graded or sent (rule P8).
 */
export interface GameQuiz {
    vi: WikiQuestion[];
    en: WikiQuestion[];
}

export const GAME_QUIZZES: Record<string, GameQuiz> = {
    'g9k-chip-garden-design': {
        vi: [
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
        en: [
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
};

/** The quiz of one game, or undefined when it has none. */
export function gameQuiz(gameId: string): GameQuiz | undefined {
    return GAME_QUIZZES[gameId];
}
