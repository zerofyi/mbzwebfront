import { useEffect, useMemo, useState } from 'react';

import { EXTRAS_ENDPOINTS, SEARCH_SUGGESTIONS, TRENDING_SEARCHES } from '@/config/extras';
import { SAMPLE_PRODUCTS } from '@/config/sample/sample-data';
import { BACKEND_ENABLED } from '@/config/storefront';
import { getRecentSearches } from '@/lib/recent-searches';
import type { Product } from '@/types/storefront';

export type SuggestionItem =
    | { kind: 'term'; term: string; source: 'match' | 'recent' | 'trending' }
    | { kind: 'product'; product: Product }
    | { kind: 'all'; query: string };

type Results = { terms: string[]; products: Product[] };

const MAX_TERMS = 4;
const MAX_PRODUCTS = 4;
const MAX_WHEN_EMPTY = 5;

/** Demo mode: search the sample data right in the browser. */
function searchLocally(query: string): Results {
    const q = query.toLowerCase();
    const seen = new Set<string>();

    return {
        terms: SEARCH_SUGGESTIONS.filter((t) => t.toLowerCase().includes(q)),
        products: SAMPLE_PRODUCTS.filter((p) => {
            if (seen.has(p.name)) return false;
            const hit = `${p.brand ?? ''} ${p.name}`.toLowerCase().includes(q);
            if (hit) seen.add(p.name);
            return hit;
        }),
    };
}

/**
 * What to show under a search box:
 *  - nothing typed: recent searches (or trending ones if there are none)
 *  - typing: matching words, matching products, then "see all results"
 *
 * `enabled` should be true only while the list is on screen, so no requests
 * are made for a closed dropdown.
 */
export function useSearchSuggestions(rawQuery: string, enabled = true): SuggestionItem[] {
    const query = rawQuery.trim();
    const [remote, setRemote] = useState<Results | null>(null);
    const [recent, setRecent] = useState<string[]>([]);

    // read recent searches each time the list opens
    useEffect(() => {
        if (enabled) setRecent(getRecentSearches());
    }, [enabled]);

    // backend mode: ask the server (waits 200 ms after the last key press)
    useEffect(() => {
        if (!enabled || !BACKEND_ENABLED || query.length < 2) {
            setRemote(null);
            return;
        }

        const controller = new AbortController();

        const timer = setTimeout(async () => {
            try {
                const response = await fetch(`${EXTRAS_ENDPOINTS.suggest}?q=${encodeURIComponent(query)}`, {
                    signal: controller.signal,
                    headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
                });
                if (!response.ok) throw new Error('Bad response');

                const json = (await response.json()) as Partial<Results>;
                setRemote({ terms: json.terms ?? [], products: json.products ?? [] });
            } catch (error) {
                if ((error as Error).name !== 'AbortError') setRemote({ terms: [], products: [] });
            }
        }, 200);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [query, enabled]);

    const local = useMemo(() => (BACKEND_ENABLED || !query ? null : searchLocally(query)), [query]);

    return useMemo<SuggestionItem[]>(() => {
        if (!query) {
            return recent.length > 0
                ? recent.slice(0, MAX_WHEN_EMPTY).map((term) => ({ kind: 'term', term, source: 'recent' }))
                : TRENDING_SEARCHES.slice(0, MAX_WHEN_EMPTY).map((term) => ({ kind: 'term', term, source: 'trending' }));
        }

        const data = BACKEND_ENABLED ? remote : local;

        return [
            ...(data?.terms ?? []).slice(0, MAX_TERMS).map((term): SuggestionItem => ({ kind: 'term', term, source: 'match' })),
            ...(data?.products ?? []).slice(0, MAX_PRODUCTS).map((product): SuggestionItem => ({ kind: 'product', product })),
            { kind: 'all', query },
        ];
    }, [query, recent, remote, local]);
}