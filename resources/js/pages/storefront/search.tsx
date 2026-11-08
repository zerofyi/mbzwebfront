import { Head, Link, router } from '@inertiajs/react';
import { Clock, Search as SearchIcon, TrendingUp, X } from 'lucide-react';
import { useEffect, useId, useState, type FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { EXTRAS_ENDPOINTS, TRENDING_SEARCHES } from '@/config/extras';
import { SAMPLE_CATEGORIES } from '@/config/sample-data';
import { useSearchSuggestions, type SuggestionItem } from '@/hooks/use-search-suggestions';
import FocusLayout from '@/layouts/focus-layout';
import {
    addRecentSearch,
    clearRecentSearches,
    getRecentSearches,
    removeRecentSearch,
} from '@/lib/recent-searches';
import { cn } from '@/lib/utils';
import type { Category } from '@/types/storefront';

import { AnimatedItem, AnimatedList } from '../useable-components/animated-list';
import { FadeUp } from '../useable-components/fade-up';
import { PageHeading } from '../useable-components/page-heading';
import { SuggestionList } from '../useable-components/search-suggestions';

type SearchPageProps = {
    trending?: string[];
    categories?: Category[];
    cartCount?: number;
};

export default function SearchPage({
    trending = TRENDING_SEARCHES,
    categories = SAMPLE_CATEGORIES,
    cartCount = 2,
}: SearchPageProps) {
    const listId = useId();
    const [query, setQuery] = useState('');
    const [recent, setRecent] = useState<string[]>([]);

    const typing = query.trim().length > 0;
    // matching words and products while typing
    const suggestions = useSearchSuggestions(query, typing);

    useEffect(() => setRecent(getRecentSearches()), []);

    const search = (term: string) => {
        const value = term.trim();
        if (!value) return;
        addRecentSearch(value);
        router.get(EXTRAS_ENDPOINTS.search, { q: value });
    };

    const pick = (item: SuggestionItem) => {
        if (item.kind === 'product') router.visit(item.product.href);
        else search(item.kind === 'term' ? item.term : item.query);
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        search(query);
    };

    const forget = (term: string) => {
        removeRecentSearch(term);
        setRecent(getRecentSearches());
    };

    const forgetAll = () => {
        clearRecentSearches();
        setRecent([]);
    };

    return (
        <FocusLayout title="Search" backHref="/" cartCount={cartCount}>
            <Head title="Search - Mobile Bazar" />

            <div className="mx-auto flex w-full max-w-2xl flex-col gap-7">
                <PageHeading title="Search" className="hidden lg:flex" />

                {/* Phones. Desktop uses the search box in the navbar. */}
                <form onSubmit={submit} role="search" className="relative lg:hidden">
                    <Input
                        type="search"
                        autoFocus
                        autoComplete="off"
                        enterKeyHint="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search phones, watches, neckbands..."
                        aria-label="Search products"
                        className={cn(
                            'bg-muted h-12 rounded-full border-transparent pl-4 text-base shadow-none [&::-webkit-search-cancel-button]:appearance-none',
                            typing ? 'pr-24' : 'pr-14',
                        )}
                    />

                    {typing && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            aria-label="Clear search"
                            onClick={() => setQuery('')}
                            className="absolute top-1/2 right-12 size-9 -translate-y-1/2 rounded-full"
                        >
                            <X className="size-4" />
                        </Button>
                    )}

                    <Button
                        type="submit"
                        size="icon"
                        aria-label="Search"
                        className="absolute top-1/2 right-1.5 size-9 -translate-y-1/2 rounded-full shadow-none"
                    >
                        <SearchIcon className="size-[18px]" />
                    </Button>
                </form>

                {typing ? (
                    <FadeUp y={6}>
                        <div className="bg-card overflow-hidden rounded-2xl border">
                            <SuggestionList listId={listId} items={suggestions} onPick={pick} />
                        </div>
                    </FadeUp>
                ) : (
                    <>
                        {recent.length > 0 && (
                            <section aria-label="Recent searches">
                                <div className="mb-1 flex items-center justify-between">
                                    <h2 className="text-base font-semibold">Recent searches</h2>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={forgetAll}
                                        className="text-muted-foreground -mr-2 rounded-full"
                                    >
                                        Clear all
                                    </Button>
                                </div>

                                {/* a removed search slides out and the rest move up */}
                                <AnimatedList role="list" className="divide-y">
                                    {recent.map((term) => (
                                        <AnimatedItem key={term} role="listitem" className="flex items-center">
                                            <button
                                                type="button"
                                                onClick={() => search(term)}
                                                className="hover:bg-muted/50 flex min-w-0 flex-1 items-center gap-3 px-1 py-3 text-left text-sm transition-colors"
                                            >
                                                <Clock className="text-muted-foreground size-4 shrink-0" />
                                                <span className="truncate">{term}</span>
                                            </button>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                aria-label={`Remove ${term}`}
                                                onClick={() => forget(term)}
                                                className="text-muted-foreground size-9 shrink-0 rounded-full"
                                            >
                                                <X className="size-4" />
                                            </Button>
                                        </AnimatedItem>
                                    ))}
                                </AnimatedList>
                            </section>
                        )}

                        <section aria-label="Trending searches" className="flex flex-col gap-3">
                            <h2 className="text-base font-semibold">Trending now</h2>
                            <ul className="flex flex-wrap gap-2">
                                {trending.map((term) => (
                                    <li key={term}>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => search(term)}
                                            className="rounded-full shadow-none"
                                        >
                                            <TrendingUp className="text-primary size-3.5" />
                                            {term}
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section aria-label="Browse categories" className="flex flex-col gap-3">
                            <h2 className="text-base font-semibold">Browse categories</h2>
                            <ul className="flex flex-wrap gap-2">
                                {categories.map((category) => (
                                    <li key={category.id}>
                                        <Button asChild variant="secondary" size="sm" className="rounded-full">
                                            <Link href={category.href}>{category.name}</Link>
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </>
                )}
            </div>
        </FocusLayout>
    );
}