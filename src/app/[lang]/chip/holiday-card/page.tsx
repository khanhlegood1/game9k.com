import { Navbar } from '@/src/components/navbar/navbar';
import { Footer } from '@/src/components/footer';
import { ChipTabs } from '@/src/components/chip/chip-tabs';
import { metadataFor, seoMetadata } from '@/src/lib/seo/meta';
import { HolidayCardFrame } from './holiday-card-frame';

// Vietnamese only for now (doc 141): the card's words are Vietnamese, so the
// other languages' addresses are sent to Vietnamese by the locale routing
// (src/lib/i18n/locale-route.ts), and hreflang lists only that version.
export const generateMetadata = metadataFor((locale) => seoMetadata('chipHolidayCard', undefined, { locale, only: ['vi'] }));

/**
 * Thiệp Giáng sinh 3D của Chip (docs/nghiep-vu/141-thiep-giang-sinh-cua-chip.md):
 * thiệp dựng sẵn trong public/g/holiday-card/, làm thiệp ngay trên trang,
 * link gửi bạn bè mở đúng thiệp đó, không cần tài khoản.
 */
export default function HolidayCardPage() {
    return (
        <main className="relative min-h-screen bg-background pt-20 sm:pt-32 lg:pt-24">
            <h1 className="sr-only">Thiệp Giáng sinh 3D của Chip</h1>
            <Navbar />
            <ChipTabs current="/chip/holiday-card" />
            <HolidayCardFrame />
            <Footer />
        </main>
    );
}
