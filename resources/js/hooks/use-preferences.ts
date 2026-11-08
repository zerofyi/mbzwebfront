import { router } from '@inertiajs/react';
import { useCallback, useEffect, useState } from 'react';

import { ACCOUNT_ENDPOINTS } from '@/config/account';
import { BACKEND_ENABLED } from '@/config/storefront';

export type Preferences = {
    orderUpdates: boolean;
    offers: boolean;
    priceDrops: boolean;
};

export const DEFAULT_PREFERENCES: Preferences = {
    orderUpdates: true,
    offers: true,
    priceDrops: false,
};

/** The names your Laravel controller receives. */
const FIELD: Record<keyof Preferences, string> = {
    orderUpdates: 'order_updates',
    offers: 'offers',
    priceDrops: 'price_drops',
};

const STORAGE_KEY = 'mb_preferences';

const readLocal = (): Partial<Preferences> => {
    try {
        const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}');
        return parsed && typeof parsed === 'object' ? (parsed as Partial<Preferences>) : {};
    } catch {
        return {};
    }
};

const writeLocal = (prefs: Preferences) => {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
        /* storage blocked: the switch still works for this visit */
    }
};

/**
 * Notification switches. Demo mode keeps them on this device; with the
 * backend on they are sent to the server (PATCH /account/settings).
 */
export function usePreferences(initial?: Partial<Preferences>) {
    const [prefs, setPrefs] = useState<Preferences>({ ...DEFAULT_PREFERENCES, ...initial });

    useEffect(() => {
        if (BACKEND_ENABLED) return;
        setPrefs((current) => ({ ...current, ...readLocal() }));
    }, []);

    const update = useCallback(
        (key: keyof Preferences, value: boolean) => {
            const next = { ...prefs, [key]: value };
            setPrefs(next);

            if (BACKEND_ENABLED) {
                router.patch(
                    ACCOUNT_ENDPOINTS.settings,
                    { [FIELD[key]]: value },
                    { preserveScroll: true, preserveState: true },
                );
            } else {
                writeLocal(next);
            }
        },
        [prefs],
    );

    return { prefs, update };
}