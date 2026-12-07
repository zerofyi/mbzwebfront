import { FILTER_OPTIONS, LISTING_PATHS } from '@/config/storefront';
import { SAMPLE_CATEGORIES } from '@/config/sample/sample-data';
import type { Product } from '@/types/storefront';

export type Condition = 'all' | 'new' | 'used';

export type Filters = {
    condition: Condition;
    brands: string[];
    price: [number, number];
    battery: number | null;
};

const { priceMin, priceMax, listingUrl } = FILTER_OPTIONS;

/** URL params owned by the filter sheet. */
export const FILTER_KEYS = ['condition', 'brands', 'min_price', 'max_price', 'battery_min'] as const;

export const DEFAULT_FILTERS: Filters = {
    condition: 'all',
    brands: [],
    price: [priceMin, priceMax],
    battery: null,
};

/** "/products?x=1" -> { path: "/products", search: "?x=1" } */
export const splitUrl = (url: string) => {
    const i = url.indexOf('?');
    return i === -1
        ? { path: url, search: '' }
        : { path: url.slice(0, i), search: url.slice(i) };
};

const num = (value: string | null, fallback: number): number => {
    if (value === null || value === '') return fallback;
    const n = Number(value);
    return Number.isNaN(n) ? fallback : n;
};

/** The URL is the single source of truth for applied filters. */
export const parseFilters = (search: string): Filters => {
    const p = new URLSearchParams(search);
    const condition = p.get('condition');
    const brands = p.get('brands');
    const battery = p.get('battery_min');

    return {
        condition: condition === 'new' || condition === 'used' ? condition : 'all',
        brands: brands ? brands.split(',').filter(Boolean) : [],
        price: [num(p.get('min_price'), priceMin), num(p.get('max_price'), priceMax)],
        battery: battery ? num(battery, 0) || null : null,
    };
};

/** Only send what the user actually changed. */
export const filtersToParams = (f: Filters): Record<string, string | number> => {
    const params: Record<string, string | number> = {};
    if (f.condition !== 'all') params.condition = f.condition;
    if (f.brands.length) params.brands = f.brands.join(',');
    if (f.price[0] > priceMin) params.min_price = f.price[0];
    if (f.price[1] < priceMax) params.max_price = f.price[1];
    if (f.battery !== null) params.battery_min = f.battery;
    return params;
};

export const countActiveFilters = (f: Filters): number =>
    (f.condition !== 'all' ? 1 : 0) +
    (f.brands.length > 0 ? 1 : 0) +
    (f.price[0] > priceMin || f.price[1] < priceMax ? 1 : 0) +
    (f.battery !== null ? 1 : 0);

/** Stay on a listing page (e.g. /products); anywhere else go to the default listing. */
export const resolveListingPath = (path: string): string =>
    LISTING_PATHS.some((p) => path === p || path.startsWith(`${p}/`)) ? path : listingUrl;

/**
 * Demo mode only: filter the sample catalog by the listing URL params.
 * The live backend owns filtering once BACKEND_ENABLED is true, so the
 * products page only calls this when no server-provided list exists.
 * Params honoured: q (name/brand search), category (product.category slug),
 * deal=1 (discounted only), plus the filter-sheet params via parseFilters.
 */
export const applyDemoFilters = (products: Product[], search: string): Product[] => {
    const p = new URLSearchParams(search);
    const f = parseFilters(search);
    const q = (p.get('q') ?? '').trim().toLowerCase();
    const category = p.get('category');
    const deal = p.get('deal') === '1';

    return products.filter((product) => {
        if (q && !`${product.name} ${product.brand ?? ''}`.toLowerCase().includes(q)) return false;
        if (category === 'accessories') {
            // Accessories = everything that is not a phone.
            if (product.category === 'mobiles') return false;
        } else if (category && product.category !== category) {
            return false;
        }
        if (deal && !(product.mrp && product.mrp > product.price)) return false;
        if (f.condition !== 'all' && product.condition !== f.condition) return false;
        if (f.brands.length && !(product.brand && f.brands.includes(product.brand))) return false;
        if (product.price < f.price[0] || product.price > f.price[1]) return false;
        if (f.battery !== null && (product.batteryHealth ?? 0) < f.battery) return false;
        return true;
    });
};

/**
 * Demo mode only: the listing title derived from the URL params, mirroring
 * the links that point at /products (?q, ?deal, ?category). Returns
 * undefined for a plain /products visit so the caller falls back to its
 * default title.
 */
export const demoListingTitle = (search: string): string | undefined => {
    const p = new URLSearchParams(search);
    const q = p.get('q');
    if (q !== null && q !== '') return `Results for "${q}"`;
    if (p.get('deal') === '1') return 'Deals';
    const brands = p.get('brands');
    if (brands !== null && brands !== '' && !brands.includes(',')) return brands;
    const slug = p.get('category');
    if (slug === 'mobiles' && p.get('condition') === 'used') return 'Used phones';
    return slug
        ? SAMPLE_CATEGORIES.find((c) => c.href.includes(`category=${slug}`))?.name
        : undefined;
};