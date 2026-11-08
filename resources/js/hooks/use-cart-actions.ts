import { router } from '@inertiajs/react';

import { BACKEND_ENABLED, ENDPOINTS } from '@/config/storefront';
import { toast } from '@/lib/toast';

type AddPayload = {
    productId: number;
    quantity?: number;
    color?: string | null;
    storage?: string | null;
};

/**
 * Every cart / wishlist action lives here, so when the backend is ready you
 * change it in ONE place. With BACKEND_ENABLED = false nothing is sent.
 */
export function useCartActions() {
    const addToCart = (payload: AddPayload, onSuccess?: () => void) => {
        if (!BACKEND_ENABLED) return onSuccess?.();
        router.post(
            ENDPOINTS.cart,
            {
                product_id: payload.productId,
                quantity: payload.quantity ?? 1,
                color: payload.color ?? null,
                storage: payload.storage ?? null,
            },
            { preserveScroll: true, onSuccess },
        );
    };

    const updateQuantity = (lineId: number, quantity: number) => {
        if (!BACKEND_ENABLED) return;
        router.patch(`${ENDPOINTS.cart}/${lineId}`, { quantity }, { preserveScroll: true, preserveState: true });
    };

    const removeItem = (lineId: number) => {
        if (!BACKEND_ENABLED) return;
        router.delete(`${ENDPOINTS.cart}/${lineId}`, { preserveScroll: true, preserveState: true });
    };

    const buyNow = (productId: number, quantity = 1) => {
        if (!BACKEND_ENABLED) return;
        router.post(ENDPOINTS.buyNow, { product_id: productId, quantity });
    };

    const toggleWishlist = (productId: number, next: boolean) => {
        // the heart has already changed on screen, so confirm it right away
        toast({
            title: next ? 'Added to wishlist' : 'Removed from wishlist',
            action: next ? { label: 'View', href: '/wishlist' } : undefined,
        });

        if (!BACKEND_ENABLED) return;
        if (next) {
            router.post(ENDPOINTS.wishlist, { product_id: productId }, { preserveScroll: true, preserveState: true });
        } else {
            router.delete(`${ENDPOINTS.wishlist}/${productId}`, { preserveScroll: true, preserveState: true });
        }
    };

    return { addToCart, updateQuantity, removeItem, buyNow, toggleWishlist };
}