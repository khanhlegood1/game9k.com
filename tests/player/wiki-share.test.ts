/** Game Wiki sharing: the same sheet as News, but the link stays on the wiki page. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { shareCopy, shareTarget } from '../../src/lib/share/meta';
import { wikiIntros } from '../../src/lib/wiki/intros';
import { wikiIn, wikiPath, wikiSharePage, wikiText } from '../../src/lib/wiki/pages';

const ROOT = path.resolve(__dirname, '../..');

test('every game Wiki page has three complete ready-made introductions in its written language', () => {
    for (const page of wikiIn('games')) {
        for (const lang of ['vi', 'en'] as const) {
            const { text } = wikiText(page, lang);
            const intros = wikiIntros(page, lang);
            assert.equal(intros.length, 3, `${wikiPath(page)} ${lang}`);
            assert.deepEqual(intros.map((x) => x.no), [1, 2, 3]);
            for (const intro of intros) {
                const at = `${wikiPath(page)} ${lang} ${intro.no}`;
                assert.ok(intro.name, at);
                assert.ok(intro.text.includes(text.title), at);
                assert.equal(intro.text.split('{link}').length, 2, at);
                assert.doesNotMatch(intro.text.replace('{link}', ''), /[{}]|\bundefined\b|\bnull\b/, at);
            }
        }
    }
});

test('a Wiki share opens the same game page, never its News article or play page', () => {
    for (const page of wikiIn('games')) {
        // A gameSlug identifies a page only while this one-to-one mapping holds.
        for (const id of page.gameIds ?? []) assert.equal(wikiSharePage(id), page, `${id}: ${wikiPath(page)}`);
        const link = { code: 'AAAAAAAAAA', kind: 'WIKI' as const, gameSlug: page.gameIds![0], score: null };
        assert.equal(shareTarget(link), wikiPath(page), wikiPath(page));
        assert.notEqual(shareTarget(link), `/news/${page.newsSlugs?.[0] ?? ''}`);
        assert.notEqual(shareTarget(link), `/play/${link.gameSlug}`);
    }
    assert.equal(shareTarget({ code: 'AAAAAAAAAA', kind: 'WIKI', gameSlug: 'not-a-game', score: null }), '/');
    assert.equal(shareTarget({ code: 'AAAAAAAAAA', kind: 'WIKI', gameSlug: 'g9k-rice-field', score: 1 }), '/');
});

test('a Wiki link preview uses the page title and summary, not the play or News card', async () => {
    const page = wikiIn('games').find((p) => p.slug === 'g9k-time-train')!;
    const { text } = wikiText(page, 'vi');
    const link = { code: 'AAAAAAAAAA', kind: 'WIKI' as const, gameSlug: page.gameIds![0], score: null, expiresAt: null, expired: false, nickname: null, scoreOrder: 'DESC' as const };
    const copy = await shareCopy(link);
    assert.equal(copy.title, text.title);
    assert.equal(copy.description, text.summary);
    assert.equal(copy.wiki, true);
    const play = await shareCopy({ ...link, kind: 'GAME' });
    assert.notEqual(copy.title, play.title);
    assert.notEqual(copy.description, play.description);
});

test('only Khoa Game Wiki gets the two share rows', () => {
    const source = readFileSync(path.join(ROOT, 'src/app/[lang]/wiki/[category]/[slug]/page.tsx'), 'utf8');
    assert.match(source, /page\.category === 'games'/);
    assert.equal((source.match(/<ShareRow /g) ?? []).length, 2);
    assert.match(source, /surface="wiki-top"/);
    assert.match(source, /surface="wiki-end"/);
    assert.match(source, /kind: 'WIKI' as const/);
    assert.doesNotMatch(source, /^\s+score:/m);
});
