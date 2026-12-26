/**
 * Ready-made messages for a game page in Khoa Game Wiki. The share sheet is
 * the same one as News; these are wiki-specific words, filled from the page's
 * own title and summary. `{link}` is replaced by the share channel's own link.
 */
import type { ShareIntro } from '@/src/lib/share/intro';
import type { WikiLang, WikiPage, WikiText } from './types';

type IntroWords = {
    names: readonly [string, string, string];
    templates: readonly [
        (text: WikiText) => string,
        (text: WikiText) => string,
        (text: WikiText) => string,
    ];
};

const sentence = (value: string): string => {
    const text = value.trim();
    return /[.!?…。！？।؟]$/u.test(text) ? text : `${text}.`;
};

const WORDS: Record<WikiLang, IntroWords> = {
    vi: {
        names: ['Đọc rồi chơi', 'Rủ bạn cùng chơi', 'Gửi nhóm'],
        templates: [
            (text) => `Mình đang đọc hướng dẫn “${text.title}” trên Game9K Wiki. ${sentence(text.summary)} Xem cách chơi và chơi game ngay: {link}`,
            (text) => `Bạn thử “${text.title}” chưa? ${sentence(text.summary)} Đọc hướng dẫn rồi bấm Chơi ngay trên Game9K: {link}`,
            (text) => `Gợi ý cho nhóm: “${text.title}”. ${sentence(text.summary)} Xem hướng dẫn và tìm game trên Game9K: {link}`,
        ],
    },
    en: {
        names: ['Read then play', 'Invite a friend', 'For a group'],
        templates: [
            (text) => `I’m reading the “${text.title}” guide on Game9K Wiki. ${sentence(text.summary)} See how to play and play the game now: {link}`,
            (text) => `Have you tried “${text.title}”? ${sentence(text.summary)} Read the guide, then tap Play now on Game9K: {link}`,
            (text) => `A guide for your group: “${text.title}”. ${sentence(text.summary)} Read the guide and find the game on Game9K: {link}`,
        ],
    },
};

/** Three complete messages in the language actually written on the page. */
export function wikiIntros(page: WikiPage, lang: WikiLang): ShareIntro[] {
    const text = lang === 'en' ? (page.text.en ?? page.text.vi) : page.text.vi;
    const words = WORDS[lang];
    return words.templates.map((template, index) => ({
        no: index + 1,
        name: words.names[index],
        text: template(text),
    }));
}
