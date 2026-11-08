import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Paginated } from '@/types/storefront';

type PaginationProps = {
    paginator: Pick<Paginated<unknown>, 'current_page' | 'last_page' | 'links' | 'prev_page_url' | 'next_page_url'>;
    className?: string;
};

/** Works with Laravel's paginator (use ->withQueryString() so filters survive). */
export function Pagination({ paginator, className }: PaginationProps) {
    const { current_page, last_page, links = [], prev_page_url, next_page_url } = paginator;
    if (last_page <= 1) return null;

    // keep only numbered links and "..." from Laravel's links array
    const pages = links.filter((l) => /^\d+$/.test(l.label) || l.label === '...');

    return (
        <nav aria-label="Pagination" className={cn('flex items-center justify-center gap-2', className)}>
            {prev_page_url ? (
                <Button asChild variant="outline" className="h-10 rounded-full">
                    <Link href={prev_page_url}>
                        <ChevronLeft className="size-4" />
                        <span className="hidden sm:inline">Previous</span>
                    </Link>
                </Button>
            ) : (
                <Button variant="outline" disabled className="h-10 rounded-full">
                    <ChevronLeft className="size-4" />
                    <span className="hidden sm:inline">Previous</span>
                </Button>
            )}

            {/* Phones: simple "Page x of y" */}
            <span className="text-muted-foreground px-3 text-sm md:hidden">
                Page {current_page} of {last_page}
            </span>

            {/* Tablet and up: numbers */}
            <ul className="hidden items-center gap-1 md:flex">
                {pages.map((page, i) =>
                    page.label === '...' || !page.url ? (
                        <li key={`gap-${i}`} className="text-muted-foreground px-2">
                            ...
                        </li>
                    ) : (
                        <li key={page.label}>
                            <Button
                                asChild
                                size="icon"
                                variant={page.active ? 'default' : 'ghost'}
                                className="size-10 rounded-full"
                            >
                                <Link href={page.url} aria-current={page.active ? 'page' : undefined}>
                                    {page.label}
                                </Link>
                            </Button>
                        </li>
                    ),
                )}
            </ul>

            {next_page_url ? (
                <Button asChild variant="outline" className="h-10 rounded-full">
                    <Link href={next_page_url}>
                        <span className="hidden sm:inline">Next</span>
                        <ChevronRight className="size-4" />
                    </Link>
                </Button>
            ) : (
                <Button variant="outline" disabled className="h-10 rounded-full">
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight className="size-4" />
                </Button>
            )}
        </nav>
    );
}