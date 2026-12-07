import { Clock, Hourglass, SearchX, ServerCrash, ShieldAlert, Wrench, type LucideIcon } from 'lucide-react';

export const EXTRAS_ENDPOINTS = {
    search: '/search',
    /** GET ?q= -> { terms: string[], products: Product[] }. Used when BACKEND_ENABLED is on. */
    suggest: '/search/suggest',
    productReviews: (productId: number) => `/products/${productId}/reviews`, // POST
    returnRequest: (orderId: number) => `/orders/${orderId}/return`, // POST
};

export const TRENDING_SEARCHES = [
    'iPhone 13',
    'Samsung Galaxy',
    'Redmi Note',
    'Smartwatch',
    'Neckband',
    'Fast charger',
    'TWS earbuds',
    'Used phones',
];

/** Used for the "as you type" list in demo mode. Your backend sends real ones. */
export const SEARCH_SUGGESTIONS = [
    'iPhone 13',
    'iPhone 12',
    'iPhone 14',
    'iPhone charger',
    'Samsung Galaxy M14',
    'Samsung Galaxy S21',
    'Samsung charger',
    'Redmi Note 11',
    'Redmi Note 12',
    'Realme Narzo',
    'Oppo A series',
    'Vivo Y series',
    'OnePlus Nord',
    'Smartwatch calling',
    'Smartwatch under 2000',
    'Neckband bluetooth',
    'Neckband boAt',
    'TWS earbuds',
    'Fast charger 33W',
    'Type-C cable',
    'Tempered glass',
    'Back cover',
    'Power bank',
    'Used phones under 15000',
];

export const REVIEW_LIMITS = { bodyMin: 10, bodyMax: 1000, titleMax: 80 };

export const RETURN_WINDOW_DAYS = 7;

export const RETURN_REASONS: { value: string; label: string }[] = [
    { value: 'defective', label: 'Product is not working properly' },
    { value: 'damaged', label: 'Arrived damaged' },
    { value: 'not_as_described', label: 'Not as described' },
    { value: 'wrong_item', label: 'Received the wrong item' },
    { value: 'other', label: 'Something else' },
];

export const RETURN_RESOLUTIONS: { value: string; label: string; description: string }[] = [
    { value: 'replacement', label: 'Replace it', description: 'We send you the same or an equal product' },
    { value: 'refund', label: 'Refund', description: 'Money goes back to your original payment method' },
];

export const ERROR_PAGES: Record<number, { title: string; message: string }> = {
    403: { title: 'You cannot open this page', message: 'You do not have permission to see this page.' },
    404: { title: 'Page not found', message: 'The page you are looking for may have moved or no longer exists.' },
    419: { title: 'This page expired', message: 'Please reload the page and try again.' },
    429: { title: 'Too many tries', message: 'Please wait a moment and try again.' },
    500: { title: 'Something went wrong', message: 'It is on our side. Please try again in a moment.' },
    503: { title: 'We will be right back', message: 'We are making some improvements. Please check back shortly.' },
};

/** Icon per error status (error page). Unknown statuses fall back to ServerCrash. */
export const ERROR_PAGE_ICONS: Record<number, LucideIcon> = {
    403: ShieldAlert,
    404: SearchX,
    419: Clock,
    429: Hourglass,
    500: ServerCrash,
    503: Wrench,
};