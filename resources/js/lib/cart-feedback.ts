import { BACKEND_ENABLED } from '@/config/storefront';

/**
 * Small store (outside React) that powers the add-to-cart animation:
 *  - which product photos are currently flying to the cart
 *  - a "bump" counter that makes the cart badge bounce
 *  - in demo mode, how many items were added (so the badge count goes up)
 */

export type Box = { left: number; top: number; width: number; height: number };

export type Flight = {
    id: number;
    image: string | null;
    from: Box;
    to: Box;
};

export type CartFeedback = {
    /** Items added in demo mode that the server count does not include. */
    pending: number;
    /** Changes each time an item lands in the cart. Drives the bounce. */
    bumpKey: number;
    flights: Flight[];
};

const EMPTY: CartFeedback = { pending: 0, bumpKey: 0, flights: [] };

let state: CartFeedback = EMPTY;
let nextId = 1;
const listeners = new Set<() => void>();
const targets = new Set<HTMLElement>();

const update = (next: CartFeedback) => {
    state = next;
    listeners.forEach((listener) => listener());
};

export const subscribeCartFeedback = (listener: () => void) => {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
};

export const getCartFeedback = (): CartFeedback => state;
export const getServerCartFeedback = (): CartFeedback => EMPTY;

/** Cart icons register themselves so we know where to fly to. */
export function registerCartTarget(el: HTMLElement): () => void {
    targets.add(el);
    return () => {
        targets.delete(el);
    };
}

/** The header has a phone cart icon and a desktop one. Pick the one on screen. */
const visibleTarget = (): HTMLElement | null =>
    Array.from(targets).find((el) => el.isConnected && el.getClientRects().length > 0) ?? null;

const toBox = (rect: DOMRect): Box => ({
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
});

/** A square of `size` px centred on `rect`. */
const squareAround = (rect: DOMRect, size: number): Box => ({
    left: rect.left + rect.width / 2 - size / 2,
    top: rect.top + rect.height / 2 - size / 2,
    width: size,
    height: size,
});

/** The item arrived: count it (demo mode only) and trigger the bounce. */
const land = (flights: Flight[]): CartFeedback => ({
    // With the backend on, the real count comes from the server.
    pending: BACKEND_ENABLED ? state.pending : state.pending + 1,
    bumpKey: state.bumpKey + 1,
    flights,
});

type FlyOptions = {
    /** Where the photo starts. */
    from: HTMLElement | null;
    image?: string | null;
    /**
     * Start as a square of this size (px), centred on `from`. Use it when
     * `from` is a wide button rather than the product photo itself.
     */
    size?: number;
};

export function flyToCart({ from, image, size }: FlyOptions): void {
    const target = visibleTarget();
    const source = from?.getBoundingClientRect();
    const reduceMotion =
        typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // No animation possible (or wanted): just count it.
    if (reduceMotion || !target || !source || source.width === 0) {
        update(land(state.flights));
        return;
    }

    update({
        ...state,
        flights: [
            ...state.flights,
            {
                id: nextId++,
                image: image ?? null,
                from: size ? squareAround(source, size) : toBox(source),
                to: toBox(target.getBoundingClientRect()),
            },
        ],
    });
}

export function finishFlight(id: number): void {
    if (!state.flights.some((flight) => flight.id === id)) return;
    update(land(state.flights.filter((flight) => flight.id !== id)));
}