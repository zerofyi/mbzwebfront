import { DEMO, unsplash } from '@/config/demo-images';
import type { CartLine, Category, Paginated, Product, ProductDetail, Store, User } from '@/types/storefront';

/* Demo data for the pages. Delete this file once controllers send real props. */

const BASE_PRODUCTS: Product[] = [
    { id: 1, name: 'Galaxy 5G Smartphone (8GB/128GB)', brand: 'Samsung', href: '/p/1', price: 15999, mrp: 18999, rating: 4.5, reviews: 2840, condition: 'new', badge: 'best-seller', batteryHealth: 100, imei: '356938035643809', image: unsplash(DEMO.phone2, 600, 600) },
    { id: 2, name: 'iPhone 13 (128GB) Midnight', brand: 'Apple', href: '/p/2', price: 38999, mrp: 52900, rating: 4.7, reviews: 1260, condition: 'used', badge: 'trending', batteryHealth: 91, imei: '352099001761481', image: unsplash(DEMO.phone1, 600, 600) },
    { id: 3, name: 'Redmi Note 11 (6GB/128GB)', brand: 'Xiaomi', href: '/p/3', price: 8499, mrp: 14999, rating: 4.3, reviews: 940, condition: 'used', badge: 'popular', batteryHealth: 84, imei: '867530902114276', image: unsplash(DEMO.phone3, 600, 600) },
    { id: 4, name: 'Bluetooth Calling Smartwatch 1.96" AMOLED', brand: 'Noise', href: '/p/4', price: 1999, mrp: 3999, rating: 4.4, reviews: 12400, condition: 'new', image: unsplash(DEMO.watch2, 600, 600) },
    { id: 5, name: 'Wireless Neckband with 40H Playtime', brand: 'boAt', href: '/p/5', price: 799, mrp: 1499, rating: 4.6, reviews: 8900, condition: 'new', badge: 'best-seller', image: unsplash(DEMO.headphones2, 600, 600) },
    { id: 6, name: '33W SuperVOOC Fast Charger', brand: 'Realme', href: '/p/6', price: 599, mrp: 999, rating: 4.3, reviews: 1520, condition: 'new', image: unsplash(DEMO.charger, 600, 600) },
];

/** 12 products so grids look full. */
export const SAMPLE_PRODUCTS: Product[] = [
    ...BASE_PRODUCTS,
    ...BASE_PRODUCTS.map((p) => ({ ...p, id: p.id + 6, href: `/p/${p.id + 6}` })),
];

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

export const SAMPLE_CATEGORIES: Category[] = [
    { id: 1, name: 'Mobiles', href: '/mobiles', productCount: 240, image: unsplash(DEMO.phone3, 600, 450) },
    { id: 2, name: 'Smartwatches', href: '/watches', productCount: 86, image: unsplash(DEMO.watch1, 600, 450) },
    { id: 3, name: 'Neckbands', href: '/neckbands', productCount: 64, image: unsplash(DEMO.headphones2, 600, 450) },
    { id: 4, name: 'Earbuds', href: '/earbuds', productCount: 72, image: unsplash(DEMO.earbuds, 600, 450) },
    { id: 5, name: 'Chargers', href: '/chargers', productCount: 58, image: unsplash(DEMO.charger, 600, 450) },
    { id: 6, name: 'Cables', href: '/cables', productCount: 41, image: unsplash(DEMO.cable, 600, 450) },
    { id: 7, name: 'Headphones', href: '/headphones', productCount: 37, image: unsplash(DEMO.headphones1, 600, 450) },
    { id: 8, name: 'Used phones', href: '/mobiles?condition=used', productCount: 120, image: unsplash(DEMO.phone1, 600, 450) },
];

