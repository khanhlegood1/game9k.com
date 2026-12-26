'use client';

/**
 * "Chip đố bạn" (doc 118) on a play page: the same quiz as the game's wiki page
 * and news article, in the facts column beside the game. Loaded on its own
 * (dynamic import in play-game-frame), so a game with no quiz adds nothing.
 */
import { WikiQuiz } from '@/src/components/wiki/wiki-quiz';
import { WIKI_COPY } from '@/src/lib/wiki/copy';
import { gameQuiz } from '@/src/data/quiz/games';
import type { WikiLang } from '@/src/lib/wiki/types';

export function GameQuiz({ gameId, lang }: { gameId: string; lang: WikiLang }) {
    const quiz = gameQuiz(gameId);
    if (!quiz) return null;
    return <WikiQuiz questions={quiz[lang]} copy={WIKI_COPY[lang].quiz} />;
}
