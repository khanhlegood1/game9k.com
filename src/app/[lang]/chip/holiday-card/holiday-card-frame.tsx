'use client';

/**
 * The Christmas card itself (docs/nghiep-vu/141-thiep-giang-sinh-cua-chip.md):
 * the standalone 3D card in public/g/holiday-card/, framed like Game9K's own
 * games — the /g/ path is what lets the site frame it (X-Frame-Options
 * SAMEORIGIN in src/middleware.ts).
 *
 * Nothing 3D loads on arrival (docs/quy-tac/06: three.js loads only when the
 * player presses): the page first shows a cover with a "Mở thiệp" button —
 * for a friend's link too — and the frame mounts on the press. The page is
 * Vietnamese-only for now (doc 141), so the cover's words are Vietnamese.
 *
 * A friend's link carries the sealed card in its fragment
 * (/chip/holiday-card#c.<token>), which a static file cannot see, so this
 * frame forwards the address's hash (and query, for ?tpl=) into the frame.
 * Changing only the hash does not reload the frame document: the card app
 * listens for hashchange itself.
 */
import { useEffect, useState } from 'react';
import { useLanguage } from '@/src/context/languageContext';
import { frameSandbox } from '@/src/lib/player/sandbox';

// The explicit index.html, like the other folder games in public/g/
// (src/data/own-games.ts): the bare directory path redirects to a 404.
const APP = '/g/holiday-card/index.html';
const BOX = 'block h-[calc(100dvh-5rem)] w-full sm:h-[calc(100dvh-8rem)] lg:h-[calc(100dvh-6rem)]';

export function HolidayCardFrame() {
    const { t } = useLanguage();
    const [src, setSrc] = useState(APP);
    const [opened, setOpened] = useState(false);

    useEffect(() => {
        const sync = () => setSrc(APP + window.location.search + window.location.hash);
        sync();
        window.addEventListener('hashchange', sync);
        return () => window.removeEventListener('hashchange', sync);
    }, []);

    const sandbox = frameSandbox(APP, typeof window === 'undefined' ? '' : window.location.origin, true);

    if (!opened) {
        return (
            <section className={`${BOX} relative flex flex-col items-center justify-center gap-4 overflow-hidden bg-[#14123a] px-4 text-center`} data-testid="holiday-card-cover">
                <span aria-hidden="true" className="absolute -left-16 top-10 h-48 w-48 rounded-full bg-[#f97316]/20 blur-3xl" />
                <span aria-hidden="true" className="absolute -right-10 bottom-8 h-40 w-40 rounded-full bg-[#fbbf24]/20 blur-3xl" />
                <span aria-hidden="true" className="relative text-6xl">🎄</span>
                <h2 className="relative text-2xl font-bold text-[#f4efe6] sm:text-3xl">Thiệp Giáng sinh 3D của Chip</h2>
                <p className="relative max-w-md text-[#c9c7ee]">Bấm để mở thiệp: xem cảnh 3D, tự làm thiệp và gửi link cho bạn bè.</p>
                <button
                    type="button"
                    onClick={() => setOpened(true)}
                    className="relative inline-flex min-h-11 items-center rounded-full bg-color_accent px-6 font-semibold text-white dark:text-background transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-color_accent"
                >
                    Mở thiệp
                </button>
            </section>
        );
    }

    return (
        <iframe
            src={src}
            title={t('nav.chip.holidayCard')}
            sandbox={sandbox.sandbox}
            allow="clipboard-write; fullscreen"
            referrerPolicy="no-referrer"
            data-testid="holiday-card-app"
            className={`${BOX} border-0 bg-[#14123a]`}
        />
    );
}
