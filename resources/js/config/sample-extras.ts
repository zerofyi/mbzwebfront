import { SAMPLE_ORDERS } from '@/config/sample-commerce';
import { SAMPLE_PRODUCTS } from '@/config/sample-data';
import type { Order } from '@/types/commerce';
import type { RatingSummary, Review } from '@/types/reviews';

/* Demo data for reviews and returns. Delete once controllers send real props. */

export const SAMPLE_REVIEWS: Review[] = [
    { id: 1, author: 'Amit Das', rating: 5, title: 'Looks and works like new', body: 'Battery health was exactly as listed and there is not a single scratch. Packing was very careful and it arrived a day early.', at: '2026-10-28T10:00:00+05:30', verified: true, variant: 'Midnight · 128GB' },
    { id: 2, author: 'Sneha Roy', rating: 5, title: 'Great value', body: 'Much cheaper than a new one and the staff explained everything about the condition before I paid.', at: '2026-10-20T16:30:00+05:30', verified: true, variant: 'Starlight · 128GB' },
    { id: 3, author: 'Imran Sheikh', rating: 4, title: null, body: 'Phone is perfect. Only the charger in the box was not original, but they gave a new one when I asked.', at: '2026-10-11T09:15:00+05:30', verified: true, variant: 'Midnight · 256GB' },
    { id: 4, author: 'Priya Sen', rating: 5, title: 'Trusted shop', body: 'Third phone I have bought from Mobile Bazar. Always genuine and the warranty support is quick.', at: '2026-09-30T12:00:00+05:30', verified: true },
    { id: 5, author: 'Rakesh Paul', rating: 3, title: 'Good but delivery was slow', body: 'The phone is fine and works well. Delivery took 6 days instead of the 3 promised.', at: '2026-09-18T18:45:00+05:30', verified: false },
    { id: 6, author: 'Moumita Ghosh', rating: 4, title: 'Nice display', body: 'Display and camera are great. Battery drains a little faster than I expected but still lasts a full day.', at: '2026-09-02T08:20:00+05:30', verified: true, variant: 'Blue · 128GB' },
    { id: 7, author: 'Sourav Nath', rating: 2, title: 'Minor scratch', body: 'There was a small scratch on the frame that was not clear in the photos. Support offered a discount, which was fair.', at: '2026-08-21T14:10:00+05:30', verified: true },
    { id: 8, author: 'Anita Barman', rating: 5, body: 'Super smooth phone and a very honest description of its condition.', at: '2026-08-05T11:00:00+05:30', verified: true },
];

export const summarize = (reviews: Review[]): RatingSummary => {
    const breakdown: RatingSummary['breakdown'] = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    reviews.forEach((r) => {
        const star = Math.min(5, Math.max(1, Math.round(r.rating))) as 1 | 2 | 3 | 4 | 5;
        breakdown[star] += 1;
    });
    const total = reviews.length;
    const sum = reviews.reduce((n, r) => n + r.rating, 0);
    return { average: total ? sum / total : 0, total, breakdown };
};

/** A delivered order whose return window is still open (delivered 2 days ago). */
const delivered = SAMPLE_ORDERS.find((o) => o.status === 'delivered') ?? SAMPLE_ORDERS[0];
const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString();

export const SAMPLE_RETURN_ORDER: Order = {
    ...delivered,
    items: [...delivered.items, { ...delivered.items[0], id: 999, name: SAMPLE_PRODUCTS[4].name, image: SAMPLE_PRODUCTS[4].image, brand: SAMPLE_PRODUCTS[4].brand }],
    timeline: delivered.timeline.map((step) => (/delivered/i.test(step.label) ? { ...step, at: twoDaysAgo } : step)),
};