/**
 * "Chip đố bạn" 24/7 (doc 118): the day's quiz, one game per day in Vietnam,
 * the same for everybody who opens it that day — the same clock as the wiki's
 * "Từ trong ngày" (src/lib/wiki/pages.ts). Server only: the /chip/quiz page
 * picks the day's game here and renders the quiz.
 */
import { GAME_QUIZZES, type GameQuiz } from '@/src/data/quiz/games';

/** Days since 1970 in Vietnam (UTC+7): the page is rebuilt hourly, this is stable all day. */
export const quizDayNumber = (now: Date): number => Math.floor((now.getTime() + 7 * 3_600_000) / 86_400_000);

/** Every game that has a "Chip đố bạn" quiz, by id, in a stable order. */
export const quizGameIds: readonly string[] = Object.keys(GAME_QUIZZES).sort();

/** The game whose quiz is today's 24/7 "Chip đố bạn": one per day, the same for everybody. */
export function dailyQuizGame(now: Date): { gameId: string; quiz: GameQuiz } | undefined {
    if (!quizGameIds.length) return undefined;
    const gameId = quizGameIds[quizDayNumber(now) % quizGameIds.length];
    return { gameId, quiz: GAME_QUIZZES[gameId] };
}
