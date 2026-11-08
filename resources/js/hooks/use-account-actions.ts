import { router } from '@inertiajs/react';

import { COMMERCE_ENDPOINTS as E } from '@/config/commerce';
import { BACKEND_ENABLED, ENDPOINTS } from '@/config/storefront';

export type PlaceOrderPayload = {
    delivery_method: 'delivery' | 'pickup';
    address_id: number | null;
    store_id: number | null;
    payment_method: string;
};

/**
 * Orders and addresses actions in one place.
 * With BACKEND_ENABLED = false nothing is sent (demo mode).
 */
export function useAccountActions() {
    const placeOrder = (payload: PlaceOrderPayload, onDemo: () => void, onFinish?: () => void) => {
        if (!BACKEND_ENABLED) return onDemo();
        router.post(ENDPOINTS.checkout, payload, { onFinish });
    };

    const cancelOrder = (orderId: number, onDone?: () => void) => {
        if (!BACKEND_ENABLED) return onDone?.();
        router.post(`${E.orders}/${orderId}/cancel`, {}, { preserveScroll: true, onSuccess: onDone });
    };

    const deleteAddress = (id: number) => {
        if (!BACKEND_ENABLED) return;
        router.delete(`${E.addresses}/${id}`, { preserveScroll: true, preserveState: true });
    };

    const setDefaultAddress = (id: number) => {
        if (!BACKEND_ENABLED) return;
        router.patch(`${E.addresses}/${id}/default`, {}, { preserveScroll: true, preserveState: true });
    };

    return { placeOrder, cancelOrder, deleteAddress, setDefaultAddress };
}