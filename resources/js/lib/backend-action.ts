import { router } from '@inertiajs/react';

import { BACKEND_ENABLED } from '@/config/storefront';

export { BACKEND_ENABLED };

type PostData = Parameters<typeof router.post>[1];
type PostOptions = Parameters<typeof router.post>[2];
type PatchData = Parameters<typeof router.patch>[1];
type PatchOptions = Parameters<typeof router.patch>[2];
type DeleteOptions = Parameters<typeof router.delete>[1];

/**
 * Every cart / wishlist / order / address action goes through here, so
 * when the backend is ready you change it in ONE place. With
 * BACKEND_ENABLED = false nothing is sent: `run` is skipped and the
 * demo `fallback` runs instead.
 */
export function ifBackend(run: () => void, fallback?: () => void): void {
    if (BACKEND_ENABLED) {
        run();
    } else {
        fallback?.();
    }
}

/** POST only when the backend is on; otherwise run the demo fallback. */
export function postIfBackend(
    url: string,
    data: PostData,
    options?: PostOptions,
    onDemo?: () => void,
): void {
    ifBackend(() => router.post(url, data, options), onDemo);
}

/** PATCH only when the backend is on. */
export function patchIfBackend(
    url: string,
    data: PatchData,
    options?: PatchOptions,
): void {
    ifBackend(() => router.patch(url, data, options));
}

/** DELETE only when the backend is on. */
export function deleteIfBackend(url: string, options?: DeleteOptions): void {
    ifBackend(() => router.delete(url, options));
}
