/** Draws a wiki page's Markdown (src/lib/wiki/markdown.ts) on the server: no Markdown code reaches the browser. */
import type { ReactNode } from 'react';
import Link from '@/src/components/locale-link';
import { idFromSlug } from '@/src/data/play-path';
import { WIKI_COPY } from '@/src/lib/wiki/copy';
import { plain } from '@/src/lib/wiki/markdown';
import type { Block, Inline, ListBlock } from '@/src/lib/wiki/markdown';
import type { WikiLang } from '@/src/lib/wiki/types';
import { TermCard } from './term-card';

const LINK = 'font-medium text-color_accent underline underline-offset-4 hover:no-underline';
const PLAY_BUTTON = 'inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-color_accent px-3 py-2 text-sm font-bold text-white transition hover:brightness-110 dark:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-color_accent';
const PLAY_HREF = /^\/play\/([^/?#]+)/;
const ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right' };

function Spans({ spans, lang }: { spans: Inline[]; lang: WikiLang }): ReactNode {
    return spans.map((s, i) => {
        switch (s.kind) {
            case 'text':
                return s.text;
            case 'term':
                return <TermCard key={i} text={s.text} title={s.term.title} summary={s.term.summary} href={s.term.href} lang={lang} copy={WIKI_COPY[lang].term} />;
            case 'code':
                return <code key={i} className="rounded bg-color_hover px-1 py-0.5 text-[0.9em]">{s.text}</code>;
            case 'bold':
                return <strong key={i} className="font-bold"><Spans spans={s.children} lang={lang} /></strong>;
            case 'italic':
                return <em key={i}><Spans spans={s.children} lang={lang} /></em>;
            case 'link':
                return s.external ? (
                    <a key={i} href={s.href} target="_blank" rel="noopener nofollow" className={LINK}><Spans spans={s.children} lang={lang} /></a>
                ) : (
                    <Link key={i} href={s.href} className={LINK}><Spans spans={s.children} lang={lang} /></Link>
                );
        }
    });
}

/** A Markdown play link in a table is navigation, so draw it as the same kind of button as the game cards. */
function CellContent({ cell, row, lang }: { cell: Inline[]; row: Inline[][]; lang: WikiLang }): ReactNode {
    const link = cell.length === 1 ? cell[0] : undefined;
    if (link?.kind !== 'link' || link.external || !PLAY_HREF.test(link.href)) return <Spans spans={cell} lang={lang} />;
    const id = PLAY_HREF.exec(link.href)?.[1];
    return (
        <Link
            href={link.href}
            data-wiki-play={id ? idFromSlug(id) : undefined}
            aria-label={WIKI_COPY[lang].playGame(plain(row[0] ?? []))}
            className={PLAY_BUTTON}
        >
            <span aria-hidden="true">▶</span>
            {plain(link.children)}
        </Link>
    );
}

function List({ list, lang }: { list: ListBlock; lang: WikiLang }) {
    const Tag = list.ordered ? 'ol' : 'ul';
    return (
        <Tag className={`mt-3 grid gap-1.5 ps-6 marker:text-color_text_sec ${list.ordered ? 'list-decimal' : 'list-disc'}`}>
            {list.items.map((item, i) => (
                <li key={i}>
                    <Spans spans={item.text} lang={lang} />
                    {item.sub ? <List list={item.sub} lang={lang} /> : null}
                </li>
            ))}
        </Tag>
    );
}

export function MarkdownBody({ blocks, lang }: { blocks: Block[]; lang: WikiLang }) {
    return (
        <div className="min-w-0 text-[17px] leading-relaxed text-color_text [overflow-wrap:anywhere] [&>*:first-child]:mt-0">
            {blocks.map((b, i) => {
                switch (b.kind) {
                    case 'heading':
                        return b.level === 2 ? (
                            <h2 key={i} id={b.id} className="mt-7 scroll-mt-28 text-xl font-bold sm:text-2xl"><Spans spans={b.text} lang={lang} /></h2>
                        ) : (
                            <h3 key={i} id={b.id} className="mt-5 scroll-mt-28 text-lg font-bold"><Spans spans={b.text} lang={lang} /></h3>
                        );
                    case 'paragraph':
                        return <p key={i} className="mt-3"><Spans spans={b.text} lang={lang} /></p>;
                    case 'quote':
                        return <blockquote key={i} className="mt-4 border-s-4 border-color_accent ps-4 text-color_text_sec"><Spans spans={b.text} lang={lang} /></blockquote>;
                    case 'list':
                        return <List key={i} list={b} lang={lang} />;
                    case 'table':
                        // A wide table scrolls inside its own box, never the page.
                        return (
                            <div key={i} tabIndex={0} className="mt-4 overflow-x-auto rounded-lg border border-border_detail [overflow-wrap:normal]">
                                <table className="w-full border-collapse text-base">
                                    <thead className="bg-color_hover">
                                        <tr>
                                            {b.head.map((cell, c) => <th key={c} scope="col" className={`px-3 py-2 font-semibold ${ALIGN[b.align[c]]}`}><Spans spans={cell} lang={lang} /></th>)}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {b.rows.map((row, r) => (
                                            <tr key={r} className="border-t border-border_detail align-top">
                                                {row.map((cell, c) => <td key={c} className={`px-3 py-2 ${ALIGN[b.align[c]]}`}><CellContent cell={cell} row={row} lang={lang} /></td>)}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        );
                }
            })}
        </div>
    );
}