export const SAMPLE_PRODUCT_DETAIL: ProductDetail = {
    ...BASE_PRODUCTS[1],
    images: [
        unsplash(DEMO.phone1, 1000, 1000),
        unsplash(DEMO.phone2, 1000, 1000),
        unsplash(DEMO.phone3, 1000, 1000),
        unsplash(DEMO.phone1, 900, 1000),
    ],
    grade: 'Excellent',
    colors: ['Midnight', 'Starlight', 'Blue'],
    storage: ['128GB', '256GB'],
    stock: 2,
    warrantyText: '6-month Mobile Bazar warranty',
    deliveryText: 'Free delivery in 2-4 days',
    description:
        'A carefully inspected pre-owned iPhone 13 in excellent condition. Every device goes through a 40-point quality check, with battery health, display, cameras and IMEI verified before it reaches you.',
    highlights: [
        '6.1" Super Retina XDR display',
        'A15 Bionic chip with 5G',
        'Dual 12MP cameras with Cinematic mode',
        'Battery health 91% (verified)',
    ],
    specs: [
        {
            title: 'General',
            items: [
                { label: 'Brand', value: 'Apple' },
                { label: 'Model', value: 'iPhone 13' },
                { label: 'Colour', value: 'Midnight' },
                { label: 'SIM', value: 'Dual (Nano + eSIM)' },
            ],
        },
        {
            title: 'Display & performance',
            items: [
                { label: 'Screen', value: '6.1" OLED' },
                { label: 'Processor', value: 'A15 Bionic' },
                { label: 'RAM', value: '4 GB' },
                { label: 'Storage', value: '128 GB' },
            ],
        },
        {
            title: 'Camera & battery',
            items: [
                { label: 'Rear camera', value: '12MP + 12MP' },
                { label: 'Front camera', value: '12MP' },
                { label: 'Battery', value: '3240 mAh' },
            ],
        },
    ],
    inBox: ['Phone', 'Charging cable', 'Cover (complimentary)', 'Invoice & warranty card'],
};

export const SAMPLE_CART: CartLine[] = [
    { id: 1, quantity: 1, maxQuantity: 1, product: BASE_PRODUCTS[1] },
    { id: 2, quantity: 2, maxQuantity: 5, product: BASE_PRODUCTS[4] },
    { id: 3, quantity: 1, maxQuantity: 5, product: BASE_PRODUCTS[5] },
];

export const SAMPLE_STORES: Store[] = [
    { id: 1, name: 'Mobile Bazar - Dinhata', address: 'Main Road, Near Bus Stand, Dinhata', city: 'Dinhata', pincode: '736135', phone: '+919000000001', opensAt: '10:00', closesAt: '21:00', services: ['New phones', 'Used phones', 'Repairs', 'Accessories'], image: unsplash('photo-1441986300917-64674bd600d8', 800, 450) },
    { id: 2, name: 'Mobile Bazar - Cooch Behar', address: 'Rupnarayan Road, Cooch Behar', city: 'Cooch Behar', pincode: '736101', phone: '+919000000002', opensAt: '10:00', closesAt: '21:30', services: ['New phones', 'Used phones', 'Accessories'], image: unsplash('photo-1472851294608-062f824d29cc', 800, 450) },
    { id: 3, name: 'Mobile Bazar - Siliguri', address: 'Hill Cart Road, Siliguri', city: 'Siliguri', pincode: '734001', phone: '+919000000003', opensAt: '10:30', closesAt: '21:30', services: ['New phones', 'Repairs', 'Accessories', 'Exchange'], image: unsplash('photo-1441986300917-64674bd600d8', 800, 451) },
    { id: 4, name: 'Mobile Bazar - Jalpaiguri', address: 'Court More, Jalpaiguri', city: 'Jalpaiguri', pincode: '735101', phone: '+919000000004', opensAt: '10:00', closesAt: '20:30', services: ['Used phones', 'Accessories'], image: unsplash('photo-1472851294608-062f824d29cc', 800, 451) },
];

export const SAMPLE_USER: User = {
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    phone: '+91 90000 00000',
    avatar: null,
};