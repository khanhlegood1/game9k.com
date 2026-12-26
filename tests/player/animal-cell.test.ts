import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { EDUCATION_GAMES } from '../../src/data/education';

const ID = 'g9k-animal-cell', DIR = 'public/g/animal-cell/';
const read = (file: string) => readFileSync(file, 'utf8');

test('animal cell uses the shared Vietnamese OFL fonts and stays in Biology', () => {
    const html = read(DIR + 'index.html'), css = read(DIR + 'game.css');
    assert.match(html, /<html lang="vi">/);
    assert.match(css, /--display:'Baloo 2',Jakarta,system-ui,sans-serif/);
    assert.match(css, /--body:Jakarta,system-ui/);
    assert.doesNotMatch(css, /Iowan Old Style|Palatino|Book Antiqua|Georgia/);
    const fonts = [...css.matchAll(/url\(([^)]+)\)/g)].map((match) => match[1]);
    assert.equal(fonts.length, 6);
    assert.ok(fonts.some((font) => font.includes('display-vietnamese.woff2')));
    assert.ok(fonts.some((font) => font.includes('text-vietnamese-600.woff2')));
    assert.ok(fonts.some((font) => font.includes('text-vietnamese-800.woff2')));
    for (const font of fonts) assert.ok(existsSync(DIR + font), font);
    const license = read('public/g/chip-courier/fonts/licenses.txt');
    assert.match(license, /Baloo 2 Project Authors/); assert.match(license, /Plus Jakarta Sans Project Authors/);
    assert.equal(license.match(/SIL OPEN FONT LICENSE Version 1\.1/g)?.length, 2);
    assert.match(html, /chip-courier\/fonts\/licenses\.txt/); assert.match(css, /chip-courier\/fonts\/licenses\.txt/);
    assert.ok(EDUCATION_GAMES.biology.includes(ID));
});

test('animal cell does not need a font or stylesheet from another origin', () => {
    for (const file of ['index.html', 'game.css']) {
        assert.doesNotMatch(read(DIR + file), /(?:https?:)?\/\/(?:fonts\.|fonts\.googleapis|fonts\.gstatic)/i, file);
    }
});
