export type ToastVariant = 'success' | 'info' | 'error';

export type ToastAction = { label: string; href: string };

export type ToastItem = {
    id: number;
    title: string;
    description?: string;
    variant: ToastVariant;
    action?: ToastAction;
    /** ms before it closes by itself. */
    duration: number;
};

type ToastInput = {
    title: string;
    description?: string;
    variant?: ToastVariant;
    action?: ToastAction;
    duration?: number;
};

const MAX_VISIBLE = 3;
const EMPTY: ToastItem[] = [];

let items: ToastItem[] = EMPTY;
let nextId = 1;
const listeners = new Set<() => void>();

const emit = (next: ToastItem[]) => {
    items = next;
    listeners.forEach((listener) => listener());
};

export const subscribeToasts = (listener: () => void) => {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
};

export const getToasts = (): ToastItem[] => items;
export const getServerToasts = (): ToastItem[] => EMPTY;

/** Show a message. Call it from anywhere: toast({ title: 'Saved' }) */
export function toast(input: ToastInput): number {
    const item: ToastItem = {
        id: nextId++,
        title: input.title,
        description: input.description,
        action: input.action,
        variant: input.variant ?? 'success',
        duration: input.duration ?? 3200,
    };

    // the same message twice in a row replaces the old one instead of stacking
    const rest = items.filter((t) => t.title !== item.title);
    emit([...rest, item].slice(-MAX_VISIBLE));

    return item.id;
}

export function dismissToast(id: number): void {
    if (!items.some((t) => t.id === id)) return;
    emit(items.filter((t) => t.id !== id));
}