import { useEffect, useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark' | 'system';

/**
 * Same storage key and cookie name as the Laravel starter kit, so this works
 * alongside its own appearance code (and the server can render the right
 * theme from the cookie).
 */
const STORAGE_KEY = 'appearance';

const listeners = new Set<() => void>();

const isTheme = (value: unknown): value is Theme => value === 'light' || value === 'dark' || value === 'system';

const readTheme = (): Theme => {
    if (typeof window === 'undefined') return 'system';
    try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        return isTheme(stored) ? stored : 'system';
    } catch {
        return 'system';
    }
};

const systemPrefersDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches;

/** Adds or removes the `dark` class that shadcn's colours depend on. */
const applyTheme = (theme: Theme) => {
    const dark = theme === 'dark' || (theme === 'system' && systemPrefersDark());
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
};

const emit = () => listeners.forEach((listener) => listener());

const subscribe = (listener: () => void) => {
    listeners.add(listener);

    // another tab changed the theme
    const onStorage = (event: StorageEvent) => {
        if (event.key === STORAGE_KEY) listener();
    };
    window.addEventListener('storage', onStorage);

    return () => {
        listeners.delete(listener);
        window.removeEventListener('storage', onStorage);
    };
};

/** Optional: call once at start-up (app.tsx) if your starter kit does not already. */
export function initializeTheme(): void {
    applyTheme(readTheme());
}

export function setTheme(theme: Theme): void {
    try {
        window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
        /* storage blocked: the theme still changes for this visit */
    }
    document.cookie = `${STORAGE_KEY}=${theme};path=/;max-age=31536000;SameSite=Lax`;
    applyTheme(theme);
    emit();
}

export function useTheme() {
    const theme = useSyncExternalStore(subscribe, readTheme, (): Theme => 'system');

    useEffect(() => {
        applyTheme(theme);
        if (theme !== 'system') return;

        // follow the device while "System" is chosen
        const query = window.matchMedia('(prefers-color-scheme: dark)');
        const onChange = () => applyTheme('system');
        query.addEventListener('change', onChange);
        return () => query.removeEventListener('change', onChange);
    }, [theme]);

    return { theme, setTheme };
}