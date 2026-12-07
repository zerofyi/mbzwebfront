import type { Paginated } from '@/types/storefront';

/** Wrap a plain array in Laravel's paginator shape (demo mode). */
export const samplePaginated = <T,>(data: T[], perPage = 12): Paginated<T> => ({
    data,
    current_page: 1,
    last_page: 1,
    per_page: perPage,
    total: data.length,
    from: data.length ? 1 : null,
    to: data.length || null,
    prev_page_url: null,
    next_page_url: null,
    links: [],
});
