import { useSyncExternalStore } from 'react';

import { createExternalStore } from '@/lib/store';

export type ResolvedAppearance = 'light' | 'dark';
export type Appearance = ResolvedAppearance | 'system';

export type UseAppearanceReturn = {
    readonly appearance: Appearance;
    readonly resolvedAppearance: ResolvedAppearance;
    readonly updateAppearance: (mode: Appearance) => void;
};

/**
 * Same storage key and cookie name as the Laravel starter kit, so this works
 * alongside its own appearance code (and the server can render the right
 * theme from the cookie).
 */
const STORAGE_KEY = 'appearance';

/** The one theme store. Sonner, the appearance tabs and the theme toggle all read it. */
const store = createExternalStore<Appearance>('system');

const prefersDark = (): boolean => {
    if (typeof window === 'undefined') {
        return false;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

const setCookie = (name: string, value: string, days = 365): void => {
    if (typeof document === 'undefined') {
        return;
    }

    const maxAge = days * 24 * 60 * 60;
    document.cookie = `${name}=${value};path=/;max-age=${maxAge};SameSite=Lax`;
};

const getStoredAppearance = (): Appearance => {
    if (typeof window === 'undefined') {
        return 'system';
    }

    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'light' || stored === 'dark' || stored === 'system'
        ? stored
        : 'system';
};

const isDarkMode = (appearance: Appearance): boolean => {
    return appearance === 'dark' || (appearance === 'system' && prefersDark());
};

/** Adds or removes the `dark` class that shadcn's colours depend on. */
const applyTheme = (appearance: Appearance): void => {
    if (typeof document === 'undefined') {
        return;
    }

    const isDark = isDarkMode(appearance);

    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
};

const mediaQuery = (): MediaQueryList | null => {
    if (typeof window === 'undefined') {
        return null;
    }

    return window.matchMedia('(prefers-color-scheme: dark)');
};

/**
 * One subscribe for every listener: the store's own subscribers plus a
 * cross-tab listener, so changing the theme in another tab updates this one.
 */
const subscribe = (callback: () => void) => {
    const unsubscribe = store.subscribe(callback);

    if (typeof window === 'undefined') {
        return unsubscribe;
    }

    // another tab changed the theme
    const onStorage = (event: StorageEvent) => {
        if (event.key === STORAGE_KEY) {
            store.set(getStoredAppearance());
        }
    };
    window.addEventListener('storage', onStorage);

    return () => {
        unsubscribe();
        window.removeEventListener('storage', onStorage);
    };
};

const handleSystemThemeChange = (): void => applyTheme(store.get());

/** Optional: call once at start-up (app.tsx) if your starter kit does not already. */
export function initializeTheme(): void {
    if (typeof window === 'undefined') {
        return;
    }

    if (!localStorage.getItem(STORAGE_KEY)) {
        localStorage.setItem(STORAGE_KEY, 'system');
        setCookie(STORAGE_KEY, 'system');
    }

    store.set(getStoredAppearance());
    applyTheme(store.get());

    // Set up system theme change listener
    mediaQuery()?.addEventListener('change', handleSystemThemeChange);
}

/** The one setter: persist, apply, notify every subscriber. */
function setAppearance(mode: Appearance): void {
    // Store in localStorage for client-side persistence...
    localStorage.setItem(STORAGE_KEY, mode);

    // Store in cookie for SSR...
    setCookie(STORAGE_KEY, mode);

    store.set(mode);
    applyTheme(mode);
}

/** Module-level setter (previously `setTheme` from use-theme). */
export function setTheme(mode: Appearance): void {
    setAppearance(mode);
}

export function useAppearance(): UseAppearanceReturn {
    const appearance: Appearance = useSyncExternalStore(
        subscribe,
        store.get,
        store.getServerSnapshot,
    );

    const resolvedAppearance: ResolvedAppearance = isDarkMode(appearance)
        ? 'dark'
        : 'light';

    return { appearance, resolvedAppearance, updateAppearance: setAppearance } as const;
}
