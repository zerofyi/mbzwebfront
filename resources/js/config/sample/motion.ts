/**
 * Demo mode only (BACKEND_ENABLED = false in config/storefront.ts).
 * Pages pretend their data is loading for a moment so you can see the
 * skeleton placeholders. Set a value to 0 to turn it off.
 * With the backend on, Inertia's deferred props decide when skeletons show.
 */

/** Homepage rows. */
export const DEMO_SKELETON_MS = 1000;

/** Inner pages (categories, stores, orders, wishlist, reviews, notifications). */
export const DEMO_PAGE_SKELETON_MS = 600;