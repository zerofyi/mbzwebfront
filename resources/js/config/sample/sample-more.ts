import { DEMO, brandLogo, unsplash } from '@/config/sample/demo-images';
import { SAMPLE_PRODUCTS } from '@/config/sample/sample-data';
import type { AppNotification } from '@/types/account';
import type { ShopperReview } from '@/types/reviews';
import type { Brand, HeroSlide } from '@/types/storefront';

/* Demo data for the home, brands and notifications pages. Delete once controllers send real props. */

export const SAMPLE_SLIDES: HeroSlide[] = [
    {
        id: 1,
        eyebrow: 'New arrivals',
        title: 'Latest phones, best prices',
        subtitle: '5G smartphones with easy EMI and exchange offers.',
        cta: 'Shop mobiles',
        href: '/products?category=mobiles',
        image: unsplash(DEMO.phone1, 1600, 900),
    },
    {
        id: 2,
        eyebrow: 'Smartwatches',
        title: 'Wear your style',
        subtitle: 'Bluetooth calling watches from ₹1,299.',
        cta: 'Explore watches',
        href: '/products?category=smartwatches',
        image: unsplash(DEMO.watch2, 1600, 900),
    },
    {
        id: 3,
        eyebrow: 'Audio',
        title: 'Neckbands & earbuds',
        subtitle: '40+ hours of playtime. Up to 50% off.',
        cta: 'Shop audio',
        href: '/products?category=neckbands',
        image: unsplash(DEMO.headphones1, 1600, 900),
    },
];

/** slug = name on simpleicons.org. No slug: initials are shown instead. */
export const SAMPLE_BRANDS: Brand[] = [
    { name: 'Apple', slug: 'apple' },
    { name: 'Samsung', slug: 'samsung' },
    { name: 'Xiaomi', slug: 'xiaomi' },
    { name: 'Realme', slug: 'realme' },
    { name: 'Oppo', slug: 'oppo' },
    { name: 'Vivo', slug: 'vivo' },
    { name: 'OnePlus', slug: 'oneplus' },
    { name: 'Motorola', slug: 'motorola' },
    { name: 'Sony', slug: 'sony' },
    { name: 'JBL', slug: 'jbl' },
    { name: 'boAt', slug: undefined },
    { name: 'Noise', slug: undefined },
    { name: 'Ambrane', slug: undefined },
    { name: 'Nothing', slug: undefined },
].map(({ name, slug }) => ({
    name,
    href: `/brands/${name.toLowerCase()}`,
    logo: slug ? brandLogo(slug) : null,
}));

export const SAMPLE_NOTIFICATIONS: AppNotification[] = [
    {
        id: 1,
        type: 'order',
        title: 'Order shipped',
        body: 'Your order #MB-1048 is on the way to your city.',
        at: '2026-11-03T09:30:00+05:30',
        read: false,
        href: '/orders/101',
    },
    {
        id: 2,
        type: 'offer',
        title: 'Deals up to 60% off',
        body: 'Cases, chargers and cables at their lowest prices this week.',
        at: '2026-11-02T18:00:00+05:30',
        read: false,
        href: '/products?deal=1',
    },
    {
        id: 3,
        type: 'order',
        title: 'Order placed',
        body: 'We have received your order #MB-1049.',
        at: '2026-11-03T10:05:00+05:30',
        read: true,
        href: '/orders/102',
    },
    {
        id: 4,
        type: 'system',
        title: 'Welcome to Mobile Bazar',
        body: 'Thanks for signing up. Track orders and save your favourites here.',
        at: '2026-10-12T12:00:00+05:30',
        read: true,
        href: null,
    },
];

/* ---- "Loved by shoppers like you" (homepage) ---- */

const productRef = (index: number) => ({
    name: SAMPLE_PRODUCTS[index].name,
    href: SAMPLE_PRODUCTS[index].href,
    image: SAMPLE_PRODUCTS[index].image,
});

export const SAMPLE_TESTIMONIALS: ShopperReview[] = [
    { id: 1, author: 'Amit Das', rating: 5, title: 'Looks and works like new', body: 'Battery health was exactly as listed and there is not a single scratch. It arrived a day early and was packed very carefully.', at: '2026-10-28T10:00:00+05:30', verified: true, product: productRef(1) },
    { id: 2, author: 'Sneha Roy', rating: 5, title: 'Honest and helpful', body: 'The staff explained the phone\'s condition before I paid anything. Much cheaper than a new one and I got a warranty too.', at: '2026-10-20T16:30:00+05:30', verified: true, product: productRef(0) },
    { id: 3, author: 'Imran Sheikh', rating: 4, title: 'Great sound for the price', body: 'Battery lasts me two full days and the bass is better than I expected. Delivery was quick.', at: '2026-10-11T09:15:00+05:30', verified: true, product: productRef(4) },
    { id: 4, author: 'Priya Sen', rating: 5, title: 'Third phone from here', body: 'Always genuine products and quick help whenever I have a question. I will keep coming back.', at: '2026-09-30T12:00:00+05:30', verified: true, product: productRef(2) },
    { id: 5, author: 'Rakesh Paul', rating: 5, title: 'Smartwatch is excellent', body: 'The display is bright and calls work perfectly. Setup took two minutes and the strap feels premium.', at: '2026-09-18T18:45:00+05:30', verified: true, product: productRef(3) },
    { id: 6, author: 'Moumita Ghosh', rating: 4, title: 'Fast charger that actually is fast', body: 'Charges my phone from low to full in under an hour. Arrived with the bill and warranty card.', at: '2026-09-02T08:20:00+05:30', verified: true, product: productRef(5) },
];

/** Demo numbers worked out from the sample reviews above. With a backend, send your real totals. */
export const SAMPLE_REVIEW_STATS = {
    average: SAMPLE_TESTIMONIALS.reduce((n, r) => n + r.rating, 0) / SAMPLE_TESTIMONIALS.length,
    total: SAMPLE_TESTIMONIALS.length,
};