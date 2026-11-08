/**
 * Demo images from Unsplash. Replace with real images from your backend later.
 * If an ID ever stops working, AppImage shows a fallback, so nothing breaks.
 */
export const unsplash = (id: string, width = 800, height?: number) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}${
        height ? `&h=${height}` : ''
    }&q=80`;

/**
 * Demo brand logos from Simple Icons (https://simpleicons.org).
 * Brands that are not on the site fall back to their initials.
 * Replace with your own uploaded logos later.
 */
export const brandLogo = (slug: string) => `https://cdn.simpleicons.org/${slug}`;

export const DEMO = {
    phone1: 'photo-1511707171634-5f897ff02aa9',
    phone2: 'photo-1592899677977-9c10ca588bbd',
    phone3: 'photo-1610945415295-d9bbf067e59c',
    watch1: 'photo-1523275335684-37898b6baf30',
    watch2: 'photo-1546868871-7041f2a55e12',
    headphones1: 'photo-1505740420928-5e560c06d30e',
    headphones2: 'photo-1583394838336-acd977736f90',
    earbuds: 'photo-1572569511254-d8f925fe2cbb',
    charger: 'photo-1583863788434-e58a36330cf0',
    cable: 'photo-1609081219090-a6d81d3085bf',
    deals: 'photo-1607082348824-0a96f2a4b9da',
} as const;